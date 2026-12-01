// Rollen zuweisen und Rechte je Rolle aendern (#122, #8 Teil 2, Mockups 11
// und 12). Damit ist #8 Kriterium 6 erfuellt: "Die Rollenzuweisung ist zur
// Laufzeit aenderbar, ohne Code anzupassen."
//
// Fachlogik zwischen Server Action und Speicher, wie lib/stammdaten.ts fuer
// die Maschinen: die Eingaben kommen als Text aus dem Formular, werden hier
// geprueft und erst dann geschrieben. WER das ueberhaupt darf, prueft vorher
// die Server Action mit pruefe() gegen die Matrix (Rolle zuweisen: Owner und
// Admin, Rechte aendern: nur Admin, F2). Hier geht es um das, was danach gilt.
//
// Zwei Regeln aus #122, beide OHNE ROLLENNAMEN, wie alles in lib/rechte.ts:
//
// 1. Es bleibt immer mindestens ein aktiver Admin. "Admin" heisst hier: ein
//    aktiver Benutzer, dessen Rolle "Rechte einer Rolle aendern" mit "alle"
//    hat. Gaebe es keinen mehr, koennte niemand die Matrix zurueckstellen,
//    ohne Code oder SQL anzufassen.
// 2. Der Admin kann sich das Recht "Rechte einer Rolle aendern" nicht selbst
//    entziehen: weder auf der Seite "Rechte je Rolle" an der eigenen Rolle
//    noch, indem er sich selbst eine Rolle ohne das Recht gibt.
//
// Beide Regeln schauen auf denselben Stand: wie saehe es NACH der Aenderung
// aus? Erst wenn der in Ordnung ist, wird geschrieben, alles oder nichts.
//
// Rollen- und Rechteaenderungen kommen nicht ins Aenderungsprotokoll: F12
// nennt Maschine, Ausleihe, Kunde, Rechnung und Bestellung (wie Antwort 62).
//
// Mit PostgreSQL (#120) gehoeren Pruefen und Schreiben in eine Transaktion,
// damit zwei gleichzeitige Aenderungen nicht beide noch einen zweiten Admin
// sehen.

import type { Benutzer } from "./benutzer";
import {
    RECHTE,
    type Recht,
    type RechtAenderung,
    type RechteSpeicher,
    type Rolle,
    type RolleRecht,
    type Umfang,
} from "./rechte";

/** Das Recht, an dem beide Regeln haengen. */
const RECHTE_AENDERN: Recht = "rolle.rechte_aendern";

const LETZTER = `Nicht gespeichert: Danach dürfte niemand mehr „${RECHTE[RECHTE_AENDERN]}“. Mindestens ein aktiver Benutzer muss dieses Recht behalten.`;
const SELBST = `Nicht gespeichert: Sie würden sich selbst das Recht „${RECHTE[RECHTE_AENDERN]}“ entziehen. Das kann nur ein anderer Benutzer mit diesem Recht.`;

/** Eine Zeile der Seite "Rechte je Rolle": je Rolle der Umfang, null heisst nein. */
export type MatrixZeile = { recht: Recht; bezeichnung: string; umfang: Record<string, Umfang | null> };

/** Die ganze Matrix fuer Mockup 12: alle Rechte in der Reihenfolge von schema.sql, alle Rollen. */
export async function rechteMatrix(speicher: RechteSpeicher): Promise<{ rollen: Rolle[]; zeilen: MatrixZeile[] }> {
    const [rollen, zeilen] = await Promise.all([speicher.rollen(), speicher.rolleRechte()]);
    return {
        rollen,
        zeilen: (Object.keys(RECHTE) as Recht[]).map((recht) => ({
            recht,
            bezeichnung: RECHTE[recht],
            umfang: Object.fromEntries(rollen.map((r) => [r.rolle, umfangIn(zeilen, r.rolle, recht)])),
        })),
    };
}

export type RollenErgebnis = { ok: true; geaendert: boolean; meldung: string } | { ok: false; meldung: string };

/**
 * Gibt dem Benutzer eine andere Rolle (Mockup 11). Sie gilt ab seiner
 * naechsten Anfrage: darf() liest die Rolle jedes Mal aus dem Speicher.
 *
 * "wer" ist der angemeldete Benutzer, dessen Recht die Server Action schon
 * geprueft hat. Er zaehlt fuer Regel 2.
 */
