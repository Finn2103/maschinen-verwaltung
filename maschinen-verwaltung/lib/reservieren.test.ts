// Reservieren (#1): "Eine Reservierung auf einen belegten Zeitraum wird
// abgelehnt und der Konflikt benannt."

import { beforeEach, describe, expect, it, vi } from "vitest";
import { reservieren } from "./reservieren";
import { Kunde, type ReservierungSpeicher } from "./reservierung";
import { DATUM_FEHLER } from "./datum";

let speicher: ReservierungSpeicher;

beforeEach(async () => {
    vi.resetModules();
    ({ arbeitsspeicher: speicher } = await import("./speicher/arbeitsspeicher"));
});

const kunde = new Kunde("Test Kunde", "test@example.org", "0221 123");

describe("reservieren", () => {
    it("lehnt einen belegten Zeitraum ab und nennt die Belegung", async () => {
        const ergebnis = await reservieren(speicher, "M-1004", "2026-10-15", "2026-10-20", kunde);
        expect(ergebnis).toMatchObject({ ok: false, feld: "von" });
        expect(!ergebnis.ok && ergebnis.fehler).toContain("12.10.2026 bis 16.10.2026");
    });

    it("lehnt eine zweite Buchung im selben Zeitraum ab", async () => {
        const erste = await reservieren(speicher, "M-1002", "2026-12-01", "2026-12-05", kunde);
        expect(erste.ok && erste.reservierung.id).toBe("R-0001");

        const zweite = await reservieren(speicher, "M-1002", "2026-12-05", "2026-12-07", kunde);
        expect(zweite.ok).toBe(false);
    });

    it("meldet fehlende Kundendaten am betroffenen Feld", async () => {
        const ohneTelefon = new Kunde("Test Kunde", "test@example.org", " ");
        const ergebnis = await reservieren(speicher, "M-1002", "2026-12-01", "2026-12-02", ohneTelefon);
        expect(ergebnis).toMatchObject({ ok: false, feld: "telefon" });
    });

    // Seit der Testliste vom 01.12.2026 sind die Datumsfelder Textfelder im
    // Format TT.MM.JJJJ (lib/datum.ts). Gespeichert wird weiter ISO-8601.
    it("nimmt das Datum im deutschen Format an und speichert ISO", async () => {
        const ergebnis = await reservieren(speicher, "M-1002", "01.12.2026", "5.12.2026", kunde);
        expect(ergebnis.ok && ergebnis.reservierung.alsAnzeige()).toMatchObject({
            von: "2026-12-01",
            bis: "2026-12-05",
        });

        // Dieselbe Belegung, nur anders geschrieben, ist ein Konflikt.
        const zweite = await reservieren(speicher, "M-1002", "2026-12-05", "2026-12-07", kunde);
        expect(!zweite.ok && zweite.fehler).toContain("01.12.2026 bis 05.12.2026");
    });

    it("meldet ein unlesbares Datum am betroffenen Feld", async () => {
        const von = await reservieren(speicher, "M-1002", "31.02.2026", "05.03.2026", kunde);
        expect(von).toEqual({ ok: false, fehler: DATUM_FEHLER, feld: "von" });

        const bis = await reservieren(speicher, "M-1002", "01.12.2026", "12/05/2026", kunde);
        expect(bis).toEqual({ ok: false, fehler: DATUM_FEHLER, feld: "bis" });
    });
});
