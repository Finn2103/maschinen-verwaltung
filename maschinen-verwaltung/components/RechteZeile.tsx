"use client";

// Eine Zeile der Seite "Rechte je Rolle" (#122, Mockup 12): ein Recht, je
// Rolle eine Auswahl "alle", "eigene" oder "nein", und ein Knopf "Speichern"
// fuer diese Zeile.
//
// Begruendung fuer "use client" wie bei components/RolleWechsel.tsx: die
// Rueckmeldung gehoert in die Zeile, in der man gerade ist, nicht oben auf
// eine neu geladene Seite. Dazu zeigt die Zeile, was noch nicht gespeichert
// ist: bei 26 Zeilen mit je eigenem Knopf sieht man sonst nicht, dass eine
// geaenderte Auswahl ohne "Speichern" nichts bewirkt hat.
//
// Ein Formular kann keine Tabellenzeile umschliessen. Das <form> steht deshalb
// in der letzten Zelle, die Auswahlfelder der anderen Zellen gehoeren ueber
// das HTML-Attribut "form" dazu. Ohne JavaScript schickt der Browser sie
// genauso mit.
//
// Die Komponente bekommt nur Text: Schluessel und Bezeichnung des Rechts, die
// Rollen und den gespeicherten Umfang je Rolle. Fachlogik und Speicher bleiben
// auf dem Server.

import { useActionState, useState, useSyncExternalStore } from "react";
import { rechteSetzenAbsenden, type RechteZustand } from "@/app/verwaltung/rechte/aktionen";

type Props = {
  /** Schluessel des Rechts, z. B. "maschine.anlegen". */
  recht: string;
  bezeichnung: string;
  rollen: { rolle: string; bezeichnung: string }[];
  /** Gespeicherter Umfang je Rolle: "alle", "eigene" oder "" fuer nein. */
  gespeichert: Record<string, string>;
};

/** Wert und Text der Auswahl. Leer heisst: keine Zeile in rolle_recht. */
const AUSWAHL: [string, string][] = [
  ["alle", "alle"],
  ["eigene", "eigene"],
  ["", "nein"],
];

const nichtsAbonnieren = () => () => {};

export function RechteZeile({ recht, bezeichnung, rollen, gespeichert }: Props) {
  const [zustand, speichern, laeuft] = useActionState<RechteZustand, FormData>(rechteSetzenAbsenden, null);
  const imBrowser = useSyncExternalStore(
    nichtsAbonnieren,
    () => true,
    () => false,
  );

  // Was die Auswahlfelder zeigen: nach einer Ablehnung die abgeschickten
  // Werte, sonst der gespeicherte Stand. Aendert sich das, baut "stand" die
  // Felder neu auf (React setzt das Formular nach einer Action zurueck, siehe
  // components/ProbeWechsel.tsx), und die Wahl im Browser faengt dort neu an.
  // Das Zuruecksetzen im Rendern ist das Muster aus der React-Doku
  // ("Storing information from previous renders"); so passt die Wahl auch
  // dann zur Anzeige, wenn ein frueherer Stand spaeter wiederkommt.
  const angezeigt = zustand && !zustand.ok ? { ...gespeichert, ...zustand.eingaben } : gespeichert;
  const stand = JSON.stringify([gespeichert, angezeigt]);
  const [wahl, setWahl] = useState({ stand, werte: angezeigt });
  if (wahl.stand !== stand) setWahl({ stand, werte: angezeigt });
  const werte = wahl.stand === stand ? wahl.werte : angezeigt;

  const offen = rollen.filter((r) => werte[r.rolle] !== gespeichert[r.rolle]);
  const unberuehrt = rollen.every((r) => werte[r.rolle] === angezeigt[r.rolle]);
  const gesperrt = laeuft || (imBrowser && offen.length === 0);
  const formular = `rechte-${recht}`;

  const meldung = laeuft ? "" : zustand && unberuehrt ? zustand.meldung : "";
  const hinweis =
    !laeuft && !(zustand && unberuehrt) && offen.length > 0
      ? `${offen.length === 1 ? "1 Änderung" : `${offen.length} Änderungen`} noch nicht gespeichert`
      : "";

  return (
    <tr className="border-b border-neutral-200 align-top dark:border-neutral-800">
      {/* min-w-36: auf dem Handy so schmal wie moeglich, damit neben der
          stehenbleibenden Spalte noch Rollen zu sehen sind; auf breiten
          Bildschirmen verteilt die Tabelle den Platz selbst. */}
      <th scope="row" className="sticky left-0 z-10 min-w-36 bg-background py-2 pr-3 text-left font-normal">
        {bezeichnung}
        <span className="block font-mono text-xs break-all text-neutral-600 dark:text-neutral-400">{recht}</span>
      </th>
      {rollen.map((r) => {
        const id = `${formular}-${r.rolle}`;
        const geaendert = werte[r.rolle] !== gespeichert[r.rolle];
        return (
          <td key={r.rolle} className="py-2 pr-2">
            <label htmlFor={id} className="sr-only">
              {r.bezeichnung}: {bezeichnung}
            </label>
            <select
              key={stand}
              id={id}
              form={formular}
              name={`umfang:${r.rolle}`}
              defaultValue={angezeigt[r.rolle] ?? ""}
              onChange={(e) => setWahl({ stand, werte: { ...werte, [r.rolle]: e.target.value } })}
              className={
                "rounded bg-white px-1.5 py-1 text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100 " +
                (geaendert
                  ? "border-2 border-amber-700 dark:border-amber-400"
                  : "border border-neutral-500 dark:border-neutral-400")
              }
            >
              {AUSWAHL.map(([wert, text]) => (
                <option key={wert} value={wert}>
                  {text}
                </option>
              ))}
            </select>
          </td>
        );
      })}
      <td className="py-2">
        <form id={formular} action={speichern} aria-busy={laeuft} className="flex w-48 flex-col items-start gap-1">
          <input type="hidden" name="recht" value={recht} />
          {/* Der Stand beim Laden: gespeichert wird nur, was davon abweicht.
              So setzt eine veraltete Seite keine fremde Aenderung zurueck. */}
          {rollen.map((r) => (
            <input key={r.rolle} type="hidden" name={`vorher:${r.rolle}`} value={gespeichert[r.rolle] ?? ""} />
          ))}
          <button
            type="submit"
            disabled={gesperrt}
            className="rounded border border-neutral-500 px-3 py-1 font-medium disabled:cursor-not-allowed disabled:opacity-60 dark:border-neutral-400"
          >
            {laeuft ? "Speichere …" : "Speichern"}
            <span className="sr-only"> ({bezeichnung})</span>
          </button>
          {/* Immer im DOM und nie ausgeblendet, damit Screenreader vorlesen. */}
          <p role="status" className="text-xs">
            {zustand?.ok && meldung ? (
              <span className="text-green-800 dark:text-green-300">✓ {meldung}</span>
            ) : (
              <span className="text-amber-800 dark:text-amber-300">{hinweis}</span>
            )}
          </p>
          {zustand && !zustand.ok && meldung && (
            <p
              role="alert"
              className="rounded border-l-4 border-red-700 bg-red-50 p-2 text-xs text-red-900 dark:border-red-400 dark:bg-red-950 dark:text-red-100"
            >
              {meldung}
            </p>
          )}
        </form>
      </td>
    </tr>
  );
}
