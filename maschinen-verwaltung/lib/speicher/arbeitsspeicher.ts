// Umsetzung der Schnittstellen fuer den Zwischenstand ohne Datenbank (ADR 0011).
//
// ACHTUNG, Zwischenstand: die Listen liegen im Arbeitsspeicher des
// Serverprozesses. Sie sind nach einem Neustart wieder auf dem Stand der
// Beispieldaten und im Entwicklungsmodus auch nach einem Neuladen des Codes.
// Das Akzeptanzkriterium "nach dem Absenden ist die Reservierung gespeichert"
// aus #1 ist damit NICHT erfuellt.
//
// Ebenso der Nummernkreis: "naechsteNummer" lebt im Prozess und faengt nach
// einem Neustart wieder bei R-0001 an. Fortlaufende Nummern ohne Luecke
// verlangt die Aufgabenstellung fuer Belege. Das Schema aus #45 loest das fuer
// Rechnungen bewusst mit der Zaehlertabelle "nummernkreis" statt einer
// Sequenz, weil eine Sequenz bei einem Rollback Luecken hinterlaesst. Die
// Ausleihe bekommt dort ihre Nummer ueber IDENTITY (docs/datenmodell/
// schema.sql).

import { Belegungsplan } from "../belegungsplan";
import type { Benutzer } from "../benutzer";
import type { Maschine, MaschinenSpeicher } from "../maschine";
import type { Maschinentyp } from "../maschinentyp";
import { beispielBelegungen, beispielMaschinen, beispielTypen } from "../maschinen";
import type { Protokolleintrag } from "../protokoll";
import type {
    AbgelehnterZugriff,
    Recht,
    RechtAenderung,
    RechteSpeicher,
    Rolle,
    RolleRecht,
    Umfang,
} from "../rechte";
import { Reservierung, type Kunde, type ReservierungSpeicher } from "../reservierung";
import { Zeitraum } from "../zeitraum";
import { beispielBenutzer, ROLLE_RECHT, ROLLEN } from "./rechtematrix";

// Eine Kopie, damit die Beispieldaten selbst unveraendert bleiben.
const maschinenListe: Maschine[] = [...beispielMaschinen];

// Das Aenderungsprotokoll (#2). Nur anhaengen, nie aendern oder loeschen.
// Fuer die Beispieldaten gibt es keine Eintraege: sie stammen aus der Zeit vor
// dem Protokoll.
const protokoll: Protokolleintrag[] = [];

const angelegteReservierungen: Reservierung[] = [];
let naechsteNummer = 1;

// Rollen und Rechte (#8): die Zeilen von rolle_recht und die Beispielbenutzer
// fuer die Probe-Anmeldung (lib/speicher/rechtematrix.ts). Seit #122
// aenderbar ueber "Benutzer und Rollen" und "Rechte je Rolle"; nach einem
// Neustart wieder auf dem Stand der Matrix vom 16.11. (ADR 0011, bis #120).
const benutzerListe: Benutzer[] = [...beispielBenutzer];
const rolleRecht: RolleRecht[] = [...ROLLE_RECHT];
const rollenListe: Rolle[] = ROLLEN.map(([rolle, bezeichnung]) => ({ rolle, bezeichnung }));

// Abgelehnte Zugriffe (#8, Kriterium 5). Nur anhaengen, wie das Protokoll.
const abgelehnt: AbgelehnterZugriff[] = [];

