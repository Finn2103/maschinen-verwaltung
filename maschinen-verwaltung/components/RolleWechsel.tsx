"use client";

// Auswahl und Knopf "Speichern" fuer die Rolle eines Benutzers (#122,
// Mockup 11: "die Rolle steht als Auswahlfeld direkt in der Zeile").
//
// Gebaut wie components/ProbeWechsel.tsx (#124), damit sich gleiche Dinge
// gleich verhalten (ISO 9241-110, Erwartungskonformitaet). Begruendung fuer
// "use client" wie dort: Rueckmeldung in der Zeile braucht Zustand im Browser.
//
// - waehrend des Speicherns: Knopf gesperrt, "Speichere …" (useActionState)
// - danach in der Zeile: was jetzt gilt, oder warum nichts gespeichert wurde
// - der Knopf erst aktiv, wenn eine andere Rolle gewaehlt ist (useState)
// - nach einer Ablehnung bleibt die Auswahl stehen (ADR 0009, C)
//
// Die Rollen bleiben auf dem Server: die <option>-Elemente rendert die Seite
// und gibt sie als children herein. Diese Komponente kennt weder Speicher
// noch Benutzer, nur die benutzer_id, den Namen fuer die Beschriftung und den
// Schluessel der aktuellen Rolle.
//
// Ohne JavaScript schickt das Formular normal an die Server Action ab. Damit
// der Knopf dann nicht gesperrt bleibt, gilt die Sperre erst, wenn die Seite
// im Browser laeuft.

import { useActionState, useState, useSyncExternalStore, type ReactNode } from "react";
import { rolleZuweisenAbsenden, type RolleZustand } from "@/app/verwaltung/benutzer/aktionen";

type Props = {
  benutzerId: string;
  /** Fuer die Beschriftung: "Rolle von Alexa Börsch". */
  name: string;
  /** Schluessel der gespeicherten Rolle, z. B. "mitarbeiter". */
  aktuell: string;
  /** Die <option>-Elemente, gerendert auf dem Server. */
  children: ReactNode;
};

const nichtsAbonnieren = () => () => {};

export function RolleWechsel({ benutzerId, name, aktuell, children }: Props) {
  const [zustand, speichern, laeuft] = useActionState<RolleZustand, FormData>(rolleZuweisenAbsenden, null);
  const imBrowser = useSyncExternalStore(
    nichtsAbonnieren,
    () => true,
    () => false,
  );

  // Was die Auswahl zeigt: nach einer Ablehnung die gewaehlte Rolle, sonst
  // die gespeicherte. "stand" baut die Auswahl neu auf, sobald sich das
  // aendert (React setzt das Formular nach einer Action zurueck, siehe
  // ProbeWechsel), und die Wahl faengt dort neu an. Zurueckgesetzt wird im
  // Rendern (React-Doku, "Storing information from previous renders"), damit
  // die Wahl auch zur Anzeige passt, wenn ein frueherer Stand wiederkommt.
  const angezeigt = zustand && !zustand.ok ? zustand.rolle : aktuell;
  const stand = `${aktuell}|${angezeigt}`;
  const [wahl, setWahl] = useState({ stand, wert: angezeigt });
  if (wahl.stand !== stand) setWahl({ stand, wert: angezeigt });
  const gewaehlt = wahl.stand === stand ? wahl.wert : angezeigt;

  const unberuehrt = gewaehlt === angezeigt;
  const gesperrt = laeuft || (imBrowser && gewaehlt === aktuell);
  const id = `rolle-${benutzerId}`;

  return (
    <form action={speichern} aria-busy={laeuft} className="flex flex-wrap items-center gap-x-2 gap-y-1">
      <input type="hidden" name="benutzer" value={benutzerId} />
      <label htmlFor={id} className="sr-only">
        Rolle von {name}
      </label>
      <select
        key={stand}
        id={id}
        name="rolle"
        defaultValue={angezeigt}
        onChange={(e) => setWahl({ stand, wert: e.target.value })}
        className="rounded border border-neutral-500 bg-white px-2 py-1 text-neutral-900 dark:border-neutral-400 dark:bg-neutral-900 dark:text-neutral-100"
      >
        {children}
      </select>
      <button
        type="submit"
        disabled={gesperrt}
        className="rounded border border-neutral-500 px-3 py-1 font-medium disabled:cursor-not-allowed disabled:opacity-60 dark:border-neutral-400"
      >
        {laeuft ? "Speichere …" : "Speichern"}
        <span className="sr-only"> (Rolle von {name})</span>
      </button>
      {/* Immer im DOM und nie ausgeblendet, damit Screenreader die Meldung
          vorlesen, sobald sie erscheint. */}
      <p role="status" className="basis-full text-green-800 dark:text-green-300">
        {zustand?.ok && unberuehrt && !laeuft ? `✓ ${zustand.meldung}` : ""}
      </p>
      {zustand && !zustand.ok && unberuehrt && !laeuft && (
        <p
          role="alert"
          className="basis-full max-w-sm rounded border-l-4 border-red-700 bg-red-50 p-2 text-red-900 dark:border-red-400 dark:bg-red-950 dark:text-red-100"
        >
          {zustand.meldung}
        </p>
      )}
    </form>
  );
}
