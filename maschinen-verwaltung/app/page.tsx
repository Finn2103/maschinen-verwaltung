import { speicher } from "@/lib/speicher";
import { auswahlwerte, suche, suchfilterAusAdresse, type Suchfilter } from "@/lib/suche";
import { Suchformular } from "@/components/Suchformular";
import { KeinZugriff } from "@/components/KeinZugriff";
import Link from "next/link";
import { zugriff } from "./sitzung";

// Benennt die Seite, nicht die Anwendung (WCAG 2.4.2).
//
// "absolute" statt eines einfachen Titels, weil die Vorlage aus dem Layout hier
// NICHT greift: sie gilt nur fuer untergeordnete Routenabschnitte, und
// app/page.tsx liegt im selben Abschnitt wie app/layout.tsx. Ohne "absolute"
// hiesse die Startseite nur "Maschinen suchen", jede Unterseite dagegen
// "... · Maschinenverleih". Steht so in der Next.js-Dokumentation unter
// generateMetadata, Abschnitt title.template.
export const metadata = {
  title: { absolute: "Maschinen suchen · Maschinenverleih" },
};

type Props = { searchParams: Promise<Suchfilter> };

export default async function Startseite({ searchParams }: Props) {
  // Suchen darf jeder, auch ohne Anmeldung (F5). Geprueft wird trotzdem, damit
  // es greift, falls das Recht einer Rolle entzogen wird (#8).
  const zugang = await zugriff("maschine.suchen", "/");
  if (!zugang.erlaubt) {
    return (
      <div className="mx-auto w-full max-w-3xl px-4">
        <KeinZugriff meldung={zugang.meldung} />
      </div>
    );
  }

  // Von und Bis kommen aus dem Formular als TT.MM.JJJJ, aus Links als ISO.
  // Danach steht im Filter ISO, auch im Link "Reservieren" unten.
  const { filter, fehler } = suchfilterAusAdresse(await searchParams);
  // Maschinen und Belegungen ueber den Speicher, damit angelegte
  // Reservierungen (#85) und angelegte oder geaenderte Maschinen (#2)
  // mitzaehlen (ADR 0011).
  const maschinen = await speicher.maschinen();
  const treffer = fehler ? [] : await suche(maschinen, filter, speicher);
  const { kategorien, standorte } = auswahlwerte(maschinen);

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Maschinen suchen</h1>
        <Link href="/meine-reservierungen" className="text-sm underline underline-offset-2">
          Meine Reservierungen
        </Link>
      </div>

      <Suchformular
        werte={filter}
        fehler={fehler}
        kategorien={kategorien}
        standorte={standorte}
      />

      <p
        aria-live="polite"
        className="mt-8 text-sm text-neutral-600 dark:text-neutral-400"
      >
        {fehler
          ? "Suche nicht ausgeführt, bitte Eingabe prüfen."
          : `${treffer.length} von ${maschinen.length} Maschinen verfügbar.`}
      </p>

      {!fehler && treffer.length === 0 ? (
        <div className="mt-6 rounded border border-neutral-200 p-6 text-sm dark:border-neutral-800">
          <p className="font-medium">Keine Maschine im gewählten Zeitraum frei.</p>
          <p className="mt-1 text-neutral-600 dark:text-neutral-400">
            Wählen Sie einen anderen Zeitraum, oder setzen Sie Kategorie und
            Standort auf &bdquo;alle&ldquo;.
          </p>
        </div>
      ) : (
        <ul className="mt-6 divide-y divide-neutral-200 dark:divide-neutral-800">
          {treffer.map((maschine) => (
            <li key={maschine.inventarnummer} className="py-4">
              <h2 className="font-medium">{maschine.bezeichnung}</h2>
              <dl className="mt-1 grid grid-cols-[auto_1fr] gap-x-4 text-sm text-neutral-600 dark:text-neutral-400">
                <dt>Inventarnummer</dt>
                <dd>{maschine.inventarnummer}</dd>
                <dt>Kategorie</dt>
                <dd>{maschine.kategorie}</dd>
                <dt>Standort</dt>
                <dd>{maschine.standort}</dd>
              </dl>

              <Link
                href={`/reservieren/${maschine.inventarnummer}${
                  filter.von && filter.bis
                    ? `?von=${filter.von}&bis=${filter.bis}`
                    : ""
                }`}
                className="mt-2 inline-block text-sm underline underline-offset-2"
              >
                Reservieren
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}