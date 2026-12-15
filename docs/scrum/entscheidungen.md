# Entscheidungen und Herkunft

Dieses Dokument hält fest, **was vom Product Owner kommt, was das Team geändert hat und
was das Team ergänzt hat.** Zweck: im Review soll nachvollziehbar sein, woher jede
Festlegung stammt, damit nicht nachträglich der Eindruck entsteht, das Team habe
Vorgaben eigenmächtig verändert.

Vorgänger dieses Dokuments war eine Liste offener Fragen an die Lehrkräfte. Die meisten
davon sind inzwischen beantwortet; die Antworten stehen unten.

---

## Woher was kommt

| Quelle | Was daraus stammt |
| --- | --- |
| **Aufgabenstellung** (Projektauftakt 02./03.09.2026) | Ausgangssituation, die Pflichtliste, das Architekturbild, Termine, die fünf Einzelaufgaben |
| **Product Owner** (die Lehrkräfte) | Das Backlog als Vorlage: 15 Items in Story-Form mit Akzeptanzkriterien, Lernfeld- und Fachrichtungszuordnung, Aufwandsschätzung in T-Shirt-Größen |
| **Team** (Gruppe 11) | Neufassung der Items, die Aufteilungen von #7 und #14, alle technischen Entscheidungen, Schätzverfahren, Sprintlänge, Daily-Regelung |

Der **Originaltext jedes Items** der Vorlage steht unverändert als erster Kommentar unter
dem jeweiligen Issue #1 bis #15. Was genau geändert wurde und warum, steht Item für Item in
[`backlog-neufassung.md`](backlog-neufassung.md).

---

## Was verbindlich ist

Aus der Aufgabenstellung, wörtlich:

> - Objektorientierter Ansatz ist Pflicht, im Hinblick auf die Abschlussprüfung.
> - Client-Server-Architektur und Datenbank-API sind Pflicht.
> - Software, die die Datenbank implizit erzeugt, ist nicht zulässig.
> - Infrastructure as Code: Die Umgebung muss sich zerstören und schnell wieder aufbauen lassen.
> - Absicherung nach IT-Grundschutz, UI barrierefrei nach ISO 9241, Doku über UML.

**Nur diese fünf Punkte binden.** Das Architekturbild der Aufgabenstellung (Reverse Proxy,
Authelia, Kong, Supabase-APIs, PostgreSQL, Object Storage, Mailserver) ist
**Orientierung, keine Vorgabe**, der Technologie-Stack ist frei wählbar, solange die
Pflichtliste erfüllt ist.

---

## Entscheidungen

| # | Frage | Entscheidung | Von wem |
| --- | --- | --- | --- |
| 1 | Gehören Abrechnung, Shop und Marketing zum Umfang? | **Ja.** Der Product Owner hat dafür nur keine Stories vorbereitet. Das Team formuliert sie selbst, sie liegen fachlich am Ende. | Product Owner |
| 2 | Ist der Technologie-Stack vorgegeben? | **Nein.** Frei wählbar, solange die Pflichtliste erfüllt ist. Das Architekturbild ist Orientierung. | Product Owner |
| 3 | Sollen die neun technischen Items Tickets statt User Stories sein? | **Ja**, auf `work-type = Task` umgestellt. Änderungen dokumentiert. | Scrum Master |
| 4 | #14 war nicht abschließbar, aufteilen? | **Ja**, in vier abschließbare Items (#14, #17, #18, #19). | Scrum Master |
| 5 | #10 und #12 als eigene Entscheidungs-Tasks? | **Ja.** Beide bleiben sichtbar, die Nutzwertanalysen macht die Systemintegration. Die Datenbankwahl ist eine **echte, offene** Entscheidung. | Team |
| 6 | Priorisiert der Product Owner das Backlog? | **Nein.** Die Lehrkräfte machen Reviews und geben Feedback, mehr nicht. Das Ordnen des Backlogs übernimmt damit das Team. | Product Owner |
| 7 | Sind die „Std." der Vorlage Schul- oder Zeitstunden? | **Schulstunden.** Das Team rechnet und misst in **Zeitstunden** (1 Schulstunde = 45 min). | Product Owner + Team |
| 8 | Story Points oder Stunden schätzen? | **Stunden.** Ohne Erfahrungswerte sind Story Points kaum nutzbar; Stunden lassen sich direkt gegen die Kapazität rechnen. Der Scrum Guide schreibt kein Schätzverfahren vor, die Wahl liegt bei den Developers. | Team |
| 9 | Sprintlänge? | **Zwei Wochen**, sechs Sprints, sechs Noten je Person. | Team |
| 10 | Daily Scrum bei nur zwei Schultagen pro Woche? | Präsenz-Daily am Donnerstag und Freitag, je 15 Minuten. An den übrigen Tagen ein kurzer schriftlicher Stand im Teams-Chat von jedem, der etwas gemacht hat. | Team |

### Zur Priorisierung, Punkt 6

