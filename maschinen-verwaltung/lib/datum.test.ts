// Datumsformat in der Oberflaeche: Anzeige und Eingabe auf Deutsch, im Code
// ISO-8601 (lib/datum.ts).
//
// Anlass: In der Testliste zum Sprint-3-Review (Runde 1, 01.12.2026) zeigten
// die Datumsfelder "12/01/2026" statt "01.12.2026". Ein Feld mit
// type="date" formatiert der Browser nach seiner eigenen Sprache, nicht nach
// <html lang="de">. Deshalb sind die Datumsfelder jetzt Textfelder, und
// isoAusEingabe() liest, was dort getippt wird.

import { describe, expect, it } from "vitest";
import { DATUM_FEHLER, deutsch, isoAusEingabe } from "./datum";

describe("isoAusEingabe", () => {
    it("liest das deutsche Format TT.MM.JJJJ", () => {
        expect(isoAusEingabe("01.12.2026")).toBe("2026-12-01");
        expect(isoAusEingabe("24.09.2026")).toBe("2026-09-24");
    });

    it("liest auch einstellige Tage und Monate und ein zweistelliges Jahr", () => {
        expect(isoAusEingabe("1.12.2026")).toBe("2026-12-01");
        expect(isoAusEingabe("5.1.2027")).toBe("2027-01-05");
        expect(isoAusEingabe("1.12.26")).toBe("2026-12-01");
    });

    it("ignoriert Leerzeichen am Rand", () => {
        expect(isoAusEingabe(" 05.12.2026 ")).toBe("2026-12-05");
    });

    it("laesst ein ISO-Datum aus einem Link durch", () => {
        expect(isoAusEingabe("2026-12-01")).toBe("2026-12-01");
    });

    it("gibt fuer ein leeres Feld eine leere Zeichenkette zurueck", () => {
        expect(isoAusEingabe("")).toBe("");
        expect(isoAusEingabe("   ")).toBe("");
    });

    it("kennt Monatslaengen und Schaltjahre", () => {
        expect(isoAusEingabe("31.02.2026")).toBeNull();
        expect(isoAusEingabe("31.04.2026")).toBeNull();
        expect(isoAusEingabe("29.02.2026")).toBeNull();
        expect(isoAusEingabe("29.02.2028")).toBe("2028-02-29");
        expect(isoAusEingabe("2026-02-30")).toBeNull();
    });

    it("lehnt alles ab, was kein Kalendertag ist", () => {
        expect(isoAusEingabe("00.12.2026")).toBeNull();
        expect(isoAusEingabe("01.13.2026")).toBeNull();
        expect(isoAusEingabe("2026-13-01")).toBeNull();
        expect(isoAusEingabe("12/01/2026")).toBeNull();
        expect(isoAusEingabe("01.12.")).toBeNull();
        expect(isoAusEingabe("morgen")).toBeNull();
    });

    it("ergibt zusammen mit deutsch() wieder die Eingabe in Langform", () => {
        expect(deutsch(isoAusEingabe("1.12.26") ?? "")).toBe("01.12.2026");
    });
});

describe("DATUM_FEHLER", () => {
    it("sagt, was zu tun ist (ADR 0009, C, WCAG 3.3.3)", () => {
        expect(DATUM_FEHLER).toContain("TT.MM.JJJJ");
    });
});
