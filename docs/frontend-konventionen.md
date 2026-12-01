# Oberflächen-Konventionen

**Status:** Alle Entscheidungen getroffen. Abschnitt 2 am 01.10.2026, Benennung und Rückgabetag am 08.10.2026

Zweck: Im Review stellt das Lehrerteam **vertiefende Fragen ähnlich einem Fachgespräch in
der Abschlussprüfung**. Wer Muster beim Programmieren nebenbei wählt, kann hinterher nicht
sagen warum. Wer sie vorher festlegt und begründet, hat auf jede Frage eine Antwort.

Dieses Dokument ist deshalb zweierlei: **Regelwerk für den Code** und **Prüfungsvorbereitung.**
Abschnitt 4 listet die Fragen, die kommen werden, mit Verweis auf die Antwort.

---

## 1 Nicht verhandelbar

Folgt aus der Pflichtliste der Aufgabenstellung, nicht aus Geschmack.

| Regel | Warum |
| --- | --- |
| **Kein Datenzugriff aus Client-Komponenten.** Jeder Zugriff läuft über die Route Handlers des Servers | Client-Server-Architektur ist Pflicht. Der bequeme Supabase-Weg, direkt aus dem Browser, reißt sie |
| **Die Domänenschicht liegt auf dem Server und ist objektorientiert.** Klassen mit Verhalten: `Maschine`, `Reservierung`, `Rechnung` | Objektorientierter Ansatz ist Pflicht. React-Komponenten sind Oberfläche, nicht Modell |
| **Validierung an jeder Systemgrenze**, nicht auf Typen verlassen | TypeScript-Typen sind nach dem Übersetzen weg. Ein Typ ist eine Zusage, keine Kontrolle |
| **Jedes Eingabefeld hat ein sichtbares `<label for>`**, keine Platzhalter als Ersatz | Akzeptanzkriterium in #1 |
| **Fehlermeldungen werden über `aria-describedby` mit ihrem Feld verknüpft**, dazu `aria-invalid` | Akzeptanzkriterium in #1. Visuell darunter reicht nicht |
| **Richtiges HTML vor ARIA.** Ein `<button>` braucht kein `role` | Falsches ARIA ist schlechter als keines |
| **Sichtbarer Fokus** auf allem, was bedienbar ist | Tastaturbedienbarkeit ist Akzeptanzkriterium |

---

## 2 Zu entscheiden

### 2.1 Wie wird gestylt?

| Option | Dafür | Dagegen |
| --- | --- | --- |
| **CSS Modules** | In Next.js eingebaut, keine Abhängigkeit. Normales CSS mit lokalem Geltungsbereich. Mechanismus in einem Satz erklärbar: der Bundler hängt einen Hash an den Klassennamen, damit Namen nicht kollidieren | Kein Token-System von Haus aus, löst man mit CSS-Variablen |
| **Tailwind CSS** | Schnell geschrieben, von sich aus konsistent. Wenn du es schon kennst, der schnellste Weg | Man muss verteidigen, warum im Markup zwanzig Klassennamen stehen. Zusätzlicher Bauschritt |
| **CSS-in-JS** (styled-components u. ä.) | Styles direkt bei der Komponente | Läuft zur Laufzeit, reibt sich mit Server-Komponenten, zusätzliche Abhängigkeit. Schwächste Wahl hier |

**Vorschlag: CSS Modules plus CSS-Variablen für Design-Tokens.** Begründung, die im
Fachgespräch trägt: keine zusätzliche Abhängigkeit, der Mechanismus ist in einem Satz
erklärt, und die Barrierefreiheits-Arbeit, Fokusrahmen, Kontraste, ist gewöhnliches CSS.

Wenn Tempo wichtiger ist als Erklärbarkeit und du Tailwind schon kannst, ist Tailwind
vertretbar, dann aber bewusst, mit dem Satz „utility-first, damit Stile nicht auseinander
laufen" im Kopf.

