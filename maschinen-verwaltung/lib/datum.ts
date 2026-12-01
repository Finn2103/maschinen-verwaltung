// Datumsformat fuer Anzeige und Eingabe.
//
// Im Code steht ISO-8601 (JJJJ-MM-TT), weil es als Text genauso sortiert wie
// chronologisch. In der Oberflaeche steht das deutsche Format, weil die
// Anwendung auf Deutsch bedient wird. Entschieden am 13.10.2026.
//
// Bewusst OHNE Date und ohne Intl: beides braucht eine Zeitzone, und bei reinen
// Kalendertagen verschiebt sich dann ein Datum ueber Mitternacht. Hier wird nur
// eine Zeichenkette umgestellt. Ausnahme ist zeitpunktDeutsch() unten, fuer
// Zeitpunkte mit Uhrzeit (#2), Begruendung dort.
//
// Die Datumsfelder in Suche und Reservierung sind Textfelder im Format
// TT.MM.JJJJ, nicht type="date". Ein Feld mit type="date" formatiert der
// Browser nach seiner eigenen Sprache, <html lang="de"> aendert daran nichts:
// In der Testliste zum Sprint-3-Review (01.12.2026) zeigte ein Edge mit
// englischer Oberflaeche "12/01/2026" statt "01.12.2026". isoAusEingabe()
// liest, was dort getippt wird; geprueft wird auf dem Server.

/** Die Meldung fuer ein Datum, das sich nicht lesen laesst. Sagt, was zu tun ist (ADR 0009, C). */
export const DATUM_FEHLER = "Bitte das Datum im Format TT.MM.JJJJ eingeben, zum Beispiel 24.09.2026.";

/**
 * Eingabe aus einem Datumsfeld in ISO-8601: "1.12.2026", "01.12.2026" und
 * "1.12.26" werden "2026-12-01". Ein ISO-Datum (aus einem Link oder einem
 * Lesezeichen) bleibt, wie es ist. Ein leeres Feld gibt "" zurueck, alles, was
 * kein Kalendertag ist ("31.02.2026", "12/01/2026"), null.
 *
 * Ein zweistelliges Jahr ist 20JJ: Reserviert wird fuer die naechsten Wochen,
 * nicht fuer das letzte Jahrhundert.
 */
export function isoAusEingabe(eingabe: string): string | null {
    const text = eingabe.trim();
    if (text === "") return "";

    const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
    const de = /^(\d{1,2})\.(\d{1,2})\.(\d{2}|\d{4})$/.exec(text);

    let jahr: number, monat: number, tag: number;
    if (iso) {
        [jahr, monat, tag] = [Number(iso[1]), Number(iso[2]), Number(iso[3])];
    } else if (de) {
        [tag, monat, jahr] = [Number(de[1]), Number(de[2]), Number(de[3])];
        if (de[3].length === 2) jahr += 2000;
    } else {
        return null;
    }

    if (monat < 1 || monat > 12 || tag < 1 || tag > tageImMonat(jahr, monat)) return null;

    const zweistellig = (n: number) => String(n).padStart(2, "0");
    return `${jahr}-${zweistellig(monat)}-${zweistellig(tag)}`;
}

/** Gregorianischer Kalender: Schaltjahr alle 4 Jahre, nicht alle 100, doch alle 400. */
function tageImMonat(jahr: number, monat: number): number {
    if (monat === 2) {
        const schaltjahr = (jahr % 4 === 0 && jahr % 100 !== 0) || jahr % 400 === 0;
        return schaltjahr ? 29 : 28;
    }
    return [4, 6, 9, 11].includes(monat) ? 30 : 31;
}

/** "2026-09-24" wird zu "24.09.2026". Unerwartete Eingaben bleiben unveraendert. */
export function deutsch(iso: string): string {
    const teile = iso.split("-");
    if (teile.length !== 3) return iso;

    const [jahr, monat, tag] = teile;
    if (jahr.length !== 4 || monat.length !== 2 || tag.length !== 2) return iso;

    return `${tag}.${monat}.${jahr}`;
}

/** "24.09.2026 bis 28.09.2026". Bei einem einzigen Tag nur dieser Tag. */
export function zeitraumDeutsch(von: string, bis: string): string {
    return von === bis ? deutsch(von) : `${deutsch(von)} bis ${deutsch(bis)}`;
}

/**
 * Ein Zeitpunkt mit Uhrzeit fuer die Anzeige, z. B. im Aenderungsprotokoll:
 * "2026-11-12T09:42:00.000Z" wird "12.11.2026, 10:42".
 *
 * Hier ist Intl richtig und oben nicht: ein Kalendertag hat keine Zeitzone,
 * ein Zeitpunkt schon. Gespeichert wird in UTC, angezeigt in deutscher Zeit,
 * fest eingestellt statt der Zeitzone des Servers. Sonst zeigt ein Server in
 * einer anderen Zeitzone andere Uhrzeiten.
 */
export function zeitpunktDeutsch(iso: string): string {
    const zeit = new Date(iso);
    if (Number.isNaN(zeit.getTime())) return iso;
    return new Intl.DateTimeFormat("de-DE", {
        timeZone: "Europe/Berlin",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    }).format(zeit);
}