export const arbeitsspeicher: ReservierungSpeicher & MaschinenSpeicher & RechteSpeicher = {
    async maschinen(): Promise<Maschine[]> {
        return [...maschinenListe].sort((a, b) => a.inventarnummer.localeCompare(b.inventarnummer));
    },

    async maschine(inventarnummer: string): Promise<Maschine | undefined> {
        return maschinenListe.find((m) => m.inventarnummer === inventarnummer);
    },

    async maschinentypen(): Promise<Maschinentyp[]> {
        return [...beispielTypen].sort((a, b) => a.bezeichnung.localeCompare(b.bezeichnung, "de"));
    },

    async maschineAnlegen(maschine: Maschine, eintrag: Protokolleintrag): Promise<boolean> {
        if (maschinenListe.some((m) => m.inventarnummer === maschine.inventarnummer)) {
            return false;
        }
        maschinenListe.push(maschine);
        protokoll.push(eintrag);
        return true;
    },

    async maschineAendern(maschine: Maschine, eintraege: Protokolleintrag[]): Promise<void> {
        const stelle = maschinenListe.findIndex((m) => m.inventarnummer === maschine.inventarnummer);
        if (stelle === -1) {
            // Kann nur passieren, wenn die Fachlogik vorher nicht geprueft hat.
            throw new Error(`Maschine ${maschine.inventarnummer} gibt es nicht`);
        }
        maschinenListe[stelle] = maschine;
        protokoll.push(...eintraege);
    },

    async protokollFuer(inventarnummer: string): Promise<Protokolleintrag[]> {
        // Neueste zuerst. Bei gleichem Zeitpunkt (mehrere Felder in einer
        // Aenderung) bleibt die Feldreihenfolge des Formulars erhalten.
        return protokoll
            .map((eintrag, stelle) => ({ eintrag, stelle }))
            .filter(({ eintrag }) => eintrag.inventarnummer === inventarnummer)
            .sort((a, b) =>
                a.eintrag.zeitpunkt === b.eintrag.zeitpunkt
                    ? a.stelle - b.stelle
                    : b.eintrag.zeitpunkt.localeCompare(a.eintrag.zeitpunkt),
            )
            .map(({ eintrag }) => eintrag);
    },

    /**
     * Beispieldaten UND angelegte Reservierungen. Ohne das Zusammenlegen
     * koennte man dieselbe Maschine zweimal fuer denselben Zeitraum buchen,
     * weil die Konfliktpruefung die eigene vorige Reservierung nicht sieht.
     */
    async belegungsplanFuer(inventarnummer: string): Promise<Belegungsplan> {
        const ausBeispieldaten = new Belegungsplan(beispielBelegungen[inventarnummer] ?? []);

        const ausReservierungen = new Belegungsplan(
            angelegteReservierungen
                .filter((r) => r.inventarnummer === inventarnummer)
                .map((r) => r.zeitraum),
        );

        return ausBeispieldaten.zusammenMit(ausReservierungen);
    },

    async anlegen(
        inventarnummer: string,
        zeitraum: Zeitraum,
        kunde: Kunde,
    ): Promise<Reservierung> {
        const id = `R-${String(naechsteNummer).padStart(4, "0")}`;
        naechsteNummer += 1;

        const reservierung = new Reservierung(id, inventarnummer, zeitraum, kunde);
        angelegteReservierungen.push(reservierung);
        return reservierung;
    },

    async reservierung(id: string): Promise<Reservierung | undefined> {
        return angelegteReservierungen.find((r) => r.id === id);
    },

    async reservierungenVon(email: string): Promise<Reservierung[]> {
        return angelegteReservierungen.filter((r) => r.kunde.hatEmail(email));
    },

    async benutzer(benutzerId: string): Promise<Benutzer | undefined> {
        return benutzerListe.find((b) => b.benutzerId === benutzerId);
    },

    async alleBenutzer(): Promise<Benutzer[]> {
        return [...benutzerListe];
    },

    /** Wie die Abfrage aus relational.md 4.7: benutzer JOIN rolle_recht, nur aktive. */
    async umfang(benutzerId: string, recht: Recht): Promise<Umfang | undefined> {
        const benutzer = benutzerListe.find((b) => b.benutzerId === benutzerId && b.aktiv);
        if (!benutzer) return undefined;
        return rolleRecht.find((z) => z.rolle === benutzer.rolle && z.recht === recht)?.umfang;
    },

    async zugriffAbgelehntMerken(eintrag: AbgelehnterZugriff): Promise<void> {
        abgelehnt.push(eintrag);
    },

    async rollen(): Promise<Rolle[]> {
        return [...rollenListe];
    },

    async rolleRechte(): Promise<RolleRecht[]> {
        return [...rolleRecht];
    },

    async rolleZuweisen(benutzerId: string, rolle: string): Promise<void> {
        const stelle = benutzerListe.findIndex((b) => b.benutzerId === benutzerId);
        const neu = rollenListe.find((r) => r.rolle === rolle);
        // Kann nur passieren, wenn die Fachlogik vorher nicht geprueft hat.
        if (stelle === -1 || !neu) throw new Error(`Benutzer ${benutzerId} oder Rolle ${rolle} gibt es nicht`);
        benutzerListe[stelle] = benutzerListe[stelle].mitRolle(neu);
    },

    async rechteSetzen(aenderungen: readonly RechtAenderung[]): Promise<void> {
        for (const { rolle, recht, nachher } of aenderungen) {
            const stelle = rolleRecht.findIndex((z) => z.rolle === rolle && z.recht === recht);
            if (nachher === null) {
                if (stelle !== -1) rolleRecht.splice(stelle, 1); // DELETE
            } else if (stelle === -1) {
                rolleRecht.push({ rolle, recht, umfang: nachher }); // INSERT
            } else {
                rolleRecht[stelle] = { rolle, recht, umfang: nachher }; // UPDATE
            }
        }
    },

    async abgelehnteZugriffe(): Promise<AbgelehnterZugriff[]> {
        // Neueste zuerst; bei gleichem Zeitpunkt der spaeter gemerkte zuerst.
        return abgelehnt
            .map((eintrag, stelle) => ({ eintrag, stelle }))
            .sort((a, b) =>
                a.eintrag.zeitpunkt === b.eintrag.zeitpunkt
                    ? b.stelle - a.stelle
                    : b.eintrag.zeitpunkt.localeCompare(a.eintrag.zeitpunkt),
            )
            .map(({ eintrag }) => eintrag);
    },
};