> **Entschieden am 01.10.2026: Tailwind CSS.**
>
> Begründung des Teams: CSS beherrsche ich bereits, CSS Modules wären für mich kaum etwas
> Neues. Die Aufgabenstellung verlangt Technologien, die wir noch nicht gut können, also
> nehmen wir Tailwind. **Falls sich am Ende herausstellt, dass Tailwind hier die falsche
> Wahl war, ist genau das ein Ergebnis**, das sich im Review vertreten lässt. Eine
> begründete Entscheidung, die sich als suboptimal erweist, ist mehr wert als eine
> Entscheidung, bei der nichts gelernt wurde.
>
> **Damit eingekauft, bewusst:** zusätzliche Abhängigkeit und ein Bauschritt. Und die
> Rückfrage im Fachgespräch, warum zwanzig Klassennamen im Markup stehen. Die Antwort
> darauf: utility-first, damit Stile nicht auseinanderlaufen und jede Änderung dort
> passiert, wo das Element steht.
>
> **Wiederverwendung läuft über Komponenten, nicht über `@apply`.** `@apply` kann man
> benutzen, es dreht Tailwind aber gegen seine eigene Idee: man hätte dann CSS-Klassen, die
> innen aus Utilities bestehen. Wird `@apply` doch irgendwo nötig, kommt eine Notiz hierher,
> warum.

### 2.2 Wo liegen die Design-Tokens?

Farben, Abstände, Schriftgrößen an **einer** Stelle als CSS-Variablen, nicht verstreut.
Zwei Fragen, die dazugehören: Gibt es eine dunkle Darstellung? Woher kommen die Kontrastwerte?

> **Entschieden am 01.10.2026:** Tokens in **`app/globals.css`**, dunkle Darstellung **ja**.
>
> Alle Farben einmal als CSS-Variablen auf `:root`, für die dunkle Darstellung an einer
> Stelle überschrieben. Komponenten greifen nur über die Variablen zu und kennen keine
> festen Farbwerte, sonst steht in jeder Datei dieselbe Farbe zweimal.
>
> **Zur Ordnerstruktur:** gewünscht war ein `styles`-Ordner mit mehreren nach Logik
> getrennten Dateien, etwa `main.css` und `button.css`. Mit Tailwind bleiben diese Dateien
> weitgehend leer, weil die Stile im Markup stehen. Deshalb: das Globale, also Tokens, Reset
> und dunkle Darstellung, liegt in `app/globals.css`. Wird darüber hinaus eigenes CSS nötig,
> kommt es nach Logik getrennt in `styles/` und bekommt hier eine Zeile, wofür.
>
> **Kontrastwerte werden gemessen, nicht geschätzt.** Woher die Mindestwerte kommen, legt
> die Barrierefreiheits-Checkliste aus #44 fest.

### 2.3 Zustandsverwaltung

Solange es geht: **kein globaler Speicher.** Zustand so lokal wie möglich, Daten über Props
nach unten, Ereignisse nach oben. Ein Store wird erst eingeführt, wenn ein konkretes Problem
ihn erzwingt, und dann mit einer Notiz hier, warum.

> **Entschieden am 01.10.2026: nur lokaler Zustand.** Ein Store wird eingeführt, wenn ein
> konkretes Problem ihn erzwingt, und dann mit einer Notiz hier, welches.

### Was damit gemeint ist

Zustand ist jeder Wert, der sich ändert und nach dem die Oberfläche anders aussehen muss.
In #1 sind das: der eingegebene Zeitraum, die Kategorie, die Trefferliste, ob gerade gesucht
wird, welche Fehlermeldung steht.

Dafür gibt es drei Stufen:

| Stufe | Wo der Wert liegt | Wann |
| --- | --- | --- |
| **Lokal** | in der Komponente, die ihn braucht | ein aufgeklapptes Menü, ein einzelnes Feld |
| **Hochgezogen** | in der gemeinsamen Elternkomponente, nach unten durchgereicht | zwei Komponenten brauchen denselben Wert |
| **Globaler Speicher** | außerhalb des Komponentenbaums, für alle erreichbar | viele weit auseinanderliegende Stellen |

