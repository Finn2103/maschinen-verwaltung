import { KeinZugriff } from "@/components/KeinZugriff";
import { RolleWechsel } from "@/components/RolleWechsel";
import { SYSTEMDATEN } from "@/lib/rechte";
import { speicher } from "@/lib/speicher";
import { zugriff } from "../../sitzung";

// Benutzer und Rollen (#122, #8 Kriterium 6, Mockup 11): alle Benutzer mit
// Name, E-Mail-Adresse und Rolle; die Rolle ist direkt in der Zeile
// aenderbar. Eine Rolle je Person (F7).
//
// Recht "benutzer.rolle_zuweisen": Owner und Admin (Matrix, F2). Der Owner
// darf laut Matrix jede Rolle zuweisen, auch Admin. Die Regeln "letzter
// Admin" und "nicht selbst entziehen" stehen in lib/rechteverwaltung.ts.
//
// Anders als im Mockup:
// - fuenf Rollen statt drei (Matrix vom 16.11., F1)
// - keine Spalte "Letzte Anmeldung" und kein Knopf "Benutzer einladen": beides
//   kommt mit der Anmeldung (#43, F14). Bis dahin gibt es nur die fuenf
//   Beispielbenutzer der Probe-Anmeldung.
// - ein Knopf "Speichern" je Zeile: eine Auswahl, die beim Aendern sofort
//   speichert, waere eine Aenderung ohne Bestaetigung (WCAG 3.2.2,
//   ISO 9241-110 Steuerbarkeit).

export const metadata = { title: "Benutzer und Rollen" };

export default async function BenutzerUndRollen() {
  const zugang = await zugriff("benutzer.rolle_zuweisen", "/verwaltung/benutzer", SYSTEMDATEN);
  if (!zugang.erlaubt) return <KeinZugriff meldung={zugang.meldung} />;

  const [benutzer, rollen] = await Promise.all([speicher.alleBenutzer(), speicher.rollen()]);
  const ich = zugang.benutzer?.benutzerId;

  return (
    <main className="py-8">
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Benutzer und Rollen</h1>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          {benutzer.length === 1 ? "1 Benutzer" : `${benutzer.length} Benutzer`}
        </p>
      </div>
      <p className="mt-2 max-w-prose text-sm text-neutral-600 dark:text-neutral-400">
        Die Rolle bestimmt, was jemand darf. Jede Person hat genau eine Rolle. Eine geänderte
        Rolle wirkt ab der nächsten Anfrage des Benutzers.
      </p>

      {benutzer.length === 0 ? (
        <div className="mt-6 rounded border border-neutral-300 p-6 text-sm dark:border-neutral-700">
          <p className="font-medium">Noch keine Benutzer.</p>
          <p className="mt-1 text-neutral-600 dark:text-neutral-400">
            Benutzer kommen mit der Anmeldung (#43) dazu. Bis dahin gibt es die Beispielbenutzer
            der Probe-Anmeldung.
          </p>
        </div>
      ) : (
        // "relative" haelt die absolut positionierten sr-only-Texte im
        // Scrollbereich, sonst scrollt auf dem Handy die ganze Seite seitlich
        // (Muster aus PR #128).
        <div className="relative mt-6 overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <caption className="sr-only">Benutzer mit E-Mail-Adresse und Rolle</caption>
            {/* Auf dem Handy steht die E-Mail-Adresse unter dem Namen statt in
                einer eigenen Spalte: sonst laege die Rolle, um die es hier geht,
                rechts ausserhalb des Bildes. */}
            <thead>
              <tr className="border-b border-neutral-300 text-left dark:border-neutral-700">
                <th scope="col" className="py-2 pr-4 font-medium">Name</th>
                <th scope="col" className="hidden py-2 pr-4 font-medium sm:table-cell">E-Mail-Adresse</th>
                <th scope="col" className="py-2 font-medium">Rolle</th>
              </tr>
            </thead>
            <tbody>
              {benutzer.map((b) => (
                <tr key={b.benutzerId} className="border-b border-neutral-200 align-top dark:border-neutral-800">
                  <th scope="row" className="py-2 pr-4 text-left font-normal">
                    {b.name}
                    {b.benutzerId === ich && (
                      <span className="text-neutral-600 dark:text-neutral-400"> (Sie)</span>
                    )}
                    <span className="block font-mono text-xs break-all text-neutral-600 sm:hidden dark:text-neutral-400">
                      {b.email}
                    </span>
                  </th>
                  <td className="hidden py-2 pr-4 font-mono sm:table-cell">{b.email}</td>
                  <td className="py-2">
                    <RolleWechsel benutzerId={b.benutzerId} name={b.name} aktuell={b.rolle}>
                      {rollen.map((r) => (
                        <option key={r.rolle} value={r.rolle}>
                          {r.bezeichnung}
                        </option>
                      ))}
                    </RolleWechsel>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="mt-6 max-w-prose text-xs text-neutral-600 dark:text-neutral-400">
        Es bleibt immer mindestens ein aktiver Benutzer, der die Rechte der Rollen ändern darf, und
        niemand nimmt sich dieses Recht selbst. Rollen liegen bis zur Datenbank (#120) im
        Arbeitsspeicher des Servers und stehen nach einem Neustart wieder auf dem Beispielstand
        (ADR 0011).
      </p>
    </main>
  );
}