export async function rolleZuweisen(
    speicher: RechteSpeicher,
    wer: Benutzer,
    benutzerId: string,
    rolle: string,
): Promise<RollenErgebnis> {
    const [benutzer, rollen, zeilen] = await Promise.all([
        speicher.alleBenutzer(),
        speicher.rollen(),
        speicher.rolleRechte(),
    ]);

    const betroffen = benutzer.find((b) => b.benutzerId === benutzerId);
    if (!betroffen) return nichtGespeichert("Diesen Benutzer gibt es nicht.");
    const neu = rollen.find((r) => r.rolle === rolle);
    if (!neu) return nichtGespeichert(`Die Rolle „${kurz(rolle)}“ gibt es nicht.`);

    if (betroffen.rolle === neu.rolle) {
        return { ok: true, geaendert: false, meldung: `Keine Änderung: ${betroffen.name} ist schon ${neu.bezeichnung}.` };
    }

    const nachher = benutzer.map((b) => (b === betroffen ? b.mitRolle(neu) : b));
    const verstoss = regelVerstoss(wer, { benutzer, zeilen }, { benutzer: nachher, zeilen });
    if (verstoss) return { ok: false, meldung: verstoss };

    await speicher.rolleZuweisen(betroffen.benutzerId, neu.rolle);
    return { ok: true, geaendert: true, meldung: `${betroffen.name} ist jetzt ${neu.bezeichnung}.` };
}

export type RechteErgebnis =
    | { ok: true; aenderungen: RechtAenderung[]; meldung: string }
    | { ok: false; meldung: string };

/**
 * Setzt fuer ein Recht den Umfang je Rolle (eine Zeile von Mockup 12).
 * "eingaben" sind die Auswahlfelder: Rolle → "alle", "eigene" oder leer fuer
 * nein. Eine Rolle, die fehlt, bleibt wie sie ist.
 *
 * Jede Aenderung ist eine Zeile mehr (nein → alle), weniger (alle → nein)
 * oder anders (eigene → alle) in rolle_recht. Sie gilt ab der naechsten
 * Anfrage: darf() liest rolle_recht jedes Mal.
 */
export async function rechteSetzen(
    speicher: RechteSpeicher,
    wer: Benutzer,
    rechtText: string,
    eingaben: Readonly<Record<string, string>>,
): Promise<RechteErgebnis> {
    if (!istRecht(rechtText)) return nichtGespeichert(`Das Recht „${kurz(rechtText)}“ gibt es nicht.`);
    const recht = rechtText;

    const [benutzer, rollen, zeilen] = await Promise.all([
        speicher.alleBenutzer(),
        speicher.rollen(),
        speicher.rolleRechte(),
    ]);

    const aenderungen: RechtAenderung[] = [];
    for (const [rolle, wert] of Object.entries(eingaben)) {
        if (!rollen.some((r) => r.rolle === rolle)) return nichtGespeichert(`Die Rolle „${kurz(rolle)}“ gibt es nicht.`);
        if (wert !== "" && wert !== "alle" && wert !== "eigene") {
            return nichtGespeichert(`Den Umfang „${kurz(wert)}“ gibt es nicht, nur alle, eigene oder nein.`);
        }
        const vorher = umfangIn(zeilen, rolle, recht);
        const nachher = wert === "" ? null : wert;
        if (vorher !== nachher) aenderungen.push({ rolle, recht, vorher, nachher });
    }
    // In der Reihenfolge der Spalten, egal in welcher das Formular sie schickt.
    const spalte = (rolle: string) => rollen.findIndex((r) => r.rolle === rolle);
    aenderungen.sort((a, b) => spalte(a.rolle) - spalte(b.rolle));

    if (aenderungen.length === 0) return { ok: true, aenderungen, meldung: "Nichts geändert." };

    const verstoss = regelVerstoss(wer, { benutzer, zeilen }, { benutzer, zeilen: angewendet(zeilen, aenderungen) });
    if (verstoss) return { ok: false, meldung: verstoss };

    await speicher.rechteSetzen(aenderungen);
    const name = (rolle: string) => rollen.find((r) => r.rolle === rolle)?.bezeichnung ?? rolle;
    const text = aenderungen.map(
        (a) => `${name(a.rolle)} ${wort(a.vorher)} → ${wort(a.nachher)} (Zeile in rolle_recht ${art(a)})`,
    );
    return { ok: true, aenderungen, meldung: `Gespeichert für „${RECHTE[recht]}“: ${text.join("; ")}.` };
}

