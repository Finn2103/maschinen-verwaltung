// Rollen zuweisen und Rechte je Rolle aendern (#122, #8 Teil 2): die Regeln
// der Fachlogik in lib/rechteverwaltung.ts.
//
// - Rolle zuweisen (Mockup 11): eine Rolle je Person (F7), wirkt ab der
//   naechsten Anfrage.
// - Rechte je Rolle (Mockup 12): eine Aenderung ist eine Zeile mehr, weniger
//   oder anders in rolle_recht.
// - Es bleibt immer mindestens ein aktiver Benutzer, der die Rechte der Rollen
//   aendern darf ("letzter Admin"), und niemand entzieht sich dieses Recht
//   selbst.
//
// WER die Seiten und Aktionen benutzen darf, prueft lib/rechte.test.ts ("Wer
// an welche Stelle der App darf"). Hier geht es um das, was danach passiert.
//
// Der Arbeitsspeicher wird vor jedem Test neu geladen, damit eine geaenderte
// Rolle nicht in den naechsten Test laeuft.

import { beforeEach, describe, expect, it, vi } from "vitest";
import { Benutzer } from "./benutzer";
import {
    angemeldeterBenutzer,
    darf,
    SYSTEMDATEN,
    type AbgelehnterZugriff,
    type Recht,
    type RechteSpeicher,
    type RolleRecht,
} from "./rechte";
import { nurGeaenderte, rechteMatrix, rechteSetzen, rolleZuweisen } from "./rechteverwaltung";
import { beispielBenutzer, ROLLE_RECHT, ROLLEN } from "./speicher/rechtematrix";

let speicher: RechteSpeicher;

beforeEach(async () => {
    vi.resetModules();
    ({ arbeitsspeicher: speicher } = await import("./speicher/arbeitsspeicher"));
});

/** Der Beispielbenutzer einer Rolle, wie er beim Start im Speicher steht. */
const als = (rolle: string): Benutzer => {
    const benutzer = beispielBenutzer.find((b) => b.rolle === rolle);
    if (!benutzer) throw new Error(`kein Beispielbenutzer für ${rolle}`);
    return benutzer;
};

const kessler = als("owner");
const jendras = als("admin");
const boersch = als("mitarbeiter");
const reuter = als("kunde");

/** Wie bei jeder Anfrage: den Benutzer frisch aus dem Speicher holen. */
const frisch = async (benutzer: Benutzer) => {
    const neu = await angemeldeterBenutzer(speicher, benutzer.benutzerId);
    if (!neu) throw new Error(`${benutzer.name} ist nicht mehr angemeldet`);
    return neu;
};

/** Der Umfang einer Zelle, null heisst keine Zeile. */
const zelle = async (rolle: string, recht: Recht) =>
    (await speicher.rolleRechte()).find((z) => z.rolle === rolle && z.recht === recht)?.umfang ?? null;

/** Die fuenf Werte einer Zeile der Seite "Rechte je Rolle", wie das Formular sie schickt. */
const zeile = async (recht: Recht, aenderung: Record<string, string> = {}) => {
    const werte: Record<string, string> = {};
    for (const [rolle] of ROLLEN) werte[rolle] = (await zelle(rolle, recht)) ?? "";
    return { ...werte, ...aenderung };
};

describe("Die Seite „Rechte je Rolle“ zeigt die ganze Matrix (Mockup 12)", () => {
    it("hat 26 Rechte in der Reihenfolge von schema.sql und die 5 Rollen", async () => {
        const { rollen, zeilen } = await rechteMatrix(speicher);
        expect(rollen.map((r) => r.bezeichnung)).toEqual(["Kunde", "Mitarbeiter", "Manager", "Owner", "Admin"]);
        expect(zeilen).toHaveLength(26);
        expect(zeilen[0]).toEqual({
            recht: "maschine.suchen",
            bezeichnung: "Maschinen suchen, freie Zeiträume sehen",
            umfang: { kunde: "alle", mitarbeiter: "alle", manager: "alle", owner: "alle", admin: "alle" },
        });
    });

    it("zeigt jede der 105 Zeilen aus rolle_recht genau einmal, 8 mit eigene", async () => {
        const { zeilen } = await rechteMatrix(speicher);
        const zellen = zeilen.flatMap((z) => Object.values(z.umfang));
        expect(zellen.filter((u) => u !== null)).toHaveLength(105);
        expect(zellen.filter((u) => u === "eigene")).toHaveLength(8);
        expect(zeilen.find((z) => z.recht === "rolle.rechte_aendern")?.umfang).toEqual({
            kunde: null,
            mitarbeiter: null,
            manager: null,
            owner: null,
            admin: "alle",
        });
    });
});