Nach Scrum verantwortet der Product Owner das Ordnen des Product Backlog. Er **darf das
delegieren**, bleibt aber verantwortlich. Genau das liegt hier vor: der Product Owner
nimmt die Aufgabe nicht wahr, das Team übernimmt sie.

Das ist zulässig, es soll aber **als Delegation festgehalten** sein und nicht so
aussehen, als hätte sich das Team die Reihenfolge angeeignet. Deshalb steht es hier.

---

## ERD-Entscheidungen (#73)

Acht Fragen zum ERD aus #45, am 09.10. in #73 gestellt, zu jeder ein Vorschlag.

**Stand: von allen abgenommen (18.11.).** Laurin, im Team für Datenbanken zuständig, hat am
10.10. allen acht Vorschlägen zugestimmt, die übrigen drei bis zum 18.11. Bis dahin wurde
das Datenmodell vorläufig mit diesen Festlegungen weitergebaut.

| # | Frage | Entscheidung | Stand |
| --- | --- | --- | --- |
| 1 | Bauteil, Verbrauchsmaterial und Bestellung stehen in der Aufgabenstellung, fehlen im ERD | Als Entitäten aufnehmen, mit Schlüssel und Beziehungen. Attribute später | umgesetzt: im ERD seit 09.11., Attribute seit 10.11. |
| 2 | Reservierung und Ausleihe sind zwei Entitäten mit fast gleichen Feldern | Eine Entität mit Status, weil die Überlappungsprüfung beide gleich behandeln muss | umgesetzt 10.11.: Entität Ausleihe mit Status, Reservierung ist der Status `reserviert` |
| 3 | Wie wird der Zeitraum gespeichert? | `von` und `bis` als `date`, dazu eine Zusicherung in der Datenbank gegen Doppelbuchung | umgesetzt 10.11.: Ausschlussbedingung `ausleihe_keine_doppelbuchung` |
| 4 | Der Steuersatz steht an der Rechnung | An die Rechnungsposition, sonst scheitert jede Rechnung mit gemischten Sätzen | umgesetzt 10.11. |
| 5 | Preise aus den Stammdaten holen oder kopieren? | Einzelpreis und Steuersatz auf den Beleg kopieren. Eine Rechnung von 2026 muss 2029 denselben Betrag ergeben (GoBD) | umgesetzt 10.11., dazu die Bezeichnung |
| 6 | Rechnungsnummern und Storno | Fortlaufend ohne Lücke, Korrektur nur per Storno, gebuchte Belege nie ändern (UStG) | umgesetzt 10.11.: Zählertabelle `nummernkreis`, Storno-Rechnung, Trigger gegen Ändern und Löschen |
| 7 | Wohin mit den Messwerten für #3? | Eigene Tabelle, nicht in die Maschinen-Stammdaten | umgesetzt 10.11.: Entität Messwert |
| 8 | Benennung | Deutsch, kleingeschrieben, Einzahl. Gilt für Tabellen und Spalten; im ERD bleiben die Entitätsnamen großgeschrieben | umgesetzt 10.11. |

„Umgesetzt" heißt: steht im ERD, in
[`relational.md`](../datenmodell/relational.md) und in
[`schema.sql`](../datenmodell/schema.sql), und `schema-pruefen.sql` zeigt, dass die
Datenbank die Regel durchsetzt. Die Abnahme durch das Team bleibt davon unberührt. Die
Begründungen zu jeder Frage stehen in #73.

### Lesarten zum ERD, Antworten vom 09.11. (#45)

Beim Einbau von Entscheidung 1 blieben Fragen offen, wie die Aufgabenstellung zu lesen
ist. Finn hat sie am 09.11.2026 beantwortet. Die Nummern sind die der Fragenliste vom
09.11. Sie galten vorläufig wie die acht Entscheidungen oben und sind mit dem ERD am 18.11.
abgenommen.

| # | Frage | Entscheidung | Von wem |
| --- | --- | --- | --- |
| 7 | Ist ein Bauteil ein Exemplar an einer Maschine oder ein Teiletyp je Maschinentyp? | **Exemplar je Maschine** (Maschine hat Bauteil, 1 : N), weil #3 den Verschleiß je Exemplar braucht. Hersteller, Teilenummer und Bezeichnung wiederholen sich je Exemplar, deshalb im relationalen Modell eine eigene Relation `bauteiltyp` (3. NF) | Finn |
| 8 | Hält eine Wartung fest, welche Bauteile sie bearbeitet hat? | **Ja.** Neue Beziehung Wartung bearbeitet Bauteil (M : N) mit der Maßnahme „geprüft“ oder „getauscht“ | Finn |
| 9 | Passt Verbrauchsmaterial zu einem Maschinentyp oder zu einer einzelnen Maschine? | **Zum Maschinentyp** (passt zu, M : N) | Finn |
| 10 | Wird eine Bestellung über Rechnungspositionen abgerechnet oder bekommt sie eine eigene Rechnung? | **Über Rechnungspositionen.** Eine Position gehört zu genau einem von Ausleihe oder Bestellung: zwei Fremdschlüssel und eine Bedingung „genau einer gesetzt“. Ein Nummernkreis für alle Rechnungen, ohne Lücken (GoBD) | Finn |
| 11 | Dürfen Kunden nur Material für gebuchte Maschinen bestellen? | **Nein, frei**, auch für Maschinen, die nicht vom Verleih sind. Vorschläge kommen über „passt zu“. Der Kunden-Shop dafür ist #94 (Backlog), nicht Teil von #45 | Finn |
| 12 | Die drawio-Datei an die ältere SVG-Fassung (Commit `2ffc6ec`) angleichen? | **Ja**: Attribute aller Entitäten, Beziehungsnamen, lose hängende Attribute, unbenannte Rauten. Umgesetzt am 10.11. | Finn |

