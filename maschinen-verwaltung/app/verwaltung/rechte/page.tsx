import { KeinZugriff } from "@/components/KeinZugriff";
import { RechteZeile } from "@/components/RechteZeile";
import { SYSTEMDATEN } from "@/lib/rechte";
import { rechteMatrix } from "@/lib/rechteverwaltung";
import { speicher } from "@/lib/speicher";
import { zugriff } from "../../sitzung";

// Rechte je Rolle (#122, #8 Kriterium 6, Mockup 12): alle 26 Rechte fuer die
// fuenf Rollen, je Zelle "alle", "eigene" oder "nein". Eine Aenderung ist
// eine Zeile mehr, weniger oder anders in rolle_recht (relational.md 4.7) und
// wirkt ab der naechsten Anfrage, ohne Code oder SQL anzufassen.
//
// Recht "rolle.rechte_aendern": nur der Admin (Matrix, F2). Was danach gilt
// (letzter Admin, nicht selbst entziehen), prueft lib/rechteverwaltung.ts.
//
// Anders als im Mockup: fuenf Rollen statt drei und alle 26 Rechte der Matrix
// vom 16.11. statt sieben Beispielzeilen; statt Haken und Strich eine Auswahl
// je Zelle, weil es neben "ja" und "nein" auch "eigene" gibt. Gespeichert wird
// je Zeile (components/RechteZeile.tsx).

export const metadata = { title: "Rechte je Rolle" };

export default async function RechteJeRolle() {
  const zugang = await zugriff("rolle.rechte_aendern", "/verwaltung/rechte", SYSTEMDATEN);
  if (!zugang.erlaubt) return <KeinZugriff meldung={zugang.meldung} />;

  const { rollen, zeilen } = await rechteMatrix(speicher);
  const rollenText = rollen.map(({ rolle, bezeichnung }) => ({ rolle, bezeichnung }));

  return (
    <main className="py-8">
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Rechte je Rolle</h1>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          {zeilen.length} Rechte · {rollen.length} Rollen
        </p>
      </div>
      <dl className="mt-2 grid max-w-prose grid-cols-[auto_1fr] gap-x-3 text-sm text-neutral-600 dark:text-neutral-400">
        <dt className="font-medium text-neutral-900 dark:text-neutral-100">alle</dt>
        <dd>für alle Datensätze</dd>
        <dt className="font-medium text-neutral-900 dark:text-neutral-100">eigene</dt>
        <dd>nur für die eigenen, z. B. die Reservierungen eines Kunden</dd>
        <dt className="font-medium text-neutral-900 dark:text-neutral-100">nein</dt>
        <dd>kein Recht</dd>
      </dl>
      <p className="mt-2 max-w-prose text-sm text-neutral-600 dark:text-neutral-400">
        Gespeichert wird je Zeile. Eine Änderung wirkt ab der nächsten Anfrage.
      </p>

      {rollen.length === 0 ? (
        <div className="mt-6 rounded border border-neutral-300 p-6 text-sm dark:border-neutral-700">
          <p className="font-medium">Noch keine Rollen angelegt.</p>
          <p className="mt-1 text-neutral-600 dark:text-neutral-400">
            Die Rollen stehen in der Tabelle „rolle“ (docs/datenmodell/schema.sql). Ohne Rolle gibt
            es nichts zuzuordnen.
          </p>
        </div>
      ) : (
        // "relative" haelt die absolut positionierten sr-only-Texte im
        // Scrollbereich (Muster aus PR #128). Auf dem Handy scrollt nur die
        // Tabelle seitlich; die Spalte "Recht" bleibt dabei stehen (sticky).
        <div className="relative mt-6 overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <caption className="sr-only">
              Rechte je Rolle: je Zeile ein Recht, je Spalte eine Rolle, gespeichert wird je Zeile
            </caption>
            <thead>
              <tr className="border-b border-neutral-300 text-left dark:border-neutral-700">
                <th scope="col" className="sticky left-0 z-10 bg-background py-2 pr-3 font-medium">
                  Recht
                </th>
                {rollen.map((r) => (
                  <th key={r.rolle} scope="col" className="py-2 pr-2 font-medium">
                    {r.bezeichnung}
                  </th>
                ))}
                <th scope="col" className="py-2 font-medium">
                  <span className="sr-only">Speichern</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {zeilen.map((z) => (
                <RechteZeile
                  key={z.recht}
                  recht={z.recht}
                  bezeichnung={z.bezeichnung}
                  rollen={rollenText}
                  gespeichert={Object.fromEntries(rollen.map((r) => [r.rolle, z.umfang[r.rolle] ?? ""]))}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="mt-6 max-w-prose text-xs text-neutral-600 dark:text-neutral-400">
        Es bleibt immer mindestens ein aktiver Benutzer, der die Rechte der Rollen ändern darf, und
        niemand nimmt sich dieses Recht selbst. Die Rechte liegen bis zur Datenbank (#120) im
        Arbeitsspeicher des Servers und stehen nach einem Neustart wieder auf der Matrix vom
        16.11. (ADR 0011).
      </p>
    </main>
  );
}