describe("Rolle zuweisen (Mockup 11)", () => {
    it("Owner setzt Börsch auf Manager: ab der nächsten Anfrage gelten die Manager-Rechte", async () => {
        expect((await darf(speicher, await frisch(boersch), "protokoll.personen")).erlaubt).toBe(false);

        const ergebnis = await rolleZuweisen(speicher, kessler, boersch.benutzerId, "manager");
        expect(ergebnis).toEqual({ ok: true, geaendert: true, meldung: "Alexa Börsch ist jetzt Manager." });

        const nachher = await frisch(boersch);
        expect([nachher.rolle, nachher.rollenname]).toEqual(["manager", "Manager"]);
        expect((await darf(speicher, nachher, "protokoll.personen")).erlaubt).toBe(true);
        expect((await darf(speicher, nachher, "einstellung.stornofrist")).erlaubt).toBe(true);
        const abgelehnt = await darf(speicher, nachher, "protokoll.abgelehnte_zugriffe");
        expect(!abgelehnt.erlaubt && abgelehnt.meldung).toBe("Ihre Rolle Manager darf das nicht: Abgelehnte Zugriffe sehen.");
    });

    it("ändert nur die Rolle, nicht Name, E-Mail-Adresse, Kundennummer oder aktiv", async () => {
        await rolleZuweisen(speicher, jendras, reuter.benutzerId, "mitarbeiter");
        const nachher = await frisch(reuter);
        expect(nachher).toEqual(
            new Benutzer(reuter.benutzerId, reuter.email, reuter.name, "mitarbeiter", "Mitarbeiter", 1, true),
        );
    });

    it("lässt die anderen Benutzer, wie sie sind", async () => {
        await rolleZuweisen(speicher, kessler, boersch.benutzerId, "manager");
        const rollen = (await speicher.alleBenutzer()).map((b) => b.rolle);
        expect(rollen).toEqual(["kunde", "manager", "manager", "owner", "admin"]);
    });

    it("meldet „keine Änderung“, wenn die Rolle schon stimmt", async () => {
        expect(await rolleZuweisen(speicher, kessler, boersch.benutzerId, "mitarbeiter")).toEqual({
            ok: true,
            geaendert: false,
            meldung: "Keine Änderung: Alexa Börsch ist schon Mitarbeiter.",
        });
    });

    it("Der Owner darf laut Matrix jede Rolle zuweisen, auch Admin", async () => {
        const ergebnis = await rolleZuweisen(speicher, kessler, boersch.benutzerId, "admin");
        expect(ergebnis.ok).toBe(true);
        expect((await darf(speicher, await frisch(boersch), "rolle.rechte_aendern")).erlaubt).toBe(true);
    });

    it("lehnt eine unbekannte Rolle und einen unbekannten Benutzer ab und ändert nichts", async () => {
        const vorher = await speicher.alleBenutzer();
        const rolle = await rolleZuweisen(speicher, kessler, boersch.benutzerId, "superuser");
        expect(rolle).toEqual({ ok: false, meldung: "Die Rolle „superuser“ gibt es nicht. Nichts gespeichert." });
        const wer = await rolleZuweisen(speicher, kessler, "gibt-es-nicht", "manager");
        expect(wer).toEqual({ ok: false, meldung: "Diesen Benutzer gibt es nicht. Nichts gespeichert." });
        expect(await speicher.alleBenutzer()).toEqual(vorher);
    });
});