### Empfänger auf der Rechnung, Antwort vom 11.11. (#45)

Beim Ableiten des Schemas blieb offen, ob die Rechnung Name und Anschrift des Empfängers
selbst speichert oder zur Laufzeit aus `kunde` liest. Finn hat am 11.11.2026 nach einer
Recherche entschieden. Galt vorläufig wie die Antworten vom 09.11. und ist mit dem ERD am
18.11. abgenommen.

| # | Frage | Entscheidung | Von wem |
| --- | --- | --- | --- |
| 19 | Name und Anschrift beim Ausstellen auf die Rechnung kopieren? | **Ja, kopieren.** Die Rechnung bekommt `empfaenger_name`, `empfaenger_strasse`, `empfaenger_plz` und `empfaenger_ort`, alle `NOT NULL`. Der Trigger, der die Rechnungsnummer vergibt, füllt sie aus `kunde`. Ein Umzug ändert keine gebuchte Rechnung, ohne Anschrift gibt es keine Rechnung. Umgesetzt am 11.11. | Finn |

**Begründung:**

- Das Gesetz verlangt Name und Anschrift auf der Rechnung und ein unverändertes Doppel über
  die ganze Aufbewahrungsfrist (§ 14 Abs. 3 und Abs. 4 Nr. 1, § 14b UStG; § 146 Abs. 4 AO).
- GoBD Rz. 59, Beispiel 4 nennt genau den anderen Weg nicht ordnungsgemäß: die Rechnung
  aus den aktuellen Stammdaten neu erzeugen, nachdem sich der Kunde geändert hat.
- GoBD Rz. 76 und 111 ließen statt der Kopie eine Adresshistorie zu. Das wäre eine
  Tabelle mehr, und jede Abfrage bräuchte das Rechnungsdatum.
- Gleiches Muster wie Preis und Steuersatz an der Position (ERD-Entscheidung 5), und so
  machen es auch Business Central und ERPNext.
- Zusätzlich die ausgestellte Rechnung als Datei (PDF oder E-Rechnung) unveränderbar
  archivieren (GoBD Rz. 133): gehört zur Abrechnung, nicht zu #45.

**Quellen** (am 10.11.2026 gelesen):