„Daten über Props nach unten, Ereignisse nach oben" ist die mittlere Stufe. Beispiel aus
#1: Suchformular und Ergebnisliste brauchen beide die Filter, also liegen die Filter auf
der Seite darüber. Das Formular meldet Änderungen nach oben, die Liste bekommt das Ergebnis
nach unten.

**Warum kein Store.** Nicht aus Prinzip, sondern weil er ein Problem löst, das wir nicht
haben: Werte, die an vielen weit entfernten Stellen gebraucht werden. Bei uns liegen
Formular und Liste direkt nebeneinander.

Dazu kommt ein Argument, das im Fachgespräch trägt: **ein Store ist Zustand im Browser.**
Jeder Wert dort muss mit dem Server abgeglichen werden und kann mit ihm auseinanderlaufen.
Weniger Zustand im Browser heißt weniger Gelegenheit für genau diesen Fehler. Das passt zur
Entscheidung aus [ADR 0004](adr/0004-client-technologie.md), Server-Komponenten als
Voreinstellung zu nehmen.

**Wenn es doch eng wird:** erst prüfen, ob Hochziehen reicht. In den meisten Fällen reicht
es.

---

## 3 Konventionen, die daraus folgen

### Server- und Client-Komponenten

Standard ist die **Server-Komponente**. `"use client"` steht nur dort, wo wirklich
Interaktion nötig ist, Formulareingaben, Aufklappen, Fokussteuerung. Jede
Client-Komponente ist eine bewusste Entscheidung, keine Gewohnheit.

Faustregel: die Suchmaske aus Mockup 1 braucht Interaktion, die Ergebnisliste nicht.

### Was über die Grenze zum Browser geht, und was nicht

Zwei Eigenschaften, die leicht verwechselt werden. Sie haben nichts miteinander zu tun.

**1. Klasseninstanzen können die Grenze nicht überqueren.** React verlangt für Props einer
Client-Komponente serialisierbare Werte. Beim Verschicken bleibt nur übrig, was Daten
sind, die Methoden fallen weg. Deshalb haben `Maschine` und `Reservierung` je eine Methode
`alsAnzeige()`, die ein einfaches Objekt liefert, und die Client-Komponente nimmt
`MaschineAnzeige` statt `Maschine`.

Dasselbe gilt für den **Rückgabewert einer Server Action**: er geht an die
Client-Komponente und muss ebenfalls serialisierbar sein.

> Das bricht erst beim Benutzen, nicht beim Kompilieren. `tsc` sagt dazu nichts. Wer an
> dieser Grenze etwas ändert, muss es **laufen lassen**, nicht nur übersetzen.

**2. Fachlogik landet nicht im Browser-Bündel.** Code, den nur Server-Komponenten
importieren, wird nicht in den Browser ausgeliefert.

**Es gibt dabei keine Mauer.** Next.js baut aus demselben Quellbaum zwei Dinge: ein Bündel
für den Server und Bündel für den Browser. Für die Browser-Bündel startet der Bündler **bei
jeder Datei mit `"use client"`** und folgt ihren Importen. Was er erreicht, landet im
Browser, was nicht, nicht. Es ist eine Folge der Importkette, keine Einstellung.

Deshalb gilt die Aussage **nicht pauschal für `lib/`**: `lib/datum.ts` ist im Browser, weil
das Reservierungsformular es für die Datumsanzeige importiert. Der Rest von `lib/` ist es
nicht, weil keine Client-Datei ihn importiert.

**Wer eine Fachlogik-Datei aus einer Client-Komponente importiert, hebt den Schnitt auf**,
auch wenn nichts sichtbar kaputtgeht. Ein reiner Typ-Import (`import type`) ist unkritisch,
weil Typen beim Übersetzen verschwinden.