describe("Es bleibt immer mindestens ein aktiver Admin", () => {
    const LETZTER =
        "Nicht gespeichert: Danach dürfte niemand mehr „Rechte einer Rolle ändern“. Mindestens ein aktiver Benutzer muss dieses Recht behalten.";

    it("Owner kann dem einzigen Admin die Rolle nicht nehmen", async () => {
        const ergebnis = await rolleZuweisen(speicher, kessler, jendras.benutzerId, "mitarbeiter");
        expect(ergebnis).toEqual({ ok: false, meldung: LETZTER });
        expect((await frisch(jendras)).rolle).toBe("admin");
        expect((await darf(speicher, await frisch(jendras), "rolle.rechte_aendern")).erlaubt).toBe(true);
    });

    it("gibt es einen zweiten Admin, geht es", async () => {
        await rolleZuweisen(speicher, kessler, boersch.benutzerId, "admin");
        const ergebnis = await rolleZuweisen(speicher, kessler, jendras.benutzerId, "mitarbeiter");
        expect(ergebnis.ok).toBe(true);
        expect((await frisch(jendras)).rolle).toBe("mitarbeiter");
    });

    it("zählt nur aktive Benutzer: ein deaktivierter zweiter Admin hilft nicht", async () => {
        const alt = new Benutzer("u-alt", "alt@maschinenpark.de", "Ehemalig", "admin", "Admin", null, false);
        const stub = stubSpeicher([...beispielBenutzer, alt], ROLLE_RECHT);
        const ergebnis = await rolleZuweisen(stub, kessler, jendras.benutzerId, "mitarbeiter");
        expect(ergebnis).toEqual({ ok: false, meldung: LETZTER });
    });

    it("hängt am Recht, nicht am Namen der Rolle", async () => {
        // Bekommt der Owner "Rechte einer Rolle ändern", ist Kessler der zweite,
        // der Rechte ändern darf. Dann darf Jendras die Rolle verlieren.
        const vergeben = await rechteSetzen(speicher, jendras, "rolle.rechte_aendern", await zeile("rolle.rechte_aendern", { owner: "alle" }));
        expect(vergeben.ok).toBe(true);
        const ergebnis = await rolleZuweisen(speicher, kessler, jendras.benutzerId, "mitarbeiter");
        expect(ergebnis.ok).toBe(true);
        // Jetzt hat nur noch Kessler das Recht und kann es sich nicht nehmen.
        expect((await rolleZuweisen(speicher, kessler, kessler.benutzerId, "manager")).ok).toBe(false);
    });
});

describe("Niemand entzieht sich „Rechte einer Rolle ändern“ selbst", () => {
    const SELBST =
        "Nicht gespeichert: Sie würden sich selbst das Recht „Rechte einer Rolle ändern“ entziehen. Das kann nur ein anderer Benutzer mit diesem Recht.";

    it("Admin kann es seiner eigenen Rolle nicht nehmen", async () => {
        const ergebnis = await rechteSetzen(speicher, jendras, "rolle.rechte_aendern", await zeile("rolle.rechte_aendern", { admin: "" }));
        expect(ergebnis).toEqual({ ok: false, meldung: SELBST });
        expect(await zelle("admin", "rolle.rechte_aendern")).toBe("alle");
        expect(await speicher.rolleRechte()).toHaveLength(105);
    });

    it("auch nicht auf „eigene“ setzen: das reicht für Rollen und Rechte nicht", async () => {
        const ergebnis = await rechteSetzen(speicher, jendras, "rolle.rechte_aendern", await zeile("rolle.rechte_aendern", { admin: "eigene" }));
        expect(ergebnis).toEqual({ ok: false, meldung: SELBST });
        expect(await zelle("admin", "rolle.rechte_aendern")).toBe("alle");
    });

    it("auch nicht, indem er sich selbst eine andere Rolle gibt, selbst mit zweitem Admin", async () => {
        await rolleZuweisen(speicher, kessler, boersch.benutzerId, "admin");
        const ergebnis = await rolleZuweisen(speicher, jendras, jendras.benutzerId, "owner");
        expect(ergebnis).toEqual({ ok: false, meldung: SELBST });
        expect((await frisch(jendras)).rolle).toBe("admin");
    });

    it("ein anderer mit dem Recht darf es der Rolle nehmen", async () => {
        await rechteSetzen(speicher, jendras, "rolle.rechte_aendern", await zeile("rolle.rechte_aendern", { owner: "alle" }));
        const kesslerMitRecht = await frisch(kessler);
        const ergebnis = await rechteSetzen(speicher, kesslerMitRecht, "rolle.rechte_aendern", await zeile("rolle.rechte_aendern", { admin: "" }));
        expect(ergebnis.ok).toBe(true);
        expect((await darf(speicher, await frisch(jendras), "rolle.rechte_aendern")).erlaubt).toBe(false);
    });

    it("Rollen ohne das Recht dürfen ihre eigene Rolle wechseln: der Owner nach Matrix sogar zu Admin", async () => {
        const ergebnis = await rolleZuweisen(speicher, kessler, kessler.benutzerId, "admin");
        expect(ergebnis.ok).toBe(true);
    });
});