/**
 * Nur die Zellen einer Zeile, die im Formular wirklich geaendert wurden. Das
 * Formular schickt je Rolle mit, was beim Laden der Seite galt ("vorher").
 * Ohne das wuerde eine veraltete Seite eine Aenderung, die ein anderer Admin
 * inzwischen in derselben Zeile gespeichert hat, wieder zuruecksetzen. Fehlt
 * "vorher" fuer eine Rolle, zaehlt der Wert als geaendert.
 */
export function nurGeaenderte(
    eingaben: Readonly<Record<string, string>>,
    vorher: Readonly<Record<string, string>>,
): Record<string, string> {
    const hatVorher = (rolle: string) => Object.prototype.hasOwnProperty.call(vorher, rolle);
    return Object.fromEntries(
        Object.entries(eingaben).filter(([rolle, wert]) => !hatVorher(rolle) || vorher[rolle] !== wert),
    );
}

/** Benutzer und Zeilen von rolle_recht, vor oder nach einer Aenderung. */
type Stand = { benutzer: readonly Benutzer[]; zeilen: readonly RolleRecht[] };

/**
 * Wer in diesem Stand die Rechte der Rollen aendern darf: aktiv, und die
 * Rolle hat das Recht mit "alle". "eigene" reicht dafuer nicht (SYSTEMDATEN
 * in lib/rechte.ts), die Seite fragt genauso.
 */
function verwalter(stand: Stand): Benutzer[] {
    return stand.benutzer.filter((b) => b.aktiv && umfangIn(stand.zeilen, b.rolle, RECHTE_AENDERN) === "alle");
}

/** Die Meldung zur verletzten Regel, oder undefined, wenn beide halten. */
function regelVerstoss(wer: Benutzer, vorher: Stand, nachher: Stand): string | undefined {
    const istVerwalter = (stand: Stand) => verwalter(stand).some((b) => b.benutzerId === wer.benutzerId);
    if (istVerwalter(vorher) && !istVerwalter(nachher)) return SELBST;
    if (verwalter(vorher).length > 0 && verwalter(nachher).length === 0) return LETZTER;
    return undefined;
}

function angewendet(zeilen: readonly RolleRecht[], aenderungen: readonly RechtAenderung[]): RolleRecht[] {
    const betroffen = (z: RolleRecht) => aenderungen.some((a) => a.rolle === z.rolle && a.recht === z.recht);
    return [
        ...zeilen.filter((z) => !betroffen(z)),
        ...aenderungen.flatMap((a) => (a.nachher ? [{ rolle: a.rolle, recht: a.recht, umfang: a.nachher }] : [])),
    ];
}

function umfangIn(zeilen: readonly RolleRecht[], rolle: string, recht: Recht): Umfang | null {
    return zeilen.find((z) => z.rolle === rolle && z.recht === recht)?.umfang ?? null;
}

function istRecht(text: string): text is Recht {
    return Object.keys(RECHTE).includes(text);
}

/** So heisst ein Umfang auf der Seite, wie in docs/rollen-und-rechte.md: kein Recht ist "nein". */
function wort(umfang: Umfang | null): string {
    return umfang ?? "nein";
}

function art(a: RechtAenderung): string {
    if (a.vorher === null) return "neu";
    if (a.nachher === null) return "gelöscht";
    return "geändert";
}

/** Text aus dem Formular in einer Meldung: gekuerzt, weil er vom Browser kommt. */
function kurz(text: string): string {
    return text.length > 40 ? `${text.slice(0, 40)}…` : text;
}

function nichtGespeichert(grund: string): { ok: false; meldung: string } {
    return { ok: false, meldung: `${grund} Nichts gespeichert.` };
}
