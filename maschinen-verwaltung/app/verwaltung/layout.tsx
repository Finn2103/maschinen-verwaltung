import Link from "next/link";
import { SYSTEMDATEN, type Recht } from "@/lib/rechte";
import { kann } from "../sitzung";

// Rahmen fuer den Verwaltungsbereich (Personal, Mockups 06 bis 13).
//
// KEINE RECHTEPRUEFUNG HIER: ein Layout laeuft beim Wechsel zwischen Seiten
// nicht neu (Next.js-Doku, Guides, Authentication). Jede Seite darunter
// prueft deshalb selbst (#8 Teil 1). Das Layout fragt nur nach, welche Links
// es zeigt; das haelt nichts fest.
//
// Die Navigation zeigt nur, was es gibt und wohin die Rolle darf: einen Link
// nur mit dem Recht der Seite dahinter (#122). Kunden, Reservierungen und
// Rechnungen aus dem Mockup haben noch keine Seite und stehen deshalb nicht
// da: ein Link ins Leere waere schlechter als keiner.
//
// Reihenfolge wie die Seitenleiste in den Mockups 11 bis 13: erst die
// Stammdaten, dann Benutzer und Rollen, Rechte, Zugriffsprotokoll.

const LINKS: { href: string; text: string; recht: Recht }[] = [
  { href: "/verwaltung/maschinen", text: "Maschinen", recht: "maschine.liste" },
  { href: "/verwaltung/benutzer", text: "Benutzer und Rollen", recht: "benutzer.rolle_zuweisen" },
  { href: "/verwaltung/rechte", text: "Rechte je Rolle", recht: "rolle.rechte_aendern" },
  { href: "/verwaltung/zugriffe", text: "Abgelehnte Zugriffe", recht: "protokoll.abgelehnte_zugriffe" },
];

export default async function VerwaltungLayout({ children }: LayoutProps<"/verwaltung">) {
  const erlaubt = await Promise.all(LINKS.map((l) => kann(l.recht, SYSTEMDATEN)));
  const sichtbar = LINKS.filter((_, i) => erlaubt[i]);

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8">
      <header className="flex flex-wrap items-baseline gap-x-6 gap-y-2 border-b border-neutral-300 pb-3 dark:border-neutral-700">
        <p className="font-semibold">Maschinenverleih · Verwaltung</p>
        {sichtbar.length > 0 && (
          <nav aria-label="Verwaltung">
            {/* flex-wrap: vier Links passen auf dem Handy nicht in eine Zeile. */}
            <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
              {sichtbar.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="underline underline-offset-2">
                    {l.text}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>
      {children}
    </div>
  );
}