#### So prüft man es, und so nicht

> **Nach Bezeichnern zu suchen beweist nichts.** Der Produktionsbau kürzt Funktionsnamen ab,
> `ueberlappt` heißt dort vielleicht `a`. Ein `grep` danach liefert auch dann null Treffer,
> wenn der Code vorhanden ist. Dieser Fehler stand bis zum 14.10.2026 an dieser Stelle.

Gültig ist nur die Suche nach **Zeichenketten**, die überstehen die Minimierung. Nach
`npm run build`:

```bash
grep -rl "Die Maschine ist vom" maschinen-verwaltung/.next/static/chunks
```

Stand 14.10.2026:

| Gesucht | Herkunft | Treffer |
| --- | --- | --- |
| „Bitte beide Datumsfelder" | `lib/zeitraum.ts` | **0** |
| „Die Maschine ist vom" | `lib/reservieren.ts` | **0** |
| „Bitte eine Telefonnummer" | `lib/reservierung.ts` | **0** |
| „Minibagger" | `lib/maschinen.ts` | **0** |
| „Verbindlich reservieren" | `components/Reservierungsformular.tsx` | 1 |
| „Erneut versuchen" | `app/error.tsx` | 1 |

### Wo die Entscheidung fällt, an zwei Beispielen

Die beiden Wege durch die Anwendung, weil der Unterschied sonst abstrakt bleibt.

**Die Suche, ganz ohne eigenes JavaScript:**

1. Das Formular ist ein `<form method="get">`, also ein normales HTML-Formular.
2. Klick auf „Suchen": der **Browser selbst** baut die Adresse
   `?kategorie=...&von=...&bis=...` und navigiert dorthin. Kein Code aus diesem Projekt
   läuft dabei.
3. Der **Server** liest die Parameter, ruft `suche()` auf, rendert die Trefferliste und
   schickt fertiges HTML.

Es reagiert also **kein Klick im Code**, der etwas ein- oder ausblendet. Die Seite kommt neu
vom Server, mit einer anderen Liste darin.

**Das Reservieren, mit JavaScript:**

1. Klick auf „Verbindlich reservieren": jetzt greift Code im Browser ein und schickt die
   Formulardaten an die Server Action.
2. Die **Server Action läuft auf dem Server** und ruft `reservieren()` auf. **Dort fällt die
   Entscheidung.**
3. Das Ergebnis kommt zurück, und **der Browser** zeigt die Meldung an und setzt den Fokus
   auf das betroffene Feld.

> **Die Regel läuft in beiden Fällen auf dem Server.** Unterschiedlich ist nur, wer die
> Antwort anzeigt.

**Warum das der eigentliche Punkt ist.** Alles, was im Browser läuft, kann der Nutzer
ändern: Entwicklerwerkzeuge erlauben, JavaScript anzuhalten, Werte zu überschreiben und
Funktionen auszutauschen. Läge `ueberlappt()` im Browser, könnte jemand sie durch
`return false` ersetzen und jede Maschine doppelt buchen.

Das ist die Antwort auf die Pflichtvorgabe Client-Server: nicht „es gibt zwei Projekte",
sondern **die Entscheidungen fallen dort, wo der Nutzer nicht hinkommt.**

### `"use client"`, was es genau bewirkt

Die Voreinstellung ist die **Server-Komponente**. Sie läuft **einmal, auf dem Server,
während der Anfrage**, darf die Datenbank lesen, erzeugt HTML und ist danach fertig. Sie
kann kein `useState` und kein `onClick` haben, weil sie zu dem Zeitpunkt, an dem der Nutzer
etwas sieht, längst abgelaufen ist.

`"use client"` als erste Zeile bedeutet: diese Komponente läuft **zusätzlich** im Browser.
Ihr Code wird mitgeschickt, sie bekommt Zustand und reagiert auf Eingaben.