- [§ 14 UStG](https://www.gesetze-im-internet.de/ustg_1980/__14.html) ·
  [§ 14b UStG](https://www.gesetze-im-internet.de/ustg_1980/__14b.html) ·
  [§ 146 AO](https://www.gesetze-im-internet.de/ao_1977/__146.html), gesetze-im-internet.de
- [GoBD, konsolidierte Fassung vom 14.07.2025](https://ao.bundesfinanzministerium.de/ao/2026/Anhaenge/BMF-Schreiben-und-gleichlautende-Laendererlasse/Anhang-33/inhalt.html),
  AO-Handbuch 2026 des BMF, Anhang 33 (Rz. 59, 76, 111, 133)
- [Business Central, Tabelle Sales Invoice Header](https://learn.microsoft.com/en-us/dynamics365/business-central/application/base-application/table/microsoft.sales.history.sales-invoice-header),
  Microsoft Learn
- [ERPNext, Address](https://docs.frappe.io/erpnext/address), docs.frappe.io

Umgesetzt in [`relational.md`](../datenmodell/relational.md) (3.4 und 4.5),
[`schema.sql`](../datenmodell/schema.sql) und `schema-pruefen.sql` (zwei Fälle: Umzug,
Kunde ohne Anschrift).

### Baujahr und Wartungsintervall, Antwort vom 12.11. (#2)

#2 (Maschinenstammdaten) verlangt Baujahr und Wartungsintervall, das Schema aus #45 hatte
beides nicht. Galt vorläufig wie die Antworten oben und ist mit dem ERD am 18.11. abgenommen.

| # | Frage | Entscheidung | Von wem |
| --- | --- | --- | --- |
| 36 | Schema ergänzen oder die Felder aus dem Formular von #2 nehmen? | **Schema ergänzen.** `maschine.baujahr` Pflicht, ab 1900, nicht nach dem laufenden Jahr; `maschine.wartungsintervall` freiwillig, ganze Betriebsstunden größer als 0. Dieselben Regeln wie im Formular. Die Seriennummer bleibt Pflicht. Umgesetzt am 12.11. in ERD, [`relational.md`](../datenmodell/relational.md) (4.6), [`schema.sql`](../datenmodell/schema.sql) und `schema-pruefen.sql` | Finn |

### Rollen und Rechte im Datenmodell, Fassung vom 16.11. (#99)

Grundlage ist die Rollenmatrix vom 16.11. in [`rollen-und-rechte.md`](../rollen-und-rechte.md),
dort mit allen Fragen F1 bis F17. Für das Datenmodell zählen diese:

| # | Frage | Entscheidung | Von wem |
| --- | --- | --- | --- |
| F7 | Eine Rolle je Person oder mehrere? | **Eine.** `benutzer.rolle` statt einer Relation `benutzer_rolle` | Finn |
| F8 | Stornofrist: wie viele Tage, ein Wert für alle Maschinen? | **Ein Wert, 3 Tage**, einstellbar: `einstellung.stornofrist_tage` | Finn |
| F12 | Protokoll für Maschine, Ausleihe und Kunde? | **Dazu Rechnung und Bestellung** | Finn |
| F13 | Benutzer: eigene Tabelle oder Supabase Auth? | **Später, mit #43.** Bis dahin eine eigene Relation mit UUID, die später auf `auth.users` zeigen kann | Finn |
| F14 | Wer legt das Kundenkonto an? | **Der Kunde selbst.** `benutzer.kundennummer` darf leer sein, bis er seinen Kundendatensatz angelegt hat | Finn |

Beim Umsetzen festgelegt, nicht vom Team entschieden (Begründungen in
[`relational.md`](../datenmodell/relational.md), 4.7 bis 4.10):

- Der Storno-Tag zählt in deutscher Zeit: bei 3 Tagen und Mietbeginn am 20.11. bis
  einschließlich 17.11. ohne Grund.
- Wer ändert, liest die Datenbank an einer Stelle (`aktueller_benutzer()`): bis #43 aus einer
  Sitzungsvariable, danach aus `auth.uid()`.
- Das Protokoll schreibt eine Zeile je geändertem Feld, beim Löschen den alten Datensatz.
  Es zeigt ohne Fremdschlüssel auf sein Objekt, damit es das Löschen überlebt.
- E-Mail-Adressen der Benutzer sind ohne Groß- und Kleinschreibung eindeutig.

Umgesetzt am 16.11. in ERD, `relational.md`, [`schema.sql`](../datenmodell/schema.sql) und
`schema-pruefen.sql`. Offen blieben F15 (Datenbank-Rechte) und F16 (abgelehnte Zugriffe),
beide mit #8. Seit dem 30.11. stehen sie im Schema (#121, nächster Abschnitt).

### Datenbank-Rechte und abgelehnte Zugriffe, 30.11. (#121, Teil Schema)

Grundlage: Antwort 61 vom 16.11. (Inhalt „nur Trigger schreiben ins Protokoll, `TRUNCATE`
sperren“, Zeitpunkt später), Umfang und Kriterien in #121 vom 17.11., der Befund zu
`TRUNCATE` aus #8 Teil 1 und #8 Kriterium 4 („auch bei direktem Aufruf der
Datenbank-API“). Vorgezogen in die Verlängerung von Sprint 3, nach Finns Wort vom 30.11.:
„Der sprint wurde ja eine woche verlängert, setzte die aufgaben um die dafür geplant
wurden“.

Beim Umsetzen festgelegt, nicht vom Team entschieden (Begründungen in
[`relational.md`](../datenmodell/relational.md), 3.4 und 4.10 bis 4.12):

- `zugriff_abgelehnt` folgt dem Muster von `protokoll`: Zeitpunkt, Benutzer (leer ohne
  Anmeldung), Rolle, Ziel, Grund. Nur anhängen, kein Ändern, Löschen oder Leeren.
- Zeitpunkt, Benutzer und Rolle setzt die Datenbank, die Anwendung schickt nur Ziel und
  Grund. Den Benutzer liest sie wie beim Protokoll aus `aktueller_benutzer()`.
- Die Rolle ist eine Kopie beim Eintragen, ohne Fremdschlüssel: Nach einem Rollenwechsel
  bleibt die Rolle stehen, mit der abgelehnt wurde.
- Der Grund ist einer der drei Texte aus `lib/rechte.ts`. Mockup 13 zeigt noch „fremde
  Reservierung“ und „fremde Rechnung“, der Code fasst beides als „fremder Datensatz“.
  „keine Anmeldung“ steht genau dann da, wenn kein Benutzer angemeldet ist.
- Nur Trigger schreiben ins Protokoll, auf zwei Wegen: Den Rollen der Datenbank-API fehlt
  das Recht, `protokollieren()` schreibt mit den Rechten von `postgres`. Für `postgres`
  selbst lehnt ein Trigger jedes `INSERT` ab, das nicht aus einem Trigger kommt. Abschalten
  kann `postgres` die Trigger trotzdem. Deshalb sollte die Anwendung mit #120 nicht als
  `postgres` verbinden.
- `service_role` behält Lesen und Schreiben wie bisher in Supabase, verliert aber `TRUNCATE`
  auf allen Tabellen. `protokoll` darf sie nur lesen, `zugriff_abgelehnt` nur lesen und
  anhängen, `nummernkreis` und `einstellung` nur lesen und ändern. Ausführen darf sie nur
  `aktueller_benutzer()` und `naechste_nummer()`, keine Trigger-Funktion.
- Jede Funktion läuft mit festem `search_path`, damit niemand über eine eigene
  Temp-Tabelle eine Tabelle unterschiebt.
- Row Level Security ist an jeder Tabelle an, ohne Policy. Auch später in `public` angelegte
  Tabellen bekommen für `anon` und `authenticated` keine Rechte, für `service_role` nur
  Lesen und Schreiben. Neue Funktionen darf zuerst nur `postgres` ausführen.
- `schema-pruefen.ps1` bildet vor `schema.sql` die Standardrechte eines Supabase-Projekts
  nach (`supabase-nachbilden.sql`). Sonst wären die Fälle zu `anon` und `authenticated` auch
  ohne die neuen Regeln grün.

Die Punkte zu den Funktionen kamen aus einer Sicherheitsprüfung vor dem Merge: Ohne sie
hätte `service_role` Protokolleinträge erfinden und Positionen an gebuchte Rechnungen hängen
können.

Umgesetzt am 30.11. in ERD, `relational.md`, `schema.sql` und `schema-pruefen.sql` (148
Fälle, vorher 97). #121 bleibt offen: Kriterium 4 („auch nach einem Neustart“) und 5 (Seite
aus der Tabelle) brauchen den Speicher auf PostgreSQL (#120).

---

## Rechteprüfung bis zur Anmeldung, Antworten vom 16.11. (#8 Teil 1)

#8 verlangt, dass die Rechte serverseitig geprüft werden. Die Anmeldung selbst (#43) gibt es
noch nicht. Teil 1 baut die Prüfung gegen die Matrix aus #99 trotzdem jetzt.

| # | Frage | Entscheidung | Von wem |
| --- | --- | --- | --- |
| 60 | Woher kommt der Benutzer, solange es keine Anmeldung gibt? | **Probe-Anmeldung in der Kopfleiste:** „ohne Anmeldung“ oder einer von fünf Beispielbenutzern, je Rolle einer. Jede Seite und jede Server Action prüft. Das Feld „Ihr Kürzel“ im Stammdatenformular (Antwort 37) entfällt, im Protokoll steht der gewählte Benutzer | Finn |
| 61 | Den Protokoll-Schutz aus F15 (nur Trigger schreiben ins Protokoll, `TRUNCATE` sperren) schon in Teil 1? | **Nein, später mit F15.** „Wir müssen irgendwo nen Schnitt machen.“ Teil 1 ändert das Schema nicht | Finn |
| 62 | Mengenänderungen an `bestellposition` protokollieren? | **Nein.** F12 nennt Rechnung und Bestellung, keine Positionen | Finn |

Beim Umsetzen festgelegt, nicht vom Team entschieden (Begründungen in
`maschinen-verwaltung/lib/rechte.ts`):

- Die Prüfung fragt nur, ob es für Rolle und Recht eine Zeile in `rolle_recht` gibt. Kein
  Rollenname steht im Code.
- „Ohne Anmeldung“ ist keine Rolle. Was der Besucher darf, steht als Liste im Code: nur
  suchen (F5). Reservieren und Meine Reservierungen gehen nur angemeldet (F6), bis #43 über
  die Probe-Anmeldung. Korrigiert mit #125, vorher stand hier „bis #43 auch ohne
  Anmeldung“.
- Im Änderungsprotokoll steht die E-Mail-Adresse des Benutzers.
- Abgelehnte Zugriffe liegen wie das Protokoll im Arbeitsspeicher, bis F16 entschieden ist.
  Owner und Admin sehen sie unter „Abgelehnte Zugriffe“ (Mockup 13).
- Keine Aktion und kein Recht „Storno zurücknehmen“: ob es das braucht, wird erst geklärt
  (Antwort 58).

Die Probe-Anmeldung ist eine Selbstauskunft wie vorher das Kürzel: Jeder kann jede Rolle
wählen, ein Passwort gibt es nicht. Geprüft wird trotzdem auf dem Server, was die gewählte
Rolle darf. Mit #43 ersetzt die echte Sitzung den Cookie der Probe-Anmeldung, an der Prüfung
ändert sich nichts.

**Nachtrag 17.11. (#125): Meine Reservierungen mit Anmeldung.** Der Kunde weist sich weiter
mit E-Mail-Adresse und Vorgangsnummer aus (Entscheidung vom 12.11., `lib/uebersicht.ts`),
nur die Anmeldung kommt davor (Weg A in #125). Name und E-Mail-Adresse kommen beim
Reservieren weiter aus dem Formular. Die eigenen Reservierungen aus dem Konto (Weg B) kommen
mit #43. Grundlage ist Finns Vorgabe vom 17.11. für die Fehler aus dem Klicktest: nichts
Neues, aber was nicht funktioniert, soll funktionieren.

---

## Rollen zuweisen und Rechte je Rolle ändern, 30.11. (#122, #8 Teil 2)

Gebaut auf Finns Auftrag vom 30.11.: Sprint 3 ist um eine Woche verlängert, #122 war schon
geklärt und nur nach Sprint 4 verschoben. Damit ist #8 Kriterium 6 erfüllt („Die
Rollenzuweisung ist zur Laufzeit änderbar, ohne Code anzupassen“).

Grundlage, schon entschieden:

- **Matrix Fassung 1 vom 16.11.** ([`rollen-und-rechte.md`](../rollen-und-rechte.md),
  „Benutzer und Einstellungen“): Rolle zuweisen dürfen Owner und Admin, Rechte einer Rolle
  ändern nur der Admin (F2). Eine Rolle je Person (F7). Der Owner darf laut Matrix **jede**
  Rolle zuweisen, auch Admin; so ist es gebaut.
- **Mockups 11 und 12** (`docs/ki/mockups-sprint-1.html`). Sie zeigen drei Rollen, gebaut ist
  für die fünf der Matrix.
- **Die Regeln aus #122:** Es bleibt immer mindestens ein aktiver Admin, und der Admin kann
  sich das Recht „Rechte einer Rolle ändern“ nicht selbst entziehen.
- **Kein Eintrag im Änderungsprotokoll** für Rollen und Rechte: F12 nennt Maschine,
  Ausleihe, Kunde, Rechnung und Bestellung, wie Antwort 62. Das war in #122 als „beim Planen
  klären“ offen.
- Arbeitsspeicher bis #120 (ADR 0011), Probe-Anmeldung bis #43 (Antwort 60).

Beim Umsetzen festgelegt, nicht vom Team entschieden (Begründungen in
`maschinen-verwaltung/lib/rechteverwaltung.ts`, `lib/rechte.ts` und den beiden Seiten):

1. **„Admin“ heißt in beiden Regeln:** ein aktiver Benutzer, dessen Rolle „Rechte einer Rolle
   ändern“ mit `alle` hat. So steht kein Rollenname im Code. Gibt der Admin das Recht einer
   weiteren Rolle, zählt sie mit.
2. **„Nicht selbst entziehen“ gilt auf beiden Wegen:** an der eigenen Rolle auf „Rechte je
   Rolle“ und, indem man sich selbst eine Rolle ohne das Recht gibt. Das gilt auch, wenn es
   einen zweiten Admin gibt; dann muss der andere es tun.
3. **Die eigene Rolle** darf ändern, wer Rollen zuweisen darf, soweit die Regeln halten. Der
   Owner kann sich damit laut Matrix selbst Admin geben. Nachfrage fürs Review: Soll das so
   bleiben?
4. **„eigene“ reicht in der Verwaltung nicht** (`SYSTEMDATEN` in `lib/rechte.ts`): Maschinen,
   Benutzer, Rollen, Rechte und Protokolle gehören keinem Kunden. Nötig, weil der Admin jetzt
   jede Zelle auf „eigene“ setzen kann; ohne das hätte ein Kunde mit „eigene“ bei „Rolle
   zuweisen“ allen Benutzern Rollen geben können. Die Verwaltungsseiten aus Teil 1 fragen
   deshalb auch mit diesem Bezug. An der Matrix vom 16.11. ändert das nichts, dort steht
   „eigene“ nur beim Kunden und nur bei seinen eigenen Vorgängen.
5. **Gespeichert wird je Zeile** mit einem eigenen Knopf, nicht schon beim Ändern der Auswahl
   (WCAG 3.2.2, ISO 9241-110 Steuerbarkeit). Eine Zeile wird ganz oder gar nicht gespeichert;
   nach einer Ablehnung bleiben die Eingaben stehen (ADR 0009, C). Die Zeile zeigt, was noch
   nicht gespeichert ist. Gespeichert wird nur, was gegenüber dem Stand beim Laden der Seite
   geändert wurde, damit eine veraltete Seite keine Änderung eines anderen Admins
   zurücksetzt.
6. **Auf der Seite heißt „kein Recht“ „nein“**, wie in der Matrix. In `rolle_recht` ist das
   keine Zeile.
7. **Mockup 11 ohne „Letzte Anmeldung“ und „Benutzer einladen“:** beides kommt mit der
   Anmeldung (#43, F14). Auf dem Handy steht die E-Mail-Adresse unter dem Namen, damit die
   Rolle ohne seitliches Scrollen zu sehen ist.
8. **Links in der Verwaltung nur mit Recht:** jeder Link nur, wenn die Rolle die Seite dahinter
   öffnen darf, auch „Maschinen“.

---

## Branch-Schutz auf `staging`, Antwort vom 11.11. (#97)

Seit #97 prüft GitHub Actions jeden Pull Request nach `staging` (Check „tsc, eslint, next
build“). Offen war, ob der grüne Check Pflicht wird oder nur ein Hinweis bleibt.

| # | Frage | Entscheidung | Von wem |
| --- | --- | --- | --- |
| 20 | Soll `staging` den grünen Check vor dem Merge verlangen? | **Ja, Pflicht, mit Bypass.** Das Ruleset „staging: PR-Prüfung Pflicht“ verlangt den Check „tsc, eslint, next build“ vor jedem Merge nach `staging`. Die Rolle Repository-Admin steht auf der Bypass-Liste: Bleibt ein Test aus einem Edge-Case-Grund rot, blockiert sich das Team nicht selbst. Wer den Bypass nutzt, schreibt Grund und Link zum roten Lauf in den PR. Eingerichtet am 12.11., Stand und Alltag in [`CONTRIBUTING.md`](../../CONTRIBUTING.md) („Was davon technisch erzwungen ist“). Seit dem 25.11. steht auch die Rolle Write auf der Bypass-Liste: „Die anderen sind keine admins, sollen das aber können da wir keine Zeit für reviews haben“ (Finn, 30.11.) | Finn |

Bei der Einrichtung bewusst nicht gesetzt, das Team kann nachschärfen: dass ein PR auf dem
neuesten Stand von `staging` sein muss, und eine Freigabe-Pflicht auf `staging`. Beides
würde fünf Leute mehr bremsen, als es hilft; die Prüfung nach dem Merge auf `staging` zeigt,
ob die Kombination passt.

---

## Zurückgezogene Befunde

Bei der Prüfung des Backlogs wurden vier Widersprüche zur Aufgabenstellung gemeldet. Zwei
davon beruhten auf der falschen Annahme, das Architekturbild sei verbindlich. Sie sind
**zurückgenommen**:

| Befund | Warum zurückgezogen |
| --- | --- |
| #8 fordere eine eigene Passwortspeicherung, obwohl Authelia vorgegeben sei | Das Architekturbild bindet nicht. Selbst gebaute Anmeldung ist zulässig; das Kriterium steht wieder in #8. Ob eine fertige Identitätsverwaltung genutzt wird, ist eine Architekturentscheidung für einen ADR. |
| #10 fordere eine freie Datenbankwahl, obwohl die Supabase-APIs PostgreSQL festlegten | Dito. Die Wahl ist offen. Die Pflichtliste liefert stattdessen die **Ausschlusskriterien** der Nutzwertanalyse. |

Es bleiben zwei Befunde: **#14** war nicht abschließbar (bestätigt und aufgeteilt) und
**#2** fordert einen Import der Maschinendaten, obwohl die Aufgabenstellung sagt, diese
würden neu erfasst (noch offen).

---

## Kapazität

Unterricht ist nur **Donnerstag und Freitag**. Ein zweiwöchiger Sprint hat damit **vier
Schultage**, und der erste geht für Review, Retrospektive und Planning weg.

| Tag | Anwesenheit | Schulstunden | netto |
| --- | --- | --- | --- |
| Donnerstag, reiner Projekttag | 7:55 bis 14:40 | 8 | 6,0 h |
| Freitag, Projekt + Wirtschaft | 7:55 bis 12:55 | 6 | 4,5 h |

Der Donnerstag geht vollständig ins Projekt. Vom Freitag geht Wirtschaft ab, wie viele
Stunden dort auf das Projekt fallen, ist die letzte offene Größe:

| Freitag, Projektanteil | je Person und Sprint | Team ×5 | über 6 Sprints |
| --- | --- | --- | --- |
| 2 Schulstunden | 12,0 h | 60 h | 360 h |
| 3 Schulstunden | 13,5 h | 68 h | 405 h |
| 4 Schulstunden | 15,0 h | 75 h | 450 h |
| 6 Schulstunden | 18,0 h | 90 h | 540 h |

Jeweils abzüglich rund 3 Stunden je Sprint für Review, Retrospektive und Planning. Bei
Homeschooling bleibt die Tageszeit gleich, die Kapazität ändert sich also nicht.

### Was das für die Items heißt

„Std." der Vorlage sind Schulstunden, also **M = 6,0 · L = 12,0 · XL = über 12,0
Zeitstunden**. Die Schätzungen der Vorlage summieren sich auf **200 Schulstunden ≈ 150
Zeitstunden**, gegen 360 bis 540 Zeitstunden Teamkapazität.

Das vorhandene Backlog belegt damit nur **etwa ein Drittel der Kapazität**. Für
Abrechnung, Shop und Marketing (Entscheidung 1) ist also Platz, sie müssen nur
geschrieben und eingeplant werden.

Ein **L-Item (12,0 h)** füllt bei knapper Freitagslage den ganzen Sprint einer Person, bei
guter Lage zwei Drittel. Ein **XL-Item** passt nicht in einen Sprint und muss geteilt oder
zu zweit bearbeitet werden. Betroffen sind **#3** und **#9**.

---

## Verteilung zwischen den Fachrichtungen

| | Items | Aufwand | Personen | je Person |
| --- | --- | --- | --- | --- |
| Anwendungsentwicklung | #1 #2 #6 #7 #8 #9 #20 | ~88 Schulstd. ≈ 66 h | 1 | ≈ 66 h |
| Systemintegration | #4 #5 #10 bis #15, #17 bis #19 | ~96 Schulstd. ≈ 72 h | 4 | ≈ 18 h |
| Daten- und Prozessanalyse | #3 | > 16 Schulstd. | 0 | keine |

Die Anwendungsentwicklung ist einfach besetzt und trägt knapp das Vierfache pro Kopf.
**Ein Teil davon wird an die Systemintegration abgegeben**; wer was übernimmt, entscheidet
das Team im Sprint Planning. Andere Gruppen haben gar keine Anwendungsentwicklung, 
Abgeben ist hier der Normalfall, nicht die Ausnahme.

**Offen:** Zählt eine Story mit einem Lernfeld der Anwendungsentwicklung (LF10a, LF11a,
LF12a) für die Leistungsbewertung der Person, die sie tatsächlich umsetzt? Falls nicht,
muss anders aufgeteilt werden. Das betrifft die Noten und sollte vor einer festen Zusage
über Sprint 1 hinaus geklärt sein.

---

## Sprints

| Sprint | Zeitraum | Schultage 2026 | Review + Retro |
| --- | --- | --- | --- |
| 1 | Do 17.09.2026 bis Mi 30.09.2026 | 17.09. · 18.09. · 24.09. · 25.09. | Do 01.10.2026, fand nicht statt ([Abschluss](sprint-1-abschluss.md)) |
| 2 | Do 01.10.2026 bis Mi 14.10.2026 | 01.10. · 02.10. · 08.10. · 09.10. | Do 15.10.2026 |
| 3 | Do 15.10.2026 bis Do 03.12.2026, geplant bis Mi 28.10.2026 | 15.10. · 16.10. · 05.11. · 06.11. · 12.11. · 13.11. · 19.11. · 20.11. · 26.11. · 27.11. | Do 03.12.2026 ([Abschluss](sprint-3-abschluss.md)) |
| 4 | ab Do 03.12.2026 bis zum Review | 03.12. · 04.12. · 10.12. · 11.12. · 17.12. · 18.12. | Do 07.01.2027 |
| 5 | offen | offen | offen |
| 6 | offen | offen | offen |

Stand 15.12.2026, von Finn bestätigt: Die Abgabe am 11.12.2026 gilt nicht mehr. Das nächste
Review ist am **Do 07.01.2027**, das Projektende ist offen. Sprint 5 und 6 bekommen deshalb
noch keine Termine.

Der erste Plan vom September: sechs Sprints zu je zwei Wochen. Sprint 3 sollte bis
Mi 28.10.2026 laufen, Sprint 4 bis Mi 11.11.2026, Sprint 5 bis Mi 25.11.2026 und Sprint 6 bis
Mi 09.12.2026. Die Abgabe war für Fr 11.12.2026, 8. Stunde, vorgesehen. Warum Sprint 3 länger
lief, steht in [`sprint-3-abschluss.md`](sprint-3-abschluss.md).

---

## Was noch offen ist

| Punkt | Wer entscheidet | Wann |
| --- | --- | --- |
| ERD abnehmen: von allen abgenommen (18.11.). Offen ist nur, das in #73 als Kommentar festzuhalten und #73 zu schließen | Finn | vor dem Review |
| Policies „nur eigene“ für den angemeldeten Kunden; Anschluss der Anwendung an `protokoll` und `zugriff_abgelehnt`. Datenbank-Rechte und die Tabelle für abgelehnte Zugriffe (F15, F16) stehen seit #121 im Schema | Team | mit #43 und #120 |
| Definition of Done beschließen | Team | Sprint Planning, vor dem Schätzen |
| Sprint Goal für Sprint 1 | Team | Sprint Planning |
| Reihenfolge des Backlogs | Team (delegiert, siehe Punkt 6) | Sprint Planning |
| Projektanteil am Freitag | Stundenplan, sonst Frau Clemens | vor der Kapazitätsrechnung |
| #2: Import der Maschinendaten doch gewollt? | Team, mit Blick auf die Aufgabenstellung | Refinement |
| #3: maschinelles Lernen oder Regelwerk, und wer macht es? | Team | nicht in den ersten Sprints |
| Abrechnung, Shop, Marketing: Stories formulieren | Team | gegen Ende des Projekts |
| Projektende und Abgabe, dazu die Termine von Sprint 5 und 6 | offen | offen |
| Zählt eine AE-Story für die Note dessen, der sie umsetzt? | Product Owner | vor Sprint 2 |