describe("Rechte je Rolle ändern: eine Zeile mehr, weniger oder anders in rolle_recht", () => {
    it("Admin entzieht dem Mitarbeiter „Maschine anlegen“: eine Zeile weniger, darf() lehnt sofort ab", async () => {
        expect((await darf(speicher, await frisch(boersch), "maschine.anlegen")).erlaubt).toBe(true);

        const ergebnis = await rechteSetzen(speicher, jendras, "maschine.anlegen", await zeile("maschine.anlegen", { mitarbeiter: "" }));
        expect(ergebnis).toEqual({
            ok: true,
            aenderungen: [{ rolle: "mitarbeiter", recht: "maschine.anlegen", vorher: "alle", nachher: null }],
            meldung: "Gespeichert für „Maschine anlegen“: Mitarbeiter alle → nein (Zeile in rolle_recht gelöscht).",
        });

        expect(await speicher.rolleRechte()).toHaveLength(104);
        const nachher = await darf(speicher, await frisch(boersch), "maschine.anlegen");
        expect(!nachher.erlaubt && nachher.meldung).toBe("Ihre Rolle Mitarbeiter darf das nicht: Maschine anlegen.");
        // Die anderen Rollen behalten das Recht.
        expect((await darf(speicher, await frisch(als("manager")), "maschine.anlegen")).erlaubt).toBe(true);
    });

    it("eine Zeile mehr: der Kunde bekommt die Verwaltungsliste", async () => {
        const ergebnis = await rechteSetzen(speicher, jendras, "maschine.liste", await zeile("maschine.liste", { kunde: "alle" }));
        expect(ergebnis.ok && ergebnis.meldung).toBe(
            "Gespeichert für „Verwaltungsliste mit allen Feldern“: Kunde nein → alle (Zeile in rolle_recht neu).",
        );
        expect(await speicher.rolleRechte()).toHaveLength(106);
        expect((await darf(speicher, await frisch(reuter), "maschine.liste", SYSTEMDATEN)).erlaubt).toBe(true);
    });

    it("eine Zeile anders: der Kunde sieht alle Reservierungen statt nur eigene", async () => {
        const ergebnis = await rechteSetzen(speicher, jendras, "ausleihe.sehen", await zeile("ausleihe.sehen", { kunde: "alle" }));
        expect(ergebnis.ok && ergebnis.meldung).toBe(
            "Gespeichert für „Reservierungen sehen“: Kunde eigene → alle (Zeile in rolle_recht geändert).",
        );
        expect(await speicher.rolleRechte()).toHaveLength(105);
        expect((await darf(speicher, await frisch(reuter), "ausleihe.sehen", { kundennummer: 2 })).erlaubt).toBe(true);
    });

    it("ändert mehrere Rollen einer Zeile auf einmal und nennt jede", async () => {
        const ergebnis = await rechteSetzen(
            speicher,
            jendras,
            "einstellung.stornofrist",
            await zeile("einstellung.stornofrist", { manager: "", mitarbeiter: "alle" }),
        );
        expect(ergebnis.ok && ergebnis.aenderungen.map((a) => [a.rolle, a.vorher, a.nachher])).toEqual([
            ["mitarbeiter", null, "alle"],
            ["manager", "alle", null],
        ]);
        expect(ergebnis.ok && ergebnis.meldung).toBe(
            "Gespeichert für „Stornofrist einstellen“: Mitarbeiter nein → alle (Zeile in rolle_recht neu); Manager alle → nein (Zeile in rolle_recht gelöscht).",
        );
    });

    it("meldet „nichts geändert“, wenn alles gleich bleibt", async () => {
        const ergebnis = await rechteSetzen(speicher, jendras, "maschine.anlegen", await zeile("maschine.anlegen"));
        expect(ergebnis).toEqual({ ok: true, aenderungen: [], meldung: "Nichts geändert." });
    });

    it("lässt eine Rolle, die im Formular fehlt, wie sie ist", async () => {
        const ergebnis = await rechteSetzen(speicher, jendras, "maschine.anlegen", { mitarbeiter: "" });
        expect(ergebnis.ok && ergebnis.aenderungen).toHaveLength(1);
        expect(await zelle("manager", "maschine.anlegen")).toBe("alle");
    });

    it("lehnt ein unbekanntes Recht, eine unbekannte Rolle und einen unbekannten Umfang ab, ohne etwas zu ändern", async () => {
        expect(await rechteSetzen(speicher, jendras, "maschine.loeschen", { kunde: "alle" })).toEqual({
            ok: false,
            meldung: "Das Recht „maschine.loeschen“ gibt es nicht. Nichts gespeichert.",
        });
        expect(await rechteSetzen(speicher, jendras, "maschine.anlegen", { gast: "alle" })).toEqual({
            ok: false,
            meldung: "Die Rolle „gast“ gibt es nicht. Nichts gespeichert.",
        });
        expect(await rechteSetzen(speicher, jendras, "maschine.anlegen", { kunde: "manche" })).toEqual({
            ok: false,
            meldung: "Den Umfang „manche“ gibt es nicht, nur alle, eigene oder nein. Nichts gespeichert.",
        });
        expect(await speicher.rolleRechte()).toEqual(ROLLE_RECHT);
    });

    it("eine veraltete Seite setzt die Änderung eines anderen Admins nicht zurück", async () => {
        // Admin A laedt die Seite: in der Zeile "Maschine anlegen" alles wie am 16.11.
        const beimLaden = await zeile("maschine.anlegen");
        // Admin B entzieht inzwischen dem Manager das Recht.
        await rechteSetzen(speicher, jendras, "maschine.anlegen", await zeile("maschine.anlegen", { manager: "" }));
        // A gibt dem Kunden das Recht und schickt die ganze Zeile mit dem alten Stand ab.
        const abgeschickt = { ...beimLaden, kunde: "alle" };
        const ergebnis = await rechteSetzen(speicher, jendras, "maschine.anlegen", nurGeaenderte(abgeschickt, beimLaden));
        expect(ergebnis.ok && ergebnis.aenderungen.map((a) => a.rolle)).toEqual(["kunde"]);
        expect(await zelle("manager", "maschine.anlegen")).toBeNull();
        expect(await zelle("kunde", "maschine.anlegen")).toBe("alle");
    });

    it("nurGeaenderte lässt unveränderte Zellen weg und behält Rollen ohne Vorher-Wert", () => {
        expect(nurGeaenderte({ kunde: "alle", mitarbeiter: "", manager: "alle" }, { kunde: "", mitarbeiter: "" })).toEqual({
            kunde: "alle",
            manager: "alle",
        });
    });

    it("schreibt eine Zeile nur, wenn alle Werte der Zeile in Ordnung sind", async () => {
        const ergebnis = await rechteSetzen(speicher, jendras, "maschine.anlegen", { mitarbeiter: "", kunde: "manche" });
        expect(ergebnis.ok).toBe(false);
        expect(await zelle("mitarbeiter", "maschine.anlegen")).toBe("alle");
    });
});