> **Es ist kein „statt".** Eine Client-Komponente wird trotzdem erst auf dem Server zu HTML
> gerendert, damit die Seite sofort da ist. Danach wird ihr Code im Browser angeschlossen
> und sie wird bedienbar.

Im Projekt gibt es **neun** Dateien mit `"use client"` (Stand 30.11.2026, #122; nachzählen
mit `grep -rl '"use client"' app components lib` in `maschinen-verwaltung`):

| Datei | Seit | Warum |
| --- | --- | --- |
| `components/Reservierungsformular.tsx` | #1 | Eigene Entscheidung: Fehlermeldung dem Feld zuordnen, Fokus setzen |
| `components/Reservierungsuebersicht.tsx` | #1 | Eigene Entscheidung, Grund wie beim Reservierungsformular (Meine Reservierungen) |
| `components/Maschinenformular.tsx` | #2 | Eigene Entscheidung, Grund wie beim Reservierungsformular (Stammdaten) |
| `components/ProbeWechsel.tsx` | #124 | Eigene Entscheidung: Rückmeldung beim Wechsel der Probe-Anmeldung, Knopf erst bei anderer Wahl aktiv |
| `components/RolleWechsel.tsx` | #122 | Eigene Entscheidung: Rückmeldung in der Zeile „Benutzer und Rollen“, gebaut wie `ProbeWechsel` |
| `components/RechteZeile.tsx` | #122 | Eigene Entscheidung: Rückmeldung je Zeile „Rechte je Rolle“ und Anzeige, was noch nicht gespeichert ist |
| `app/error.tsx`, `app/meine-reservierungen/error.tsx`, `app/verwaltung/error.tsx` | #1, #2 | **Vorgabe des Frameworks.** Eine Fehlergrenze muss eine Client-Komponente sein |

Die ehrliche Formulierung ist deshalb: **sechs aus eigener Entscheidung, alle für Formulare,
deren Rückmeldung vom Server kommt, dazu die drei vom Framework vorgeschriebenen
Fehlerseiten.** Keine davon liest den Speicher oder bekommt ein Fachobjekt: Listen wie die
Rollen kommen als einfacher Text oder als `<option>`-Elemente, die die Server-Komponente
rendert und als `children` hereingibt.

Bis zum 30.11. stand hier „zwei“: die Tabelle war seit #2 nicht nachgezogen (Folgethema aus
#77).

### Formulare

Server-Validierung ist die Wahrheit, Client-Validierung ist Komfort. Beide dürfen
existieren, aber die serverseitige entscheidet, sonst genügt ein direkter API-Aufruf, um
sie zu umgehen.

**Datumsfelder sind Textfelder im Format TT.MM.JJJJ, nicht `type="date"`.** Ein
`type="date"` formatiert der Browser nach seiner eigenen Sprache, `<html lang="de">` ändert
daran nichts: In der Testliste zum Sprint-3-Review (01.12.2026) zeigte ein Edge mit
englischer Oberfläche „12/01/2026“ statt „01.12.2026“. Das Format steht im Label, gelesen
wird auf dem Server mit `isoAusEingabe()` aus `lib/datum.ts`, im Code und in Links bleibt
ISO-8601.

**Rahmen von Feldern, Auswahlen und Knöpfen mit Rahmen: `border-neutral-500`, dunkel
`dark:border-neutral-400`.** Ein Feld auf gleichem Hintergrund erkennt man nur an seinem
Rahmen, der braucht deshalb mindestens 3:1 (WCAG 1.4.11, ADR 0009). Gemessen: 4,74:1 hell,
7,66:1 dunkel. Die helleren Töne halten das nicht: `neutral-400`/`dark:neutral-600` 2,58:1 /
2,53:1, `neutral-300`/`dark:neutral-700` 1,48:1 / 1,91:1. Fehlerrahmen bleiben rot.

### Fehlerfälle sind Ergebnisse, keine Abstürze

