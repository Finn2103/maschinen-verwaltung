"use server";

// Server Action "Rechte einer Rolle aendern" (#122, Mockup 12), aufgebaut wie
// app/verwaltung/benutzer/aktionen.ts. Eine Zeile der Seite je Absenden: ein
// Recht, fuer jede Rolle "alle", "eigene" oder leer (nein).
//
// RECHTEPRUEFUNG als Erstes: Rechte aendern darf nur der Admin (Matrix, F2),
// auch beim direkten Aufruf ohne die Seite. Die Regeln "letzter Admin" und
// "nicht selbst entziehen" prueft die Fachlogik (lib/rechteverwaltung.ts).

import { revalidatePath } from "next/cache";
import { SYSTEMDATEN } from "@/lib/rechte";
import { rechteSetzen } from "@/lib/rechteverwaltung";
import { speicher } from "@/lib/speicher";
import { zielText, zugriff } from "../../sitzung";

/** Die Auswahlfelder einer Zeile heissen "umfang:<rolle>", z. B. "umfang:mitarbeiter". */
const FELD = "umfang:";

/**
 * null vor dem ersten Absenden. "eingaben" sind die abgeschickten Werte je
 * Rolle, damit sie nach einer Ablehnung stehen bleiben (ADR 0009, C).
 */
export type RechteZustand = { ok: boolean; meldung: string; eingaben: Record<string, string> } | null;

export async function rechteSetzenAbsenden(_vorher: RechteZustand, daten: FormData): Promise<RechteZustand> {
  const recht = String(daten.get("recht") ?? "");
  // Object.fromEntries legt eigene Eigenschaften an, auch fuer einen Namen
  // wie "__proto__". Eine unbekannte Rolle lehnt die Fachlogik ab.
  const eingaben: Record<string, string> = Object.fromEntries(
    [...daten.entries()]
      .filter(([name]) => name.startsWith(FELD))
      .map(([name, wert]) => [name.slice(FELD.length), String(wert)]),
  );

  const zugang = await zugriff("rolle.rechte_aendern", `Aktion: Rechte ändern (${zielText(recht)})`, SYSTEMDATEN);
  if (!zugang.erlaubt) return { ok: false, meldung: `${zugang.meldung} Nichts gespeichert.`, eingaben };
  if (!zugang.benutzer) return { ok: false, meldung: "Bitte zuerst anmelden. Nichts gespeichert.", eingaben };

  const ergebnis = await rechteSetzen(speicher, zugang.benutzer, recht, eingaben);
  if (ergebnis.ok && ergebnis.aenderungen.length > 0) revalidatePath("/", "layout");
  return { ok: ergebnis.ok, meldung: ergebnis.meldung, eingaben };
}