/**
 * Ein Speicher nur fuer Rechte, mit Benutzern und Zeilen, die der Test
 * vorgibt, z. B. mit einem deaktivierten Benutzer. Schreibt wie der
 * Arbeitsspeicher.
 */
function stubSpeicher(benutzerStart: readonly Benutzer[], zeilenStart: readonly RolleRecht[]): RechteSpeicher {
    let benutzer = [...benutzerStart];
    let zeilen = [...zeilenStart];
    const abgelehnt: AbgelehnterZugriff[] = [];
    const rollen = ROLLEN.map(([rolle, bezeichnung]) => ({ rolle, bezeichnung }));
    return {
        benutzer: async (id) => benutzer.find((b) => b.benutzerId === id),
        alleBenutzer: async () => [...benutzer],
        umfang: async (id, recht) => {
            const b = benutzer.find((x) => x.benutzerId === id && x.aktiv);
            return b && zeilen.find((z) => z.rolle === b.rolle && z.recht === recht)?.umfang;
        },
        zugriffAbgelehntMerken: async (e) => void abgelehnt.push(e),
        abgelehnteZugriffe: async () => [...abgelehnt].reverse(),
        rollen: async () => [...rollen],
        rolleRechte: async () => [...zeilen],
        rolleZuweisen: async (id, rolle) => {
            const neu = rollen.find((r) => r.rolle === rolle);
            if (!neu) throw new Error(rolle);
            benutzer = benutzer.map((b) => (b.benutzerId === id ? b.mitRolle(neu) : b));
        },
        rechteSetzen: async (aenderungen) => {
            for (const { rolle, recht, nachher } of aenderungen) {
                zeilen = zeilen.filter((z) => !(z.rolle === rolle && z.recht === recht));
                if (nachher) zeilen.push({ rolle, recht, umfang: nachher });
            }
        },
    };
}