Der Reservierungskonflikt aus #1 ist ein **gültiges Ergebnis**: „dieser Zeitraum ist
belegt vom … bis …". Kein `throw`, sondern ein Rückgabewert, den der Typ beschreibt. Die
Oberfläche zeigt ihn am betroffenen Feld.

### Zustand in der URL, nicht im Browser

Suchfilter stehen als Query-Parameter in der Adresse, nicht in `useState`. Daraus folgt
dreierlei: der Server filtert, die Suche ist teilbar und als Lesezeichen speicherbar, und
die Zurück-Taste funktioniert. Zurücksetzen ist damit **eine Navigation, keine Aktion**,
also ein `<Link>` auf die Seite ohne die entsprechenden Parameter.

**Nicht** `<button type="reset">` benutzen. Das setzt die Felder auf ihren `defaultValue`
zurück, und der kommt bei uns aus der URL. Ein Reset würde die aktuellen Suchwerte
wiederherstellen statt sie zu leeren.

### Unkontrollierte Felder brauchen einen Schlüssel

**Gefunden am 08.10.2026 bei der Umsetzung von #1.** Nach dem Zurücksetzen blieben
Kategorie und Standort in den Auswahllisten stehen, obwohl die URL die Parameter nicht
mehr enthielt.

Ursache: `defaultValue` wirkt **nur beim ersten Einhängen**. Bei einer
Client-Navigation über `next/link` rendert der Server neu, React benutzt aber das
vorhandene DOM-Element weiter, und ein eingehängtes unkontrolliertes Feld behält seinen
Wert. Die neue Vorgabe kommt nie an.

Dass die Datumsfelder sich leerten und die Auswahllisten nicht, liegt an den
unterschiedlichen Mechanismen: beim `<input>` setzt React das `value`-Attribut, beim
`<select>` das `selected` an den Optionen.

**Lösung:** dem Formular einen `key` geben, der sich mit der Suche ändert. Ändert sich
der Schlüssel, baut React das Element samt Inhalt neu auf, und die Vorgaben greifen
wieder.

```tsx
const schluessel = [werte.von, werte.bis, werte.kategorie, werte.standort].join("|");
// ...
<form method="get" key={schluessel}>
```

Kontrollierte Felder wären die andere Lösung, bräuchten aber Zustand im Browser und
damit `"use client"`. Das widerspricht der Voreinstellung Server-Komponente und wäre in
Phase 5 wieder umzubauen. Der Schlüssel kostet zwei Zeilen.

### Komponenten

Eine Komponente hat eine Aufgabe. Geteilt wird, wenn ein Teil eigenständig wiederverwendet
wird oder wenn ein Teil Interaktion braucht und der Rest nicht, nicht nach Zeilenzahl.

### Benennung

Deutsch in der Fachsprache (`Reservierung`, `Maschine`, `Zeitraum`), damit Code, ERD,
Klassendiagramm und Akzeptanzkriterien dieselben Wörter benutzen. Technische Begriffe
bleiben englisch. Einmal festlegen und durchhalten, Mischformen wie `MachineReservierung`
fallen im Review auf.

> **Entschieden am 08.10.2026: Fachbegriffe deutsch.** `Maschine`, `Reservierung`,
> `Belegung`, `Zeitraum`, `Standort`, `Kategorie`, `Inventarnummer`. Technische Begriffe
> bleiben englisch: `Component`, `Route Handler`, `Props`, `State`.
>
> Grund: Code, ERD, Klassendiagramm und Akzeptanzkriterien benutzen dann dieselben Wörter.
> Wer im Fachgespräch eine Akzeptanzkriterium vorliest und danach den Code zeigt, soll
> nicht zwischen `machine` und `Maschine` übersetzen müssen.

---

## 4 Die Fragen, auf die du antworten können musst

Vorbereitung fürs Fachgespräch. Wenn eine Antwort nicht in einem Satz kommt, fehlt hier
noch etwas.

