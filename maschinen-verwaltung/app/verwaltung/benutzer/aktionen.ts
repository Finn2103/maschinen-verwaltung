"use server";

// Server Action "Rolle zuweisen" (#122, Mockup 11), aufgebaut wie
// app/verwaltung/maschinen/aktionen.ts: Formular lesen, Recht pruefen, an die
// Fachlogik geben, das Ergebnis serialisierbar zurueckgeben.
//
// RECHTEPRUEFUNG als Erstes, vor jedem Lesen und Schreiben: Rolle zuweisen
// duerfen Owner und Admin (Matrix, F2). Dass die Seite schon prueft, reicht
// nicht: eine Server Action laesst sich ohne die Seite direkt aufrufen. Mit
// SYSTEMDATEN reicht "eigene" nicht (lib/rechte.ts).
//
// Die Regeln "letzter Admin" und "nicht selbst entziehen" prueft die
// Fachlogik (lib/rechteverwaltung.ts), nicht diese Datei.
//
// Keine Weiterleitung nach dem Speichern wie bei den Maschinen: die
// Rueckmeldung steht in der Zeile, in der man gerade ist
// (components/RolleWechsel.tsx). revalidatePath, damit die Tabelle und die
// Probe-Anmeldung oben die neue Rolle zeigen.
//
// Ausnahme: wer sich selbst eine Rolle gibt, die keine Rollen zuweisen darf
// (z. B. der Owner sich "Mitarbeiter"), darf die Seite ab jetzt nicht mehr
// sehen. Sie neu anzuzeigen hielte einen abgelehnten Zugriff fest, den es
// nicht gab. Deshalb dann weiter zur Suche; oben steht die neue Rolle.

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { SYSTEMDATEN } from "@/lib/rechte";
import { rolleZuweisen } from "@/lib/rechteverwaltung";
import { speicher } from "@/lib/speicher";
import { kann, zielText, zugriff } from "../../sitzung";

/**
 * null vor dem ersten Absenden. "rolle" ist die gewaehlte Rolle, damit die
 * Auswahl nach einer Ablehnung stehen bleibt (ADR 0009, C).
 */
export type RolleZustand = { ok: boolean; meldung: string; rolle: string } | null;

export async function rolleZuweisenAbsenden(_vorher: RolleZustand, daten: FormData): Promise<RolleZustand> {
  const benutzerId = String(daten.get("benutzer") ?? "");
  const rolle = String(daten.get("rolle") ?? "");

  const zugang = await zugriff(
    "benutzer.rolle_zuweisen",
    `Aktion: Rolle zuweisen (${zielText(benutzerId)})`,
    SYSTEMDATEN,
  );
  if (!zugang.erlaubt) return { ok: false, meldung: `${zugang.meldung} Nichts gespeichert.`, rolle };
  // Ohne Anmeldung gibt es das Recht nicht (OHNE_ANMELDUNG), erlaubt heisst
  // also angemeldet. Die Abfrage braucht TypeScript.
  if (!zugang.benutzer) return { ok: false, meldung: "Bitte zuerst anmelden. Nichts gespeichert.", rolle };

  const ergebnis = await rolleZuweisen(speicher, zugang.benutzer, benutzerId, rolle);
  if (ergebnis.ok && ergebnis.geaendert) {
    revalidatePath("/", "layout");
    const selbst = benutzerId === zugang.benutzer.benutzerId;
    if (selbst && !(await kann("benutzer.rolle_zuweisen", SYSTEMDATEN))) redirect("/");
  }
  return { ok: ergebnis.ok, meldung: ergebnis.meldung, rolle };
}