| Frage | Wo die Antwort steht |
| --- | --- |
| Warum React und nicht Angular? | [ADR 0004](adr/0004-client-technologie.md): mitgelieferte Serverschicht |
| Wo ist bei React die Objektorientierung? | Abschnitt 1, Domänenschicht auf dem Server, nicht in den Komponenten |
| Wie stellt ihr sicher, dass der Client nicht direkt an die Datenbank geht? | Abschnitt 1, Zugriff nur über Route Handlers |
| Warum diese Styling-Technik? | Abschnitt 2.1 |
| Was ist der Unterschied zwischen Server- und Client-Komponente? | Abschnitt 3, und warum der Standard die Server-Komponente ist |
| Wie wird eine Fehlermeldung barrierefrei mit ihrem Feld verbunden? | Abschnitt 1, `aria-describedby` und `aria-invalid` |
| Was heißt DOM, was heißt ARIA? | `docs/wissen/` *(noch anzulegen)* |
| Warum validiert ihr zweimal? | Abschnitt 3, Server entscheidet, Client ist Komfort |
| Wo prüfst du, ob zwei Reservierungen sich überlappen, und warum dort? | Domänenschicht, Abschnitt 1 |
| Überlappen 24. bis 28.09. und 28.09. bis 02.10.? | **Ja.** Der Rückgabetag bleibt belegt, Abschnitt 4 unten |
| Warum setzt sich ein Formularfeld nicht zurück, obwohl sich die Daten geändert haben? | Abschnitt 3, `defaultValue` wirkt nur beim Einhängen, deshalb der `key` |
| Warum steht der Suchzustand in der URL und nicht in `useState`? | Abschnitt 3, der Server filtert, die Suche ist teilbar |

### Die Fachfrage zum Zeitraum

Wenn eine Maschine am 28. zurückkommt und am 28. wieder rausgeht: Konflikt oder nicht?

> **Entschieden am 08.10.2026: Der Rückgabetag bleibt belegt.**

Ein Zeitraum ist damit ein **geschlossenes Intervall**: `von` und `bis` gehören beide dazu.
Die Reservierung vom 24. bis 28.09. belegt den 28. mit, eine Reservierung vom 28.09. bis
02.10. **überlappt** und wird abgelehnt.

Begründung: am Rückgabetag ist die Maschine noch beim Kunden, sie muss zurückgebracht,
geprüft und gegebenenfalls gereinigt werden, bevor sie wieder rausgeht. Eine
Doppelbelegung am Wechseltag wäre im Betrieb nicht zu halten.

### Was daraus im Code folgt

Zwei Zeiträume `[von1, bis1]` und `[von2, bis2]` überlappen genau dann, wenn

```
von1 <= bis2  und  von2 <= bis1
```

Beide Vergleiche mit `<=`, weil die Intervalle geschlossen sind. Wäre der Rückgabetag wieder
buchbar, stünde an beiden Stellen `<`.

**Die Bedingung prüft nicht, welcher Zeitraum früher liegt.** Sie deckt alle Fälle ab:
Teilüberlappung von links, von rechts, vollständige Umschließung in beide Richtungen und
Gleichheit. Das ist der Grund, warum man sie so und nicht mit einer Fallunterscheidung
schreibt.

Diese Regel gehört in die **Domänenschicht** und wird in der Datenbank zusätzlich
abgesichert (#45), weil eine Prüfung allein in der Anwendung bei gleichzeitigen Anfragen
nicht hält.

---

## 5 Wie mit diesem Dokument gearbeitet wird

Solange ein Punkt in Abschnitt 2 offen ist, gilt er als **nicht entschieden**, Code, der
ihn voraussetzt, wartet oder entscheidet ihn mit und trägt ihn hier nach.

Wird beim Bauen eine Konvention gebrochen, gibt es zwei Möglichkeiten: den Code anpassen
oder das Dokument ändern und die Änderung begründen. Was nicht geht, ist die stille
Abweichung, dann zeigt der Code etwas anderes als die Dokumentation, und genau das fällt
im Fachgespräch auf.
