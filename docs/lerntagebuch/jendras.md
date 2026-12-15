# Lerntagebuch: Finn Jendras

Rolle: Scrum Master und Anwendungsentwicklung · Gruppe 11 · Maschinenverleih

Format nach der Vorlage der Lehrkräfte: **Datum · Tätigkeit · Problem · Lösung · Lessons
Learned.** Ein Abschnitt pro Schultag, neueste Einträge oben.

Hinweise zum Ausfüllen stehen in [`README.md`](README.md), besonders der Punkt, dass für
die Abgabe zusätzlich eine Word-Fassung im Loop-Arbeitsbereich verlangt ist.

---

## 2026-12-15 · Dienstag

Kein Schultag. Offene Punkte für Sprint 4 entschieden.

**Tätigkeit**

- Entschieden, ob man ein Storno zurücknehmen kann (#123)
- In #121 die schon erfüllten Haken setzen lassen, jeden mit Beleg
- Die Dokumentation zum Abschluss von Sprint 3 (#93) und die sechs offenen Dependabot-PRs
  (#153 bis #158) in Auftrag gegeben
- Das Lerntagebuch ab dem 03.12. nachtragen lassen

**Problem**

- #123 wartete auf mich: Darf eine stornierte Ausleihe wieder aktiv werden? Die Datenbank
  lässt das heute zu, in der Rollenmatrix gibt es so eine Aktion nicht.
- #120, der größte Brocken in Sprint 4, braucht die Datenbank. Die Supabase auf dem Server
  steht noch nicht (#11).
- Das Schema für #121 liegt seit dem 30.11. auf `staging`, im Issue war aber keiner der zehn
  Haken gesetzt.
- Das Lerntagebuch endete am 02.12., der Review-Tag fehlte.

**Lösung**

- #123: Ein Storno ist endgültig, der Kunde reserviert neu. Das passt zu meiner Antwort vom
  16.11.: Eine stornierte Maschine ist wieder frei und kann neu gebucht werden. Schema und
  Doku müssen noch nachgezogen werden.
- #120 wartet, bis die Supabase eingerichtet ist und ich die Schnittstelle bekomme.
- In #121 sind jetzt acht von zehn Haken gesetzt. Beleg ist vor allem der Lauf des
  Prüfskripts vom 30.11. mit 148 von 148 Fällen. Die zwei offenen brauchen #120.
- Ins Lerntagebuch kommt nur, was belegt ist. Was nur ich weiß, ist als Lücke markiert.

**Lessons Learned**

- (Finn ergänzt: was du daraus mitnimmst. Vorschlag: **Eine offene Entscheidung hält auch
  kleine Issues auf.** #123 ist nur Größe S, ohne meine Antwort ging es aber nicht weiter.)

---

## 2026-12-14 · Montag

Kein Schultag. Geprüft, ob bis zum Review am 07.01. alles geplant ist.

**Tätigkeit**

- Die Liste vom 07.12. durchgehen lassen: Was läuft, was wartet, was fehlt noch?
- Für die fehlenden Punkte Aufgaben anlegen lassen

**Problem**

- Von der Liste war seit dem 07.12. noch nichts begonnen.
- Vier Punkte standen zwar auf der Liste, hatten aber noch keinen Auftrag: die Haken in #121,
  das Lerntagebuch, die Präsentation für Sprint 4 und der Merge von `staging` nach `main`.

**Lösung**

- Für jeden der vier Punkte eine eigene Aufgabe angelegt.

**Lessons Learned**

- (Finn ergänzt: was du daraus mitnimmst. Vorschlag: **Auf der Liste heißt noch nicht
  geplant.** Geplant ist ein Punkt erst, wenn er einen Auftrag hat.)

---

## 2026-12-11 · Freitag

**Tätigkeit**

- (Finn ergänzt: was du in der Schule am Projekt gemacht hast. Im Repo ist von diesem Tag
  nichts von dir.)

**Problem**

- (Finn ergänzt: …)

**Lösung**

- (Finn ergänzt: …)

**Lessons Learned**

- (Finn ergänzt: …)

---

## 2026-12-10 · Donnerstag

**Tätigkeit**

- (Finn ergänzt: was du in der Schule am Projekt gemacht hast. Im Repo ist von diesem Tag
  nichts von dir.)

**Problem**

- (Finn ergänzt: …)

**Lösung**

- (Finn ergänzt: …)

**Lessons Learned**

- (Finn ergänzt: …)

---

## 2026-12-07 · Montag

Kein Schultag. Das nächste Review ist am 07.01. Heute geklärt, was bis dahin fertig sein muss.

**Tätigkeit**

- Eine Liste bis zum Review zusammenstellen lassen: zehn Punkte, je Punkt das Kriterium, der
  Stand und wer ihn erledigen kann

**Problem**

- Für Sprint 4 sind sechs Issues vereinbart (#120, #121, #123, dazu #8, #71 und #93 aus
  Sprint 3). Ich wollte wissen, was davon bis zum Review fertig sein muss.
- #8 kann bis dahin nicht ganz fertig werden. Zwei Kriterien brauchen die Anmeldung (#43),
  und die ist noch offen.

**Lösung**

- Die Liste gegen GitHub und `staging` prüfen lassen und nach Wichtigkeit fürs Review
  sortieren lassen. #120 steht oben. Der Rest von #121 und ein Teil von #8 bauen darauf auf.
- Was nur ich entscheiden kann, steht als Frage dabei, zum Beispiel das Storno (#123).

**Lessons Learned**

- (Finn ergänzt: was du daraus mitnimmst. Vorschlag: **Die Reihenfolge ergibt sich aus den
  Abhängigkeiten.** Ohne #120 werden auch #121 und #8 nicht fertig.)

---

## 2026-12-04 · Freitag

**Tätigkeit**

- (Finn ergänzt: was du in der Schule am Projekt gemacht hast. Im Repo ist von diesem Tag
  nichts von dir.)

**Problem**

- (Finn ergänzt: …)

**Lösung**

- (Finn ergänzt: …)

**Lessons Learned**

- (Finn ergänzt: …)

---

## 2026-12-03 · Donnerstag: Sprint-3-Review

**Tätigkeit**

- Review von Sprint 3 bei den Lehrkräften, zugleich Start von Sprint 4. Dabei auch GitHub
  Actions (#97) vorgestellt, das hatte sich die Lehrkraft gewünscht
- Vor dem Termin nachgefragt, um es selbst erklären zu können: wie ein Test in die GitHub
  Action kommt und was sich mit Datenbank und Anmeldung ändert. Dazu SQL-Grundlagen
  aufgefrischt
- Die App lokal auf dem Stand von `staging` neu gestartet
- Retro zu Sprint 3
- Nach dem Review die Planung für Sprint 4 auf GitHub prüfen und nachziehen lassen

**Problem**

- Einen Test schreiben kann ich. Wie er danach in der GitHub Action landet, war mir nicht
  klar. Ich dachte auch, er läuft dort in einem Docker-Container und verbraucht Freiminuten.
- Was sich ändert, wenn Datenbank und Anmeldung richtig da sind, wusste ich nicht genau.
- Auf genaue Fragen zu SQL-Abfragen hätte ich nicht antworten können. Ich konnte es mal.
- Auf GitHub passte Sprint 4 noch nicht: #8, #71 und #93 hingen an Sprint 3, #71 hatte
  niemanden, und als Fälligkeit stand der 03.12. Das ist der Start, nicht das Ende.
- (Finn ergänzt: wie das Review lief, welche Rückfragen kamen und was schwierig war)

**Lösung**

- Die Action führt `npm test` aus, und Vitest findet alle Dateien `*.test.ts` selbst. Einen
  neuen Test muss ich nirgends eintragen.
- GitHub startet für jeden Lauf eine frische virtuelle Maschine, keinen Container. Unser Repo
  ist öffentlich, deshalb gibt es keine Minutengrenze.
- Für die Datenbank (#120) kommt eine neue Datei hinter dieselbe Schnittstelle, dann wechselt
  eine Zeile in `lib/speicher/index.ts` (ADR 0011). Für die Anmeldung (#43) ändert sich
  `benutzerDerAnfrage()` in `app/sitzung.ts`. Danach muss die Probe-Anmeldung raus.
- SQL an unseren eigenen Tabellen wiederholt, zum Beispiel: Welche Maschinen sind in einem
  Zeitraum frei? Die App selbst führt noch kein SQL aus, das kommt mit #120.
- #8, #71 und #93 nach Sprint 4 übertragen, #71 mir zugewiesen. #97 und Sprint 3 sind
  geschlossen. Sprint 4 hat keine Fälligkeit, bis der nächste Termin feststeht.
- Für Sprint 4 bleibt es bei #120, #121, #123 und dem Übertrag, wie in der Präsentation. Die
  Lehrkräfte haben nichts darüber hinaus verlangt.
- (Finn ergänzt: was in der Retro herauskam)

**Lessons Learned**

- (Finn ergänzt: was du aus Review und Retro mitnimmst. Vorschlag: **Einen Test schreibe ich
  nur, den Rest macht die Action.** Was `*.test.ts` heißt, läuft bei jedem PR nach `staging`
  mit.)

---

## 2026-12-02 · Mittwoch

Kein Schultag. Letzter Tag vor dem Review: geprüft, ob Board, Doku und Präsentation stimmen.

**Tätigkeit**

- Board und Meilensteine fürs Review aufräumen lassen: #122 mit allen sieben Kriterien auf
  „Done", Beschreibung von Sprint 3 „verlängert bis zum Review 03.12.", von Sprint 4
  „Ab 03.12., Termine folgen"
- Die ERD-Abnahme in #73 kommentiert und #73 geschlossen, damit ist auch der erste Haken in
  #45 gesetzt
- Lerntagebuch für den 01.12. nachtragen und den 02.12. eintragen lassen, die übrige Doku auf
  Änderungen seit dem 30.11. prüfen lassen
- Wahrscheinliche Rückfragen der Lehrkräfte mit kurzen, belegten Antworten in den Sprechzettel
  schreiben lassen (Präsentation Version 16), um die Präsentation damit durchzugehen

**Problem**

- #122 war seit gestern geschlossen, auf dem Board stand es aber noch auf „Todo", und keiner
  der sieben Haken war gesetzt. „Closes #122" schließt das Issue beim Merge nach `main`, mehr
  nicht.
- Die Fälligkeit von Sprint 3 stand seit gestern auf dem 03.12., die Beschreibung darunter
  nannte noch den ersten Plan bis zum 28.10. Sprint 4 lief laut Beschreibung bis zum 02.12.
  Die Lehrkräfte können Board und Meilensteine sehen.
- Das ERD hatte das ganze Team abgenommen. Die Änderungen daran haben die anderen
  durchgesehen, geantwortet hat in #73 aber nur eine Person.
- Das Lerntagebuch endete am 30.11.
- Im Review stellen die Lehrkräfte vertiefende Fragen zu den Userstories, ähnlich einem
  Fachgespräch. Ich will sicher sein, dass ich sie beantworten kann.

**Lösung**

- Jeden Haken von #122 nur mit Beleg setzen lassen: Testliste (T7, T8), der Klickweg aus
  PR #141 und die Tests der Regeln. Erst danach auf „Done".
- Bei den Meilensteinen nur den Zeitraum von Sprint 3 und 4 geändert. Fälligkeiten und die
  Texte von Sprint 5 und 6 ziehe ich nach, wenn die Lehrkräfte die Termine nennen.
- In #73 festgehalten: Das ERD ist für Sprint 3 final. Die Supabase wird nach `schema.sql`
  gebaut, Erweiterungen kommen nur über ein eigenes Issue mit Abnahme im Team, wie die
  Garantie (#148).
- Lerntagebuch aus PRs, Testliste und den Berichten der KI-Sitzungen nachgetragen, nur mit
  Beleg.
- 55 Rückfragen in acht Gruppen, die schwierigsten zuerst, je eine kurze Zeile zum Vorlesen
  mit Beleg. Was nur ich beantworten kann, weil ich es entschieden habe, ist markiert.

**Lessons Learned**

- **„Closes" schließt ein Issue, gepflegt ist es damit nicht.** Haken und Board ziehe ich
  selbst nach, sonst zeigt das Board im Review einen anderen Stand als der Code. Am 18.11. war
  es bei #85 und #2 genauso: mit dem Merge nach `main` geschlossen, aber ohne einen Haken.
- **Ein Termin steht an mehr als einer Stelle.** Am 09.11. habe ich die Fälligkeiten
  verschoben, die Texte darunter nur zum Teil. Verschiebt sich ein Termin, muss alles mit, was
  ihn nennt.
- **Ein Modell, auf dem andere bauen, braucht einen festen Stand.** Mit „für Sprint 3 final"
  weiß das Team, wonach die Datenbank gebaut wird. Was dazukommt, geht über ein eigenes Issue.

---

## 2026-12-01 · Dienstag

Kein Schultag. Der Review-Termin steht fest: Donnerstag, 03.12. Sprint 3 liegt jetzt auf
`main`.

**Tätigkeit**

- Testliste für Sprint 3 selbst durchgeklickt: acht Aufgaben, zwei davon neu für #122 (Admin
  entzieht einer Rolle ein Recht, Owner weist eine Rolle zu)
- Zwei Fixes aus der Testliste bauen lassen, beide liegen auf `staging`: Datumsfelder
  (PR #146) und Rahmen der Eingabefelder (PR #147, Antwort 93)
- Doku-PR #144 zum Mergen freigegeben: ERD „von allen abgenommen" statt „vorläufig", Bypass
  auf `staging` auch für Schreibrechte
- Sprint 3 von `staging` nach `main` gemergt (PR #145). Damit ist #122 geschlossen
- Offene Fragen fürs Review beantwortet: Termin 03.12. (Antwort 92), „Garantie" aus #45 als
  eigenes Issue #148 ins Backlog und #45 geschlossen (Antwort 83), #122, #124 und #125 in den
  Meilenstein Sprint 3 (Antwort 85)
- KI-Folie ausgewählt (Antwort 74): zwölf Karten in drei Spalten, „KI hat entschieden", „Ich
  habe entschieden" und „So hat die KI unterstützt", dazu eine Merkzeile
- Präsentation auf Version 14: Termin, KI-Folie, Zahlen auf dem Stand von `main`

**Problem**

- In Runde 1 klappten alle acht Aufgaben, nur das Datum stand englisch da (12/01/2026):
  „Anstatt 1.12.26 steht dort dann 12.1.26". Ein Feld vom Typ `date` formatiert der Browser
  nach seiner eigenen Einstellung, `<html lang="de">` ändert daran nichts. Im Prüfbrowser der
  KI war das Datum deutsch, weil er der Sprache von Windows folgt.
- Frage 93 nannte nur Suchfeld und „Suchen" in der Maschinenliste, Rahmen 2,6 zu 1 statt
  3 zu 1. **Gemessen auf 11 Seiten, hell und dunkel, lagen 16 von 22 Ansichten darunter**,
  die Suche auf der Startseite hell sogar bei 1,5 zu 1.
- Der erste Entwurf der KI-Folie war mir zu knapp, der zweite zu lang: „So viel Text kann ich
  in der Präsi nämlich gar nicht vorlesen."
- Die Merkzeile sagt, dass ich entscheide. Eine Karte zeigt, wo das nicht geklappt hat: Bei
  #2 hat die KI Baujahr und Wartungsintervall eingebaut, bevor sie mich gefragt hat (12.11.,
  Frage 36).

**Lösung**

- Die vier Datumsfelder sind jetzt Textfelder mit „TT.MM.JJJJ" im Label. Gelesen wird auch
  „1.12.26", geprüft werden Monatslängen und Schaltjahre. Erst 17 neue Tests rot, danach 191
  von 191 grün. In Runde 2 klappten die zwei betroffenen Aufgaben, die Testliste ist grün.
- Nicht nur das Suchfeld, sondern alle Formulare auf dieselben Rahmenfarben gebracht. Danach
  22 von 22 Ansichten über 3 zu 1, hell mindestens 4,7, dunkel mindestens 7,6. Das verlangt
  ADR 0009 für alle Umrisse.
- Auf der KI-Folie stehen nur die Titel, je ein ganzer Satz dazu steht im Sprechzettel.
  Merkzeile in meinen Worten: „Wie und was gebaut wird, entscheide ich, die KI setzt es um."
- Dass es bei #2 nicht geklappt hat, sage ich im Review selbst: Es war eine Ausnahme und nicht
  gewollt, eigentlich verhindere ich so etwas.
- Zahlen auf dem Stand nachgezählt, der jetzt auf `main` liegt: 191 Tests, 25 Tabellen, 148
  von 148 Prüffällen.

**Lessons Learned**

- **Was der Browser anzeigt, hängt auch von seiner Einstellung ab, nicht nur vom Code.** Der
  Prüfbrowser der KI zeigte das Datum richtig, meiner nicht. Wie am 17.11. hat eigenes
  Durchklicken gefunden, was die Prüfungen nicht sahen.
- **Ein Fund an einer Stelle ist oft ein Muster.** Gemeldet war ein Suchfeld, betroffen waren
  16 von 22 Ansichten. Wie am 12.11. bei #85 und #2: Derselbe Fehler steckte auch woanders.
- **Auf die Folie gehört, was ich frei vortragen kann.** Titel auf die Folie, den Satz dazu
  in den Sprechzettel. Was zu knapp und was zu viel ist, habe ich erst an zwei Entwürfen
  gesehen.
- **Eine Ausnahme sage ich offen.** Bei #2 hat die KI gebaut, bevor ich entschieden hatte. Das
  passt nicht zu meiner Merkzeile, deshalb sage ich es selbst.

---

## 2026-11-30 · Montag

Kein Schultag. Sprint 3 ist verlängert, der Review-Termin steht noch aus. Umgesetzt wurde,
was am 18.11. für die gewonnene Zeit geplant war.

**Tätigkeit**

- #122 „Rollen zuweisen und Rechte je Rolle ändern" bauen lassen (PR #141), damit ist
  Kriterium 6 von #8 abgedeckt
- Den Datenbank-Teil von #121 bauen lassen: nur Trigger schreiben ins Protokoll, `TRUNCATE`
  gesperrt, `anon` und `authenticated` ohne Rechte, Tabelle `zugriff_abgelehnt` (PR #140)
- Präsentation auf Version 12, Zahlen gegen die PR-Stände nachgezählt
- Fix für einen veralteten Hinweis auf der Seite „Abgelehnte Zugriffe" freigegeben (PR #142)
- Lerntagebuch ab dem 15.10. aus Commits, PRs, Issues und den Berichten der KI-Sitzungen
  nachgetragen

**Problem**

- Ein Sicherheits-Review des Schemas durch eine zweite KI, die nur gelesen hat, fand zwei
  echte Lücken. Funktionen ohne festen `search_path` ließen sich mit einer untergeschobenen
  Temp-Tabelle täuschen, und über eine eigene Temp-Tabelle ließ sich das Protokoll fälschen.
- **Die Prüfung der Datenbank-Rechte wäre auch mit dem alten Schema grün gewesen.** Im
  Supabase-Image gelten die Standardrechte nur in der Datenbank `postgres`, nicht in der
  leeren Datenbank, die das Prüfskript anlegt.
- Beim Code-Review von #122 fiel auf: Eine offen gebliebene Seite setzte die Änderung eines
  anderen Admins in derselben Zeile zurück.
- Beim Bauen musste die KI Dinge festlegen, die niemand entschieden hatte. Laut meiner Matrix
  vom 16.11. darf sich der Owner zum Beispiel selbst die Rolle Admin geben.
- Das Lerntagebuch endete am 14.10.

**Lösung**

- Beide Lücken behoben, je mit Prüffall. Auf leerer PostgreSQL 17: **25 Tabellen, 148 von 148
  Fällen grün**, auch in der Datenbank `postgres` mit den echten Supabase-Rechten.
- Die Supabase-Rechte im Prüfskript nachgebildet. Gegenprobe gegen das alte Schema: 20 von 22
  Regelfällen rot, darunter alle neun `TRUNCATE`-Fälle.
- Die Seite schickt den Stand beim Laden mit, gespeichert wird nur die eigene Änderung. Tests
  auf `staging` nach dem Merge: 174 statt 90.
- Was die KI selbst festgelegt hat, steht in `docs/scrum/entscheidungen.md` als „nicht vom
  Team entschieden". Ob sich der Owner selbst Admin geben darf, nehme ich als Frage mit ins
  Review.
- Die PRs #140, #141 und #142 merge ich selbst. Das Datum ist aus der Präsentation raus, bis
  der Termin feststeht.
- Lerntagebuch nur für Tage mit Beleg nachgetragen.

**Lessons Learned**

- **Eine Prüfung, die auch gegen den alten Stand grün ist, prüft nichts.** Erst die
  Gegenprobe hat gezeigt, dass die Fälle zu `anon` ohne nachgebildete Rechte nichts aussagen.
  Dasselbe wie beim Bundle-Nachweis am 14.10.: Ein Beleg, der immer bestätigt, belegt nichts.
- **Eine zweite, unabhängige Prüfung findet, was die erste übersieht.** Die Lücken im Schema
  und der Fehler auf der Rechte-Seite kamen aus einem getrennten Review, nicht aus den Tests
  der Sitzung, die gebaut hat.
- **„Die Entscheidungen nicht" stimmt nur, wenn markiert ist, was die KI beim Bauen selbst
  festgelegt hat.** Bei #122 sind das acht Punkte, einer davon geht als Frage ins Review.
- **Ein nachgetragenes Lerntagebuch kennt nur noch die Belege.** Was ich an einem Tag ohne
  Commit, PR oder Bericht gemacht habe, lässt sich nicht mehr nachweisen und fehlt hier.

---

## 2026-11-18 · Mittwoch

Kein Schultag. Geprüft, ob alles auf der Präsentation stimmt. Das Review wurde auf den
26.11. verschoben.

**Tätigkeit**

- PR #126 mit den Fixes für #124 und #125 gemergt
- Testliste beauftragt: jede Aussage der Präsentation über App, Datenmodell und CI gegen den
  Stand prüfen, Fehler noch am selben Tag beheben
- Meine Issues auf GitHub nachziehen lassen: Haken je Kriterium mit Beleg, Board, erledigte
  Issues schließen
- Präsentation auf Version 11
- PR #127 aus dem Team (zu #7) prüfen lassen
- Für die gewonnene Woche Zusatzthemen planen lassen

**Problem**

- Vier Stellen der Präsentation stimmten nicht mehr. Auf `staging` laufen 90 Tests statt 88,
  „19 Tests" gilt nur für `main`, im Meilenstein Sprint 4 stehen sechs Issues statt vier.
- Die Tabellen der Verwaltung ließen die Seite bei 375 px seitlich scrollen. Ein Strich in
  „Abgelehnte Zugriffe" hatte im Dunkelmodus nur 4,18 zu 1.
- #85 und #2 waren geschlossen, hatten aber keinen einzigen Haken. **#45 nennt in Kriterium 2
  eine „Garantie", die es weder im ERD noch im Schema gibt.**
- PR #127 nannte sich „Festlegung" für die Kundenstammdaten, widersprach aber dem Datenmodell
  aus #45 und #99.
- Offen war, ob der Prompt-Nachweis für Sprint 3 ins Repo kommt.

**Lösung**

- Folien nachgezogen. Den Fix für Handy und Kontrast hat die Sitzung der Testliste gleich
  gebaut (PR #128), der Strich hat jetzt 7,66 zu 1.
- Jeder Haken nur mit Beleg aus PR, Datei oder Test: #2 5 von 5, #85 6 von 6, #98 6 von 6,
  #99, #124 und #125 geschlossen. #45 steht bei 7 von 9, die Garantie ist als Frage offen:
  auslagern oder in Sprint 4.
- #73: Das ERD ist von allen abgenommen. Änderungen daran haben niemanden aufgehalten, weil die
  Datenbank (#11) noch nicht steht. In der Präsentation ist #73 jetzt eine gelöste Hürde, der
  Kommentar für GitHub liegt bereit.
- #127 nicht gemergt, die Punkte habe ich selbst weitergegeben.
- Der Prompt-Nachweis bleibt ein Entwurf, hochgeladen wird er, wenn die Lehrkräfte fragen.
- Für die gewonnene Zeit nur Themen, die schon entschieden und bloß verschoben waren: #122 und
  der Datenbank-Teil von #121.

**Lessons Learned**

- **Was auf der Präsentation steht, muss gegen den aktuellen Stand geprüft sein.** Die Zahlen
  stimmten, als sie geschrieben wurden. Mit den Fixes vom Vortag waren sie veraltet.
- **Geschlossen heißt nicht erfüllt.** Erst beim Abhaken mit Beleg fiel auf, dass die
  „Garantie" in #45 nie gegen das Modell gelesen wurde. Derselbe Fehler wie bei #2 am 12.11.
- **Kontrast messen, auch im Dunkelmodus.** Die Regel vom 13.10. hat wieder gegriffen: Die
  4,18 zu 1 fielen beim Messen auf.
- **Eine gewonnene Woche fülle ich mit Entschiedenem, nicht mit Neuem.** #94 blieb draußen,
  weil es dafür keinen Entwurf gibt, #120, weil die Architekturfrage im Issue noch offen ist.

---

## 2026-11-17 · Dienstag

Kein Schultag. Zwei Tage vor dem damals geplanten Review: Präsentation, Sprint 4 und ein
eigener Klicktest.

**Tätigkeit**

- PR #119 (#8 Teil 1) gemergt
- Präsentation mehrfach umgebaut: weniger Text (Version 7), neue Struktur nach meiner Vorgabe
  (Version 8), Hürden und Formularbild (Version 9)
- Sprint 4 auf GitHub anlegen lassen: #120 bis #123, je mit T-Shirt-Größe, mir zugewiesen
- Die alte Präsentation selbst durchgegangen
- Prompt-Nachweis für Sprint 3 als Entwurf beauftragt
- Die App selbst durchgeklickt, zwei Fehler gefunden (#124, #125), behoben in PR #126

**Problem**

- Die Folien hatten kein einheitliches Raster, die Überschrift stand mal oben, mal unten. Die
  Bilder der Oberfläche waren zu klein zum Lesen, und für den Termin stand zu viel Text drauf.
- **Der Sprechzettel antwortete auf „Wo ist der Nachweis?" mit `docs/ki/prompts`. Dort
  endeten Prompt-Nachweis und Lerntagebuch am 14.10.**
- Auf der Folie „Nächster Sprint" stand #99 noch als offenes Thema, gebaut war es am Vortag.
- „Wechseln" in der Probe-Anmeldung gab keine Rückmeldung (#124).
- Ohne Anmeldung ließ sich reservieren und „Meine Reservierungen" ansehen (#125). In meiner
  Matrix steht „nur mit Konto (ab #43)", die KI hatte das als „bis #43 erlaubt" gelesen.
  **Die Tests waren grün, weil sie genau diese Auslegung prüften.**

**Lösung**

- Erst den Text auf den Folien gekürzt (1310 auf 797 Wörter), der Rest steht im
  Sprechzettel. Dann die Struktur vorgegeben: Folie 1 „Das hatte ich vor", danach je Thema
  das Ergebnis mit lesbarem Bild, dann Hürden, KI und nächster Sprint. Überschrift immer
  oben rechts.
- Die KI-Folie behauptet nichts mehr zum Nachweis, der Satz zu #99 ist raus. Der
  Prompt-Nachweis kommt als Entwurf, erst zur Durchsicht an mich. Das Lerntagebuch blieb offen.
- Zuerst wollte ich die Funde im nächsten Sprint angehen und den Stand fürs Review lassen.
  Dann doch vorher, mit der Vorgabe: nichts Neues, aber was nicht funktioniert, soll
  funktionieren. Für #125 deshalb der kleinste Weg: ohne Anmeldung nur suchen, E-Mail und
  Vorgangsnummer bleiben.
- Die Tests prüfen jetzt meine Entscheidung, nicht die Auslegung der KI.

**Lessons Learned**

- **Ein grüner Test prüft die Auslegung, die in ihm steht.** 88 Tests waren grün, und
  trotzdem widersprach die App meiner Matrix. Gefunden habe ich das erst durch eigenes
  Durchklicken.
- **Ein Sprechzettel darf nichts zusagen, was es noch nicht gibt.** Im Review hätte ich auf
  einen Ordner gezeigt, in dem Sprint 3 fehlt.
- **Folien für den Termin und Lernstoff für mich sind zwei verschiedene Dinge.** Im Review
  habe ich nur die Präsentation, dort muss wenig stehen. Zum Verstehen darf es mehr sein.
- **Kurz vor dem Review: reparieren ja, Neues nein.**

---

## 2026-11-16 · Montag

Kein Schultag. Sprint 3 nach `main` gebracht und die Rollenmatrix für #8 festgelegt.

**Tätigkeit**

- Sprint 3 nach `main`: erst `main` in `staging` angeglichen, weil dort noch zwei Merges vom
  15.10. fehlten (PR #108), dann `staging` nach `main` (PR #109). Damit sind #1, #2, #85 und
  #98 geschlossen
- Rollenmatrix für #8 selbst abgenommen (PR #116)
- #99 Rollen-Datenmodell bauen lassen (PR #118, 24 Tabellen, Prüfskript 97 von 97)
- Plan für #8 Teil 1 freigegeben, gebaut als PR #119: Rechteprüfung in jeder Seite und Server
  Action, Probe-Anmeldung bis #43
- Präsentation im neuen Stil, dazu eine Erklärseite, um selbst zu verstehen, was in Sprint 3
  gebaut wurde
- Dependabot-PRs abarbeiten lassen, Projektordner aufgeräumt

**Problem**

- #8 verlangt eine abgestimmte Rollenmatrix. Das Team hatte keine Zeit.
- Mein eigener Text vom 12.10. widersprach sich: Der Admin „steht quer" und verwaltet nur die
  Technik, hatte in der Matrix aber fast überall „ja".
- **Beim Erklären fielen zwei Fehler auf den Folien auf, die die KI selbst gebaut hatte.**
  Folie 8 sagte „ein Test schlägt an", es waren drei von 19. Der Sprechzettel zu #1 nannte
  „gespeichert" erfüllt, ADR 0011 zählt das erst mit der Datenbank.
- Die KI empfahl, den Protokoll-Schutz (Frage 61) und das Protokollieren von Positionen (62)
  gleich mitzubauen.
- Frage 58: Darf eine stornierte Ausleihe wieder aktiv werden?
- Der Projektordner stand noch auf `main` vom 15.10., 57 Commits hinter `staging`. Daneben
  lagen zwölf Arbeitskopien der KI-Sitzungen.

**Lösung**

- Matrix selbst entschieden: Der Admin darf alles, die Begründung „steht quer" gilt nicht
  mehr. Stornofrist 3 Tage. Oben in `docs/rollen-und-rechte.md` steht, dass ich allein
  entschieden habe. #8 nennt jetzt fünf Rollen.
- 61 und 62 gegen die Empfehlung abgelehnt, weil beides nicht für den Sprint geplant war. Der
  Protokoll-Schutz steht jetzt in #121.
- 58: keine der Optionen. Eine stornierte Maschine ist wieder frei und kann neu gebucht
  werden, wozu also zurücknehmen? Die Frage steht jetzt in #123.
- Dependabot: entweder beheben oder weg. #111 (TypeScript 7, rot) geschlossen, die fünf
  anderen Updates gemergt.
- Folienfehler am selben Tag korrigiert.
- Projektordner auf `staging` gestellt, elf alte Arbeitskopien entfernt.

**Lessons Learned**

- **Der Code entstand mit KI, die Entscheidungen nicht.** Matrix, Schnitt bei #8 und Storno
  habe ich entschieden, zweimal gegen die Empfehlung der KI. Gebaut haben die Sitzungen.
- **Was nicht geplant war, kommt in den nächsten Sprint.** Maßstab für 61 und 62 war die
  Frage, ob es geplant war, nicht ob es sinnvoll wäre.
- **Was keinen erkennbaren Zweck hat, baue ich nicht auf Verdacht.**
- **Wer allein entscheidet, schreibt das dazu.** Dass das Team die Matrix nicht abgestimmt
  hat, steht im Dokument selbst.
- **Selbst verstehen wollen deckt Fehler auf.** Die zwei Fehler auf den Folien kamen erst
  heraus, als ich verlangt habe, alles selbst erklären zu können.

---

## 2026-11-12 · Donnerstag

**Tätigkeit**

- GitHub wieder erreichbar: Issues #97, #98 und #99 anlegen lassen, Größen aufs Board
  (#45 L, #85 S, #1 L, #2 M, #8 L), PRs öffnen lassen
- #85 Suchfehler (PR #100), #2 Maschinenstammdaten (PR #102, Schema-Nachtrag PR #103) und den
  Rest von #1, „Meine Reservierungen" (PR #104), bauen lassen
- #98: Vitest mit 19 Tests der Fachregeln (PR #105), in die PR-Prüfung aufgenommen (PR #101)
- #97 bis auf die Vorstellung fertig: Demo-PR #106 mit roten, abgebrochenen und grünen
  Läufen, Branch-Schutz auf `staging` (PR #107)
- Fragen 34 bis 38, 40 und 41 beantwortet
- Sieben PRs nach `staging` gemergt, #95 und #96 hat die KI gemergt
- Präsentation fürs Review angestoßen, gegliedert nach den Issues, weil die Lehrkräfte sie mit
  Nummer vor sich haben

**Problem**

- #85: Suche und Reservieren lasen aus zwei Quellen. Eine neue Reservierung sah die Suche
  nicht, obwohl das Kriterium in #1 abgehakt war. Derselbe Fehler lag für #2 schon bereit:
  Neu angelegte Maschinen hätte die Suche nicht gefunden.
- #2: Die Story verlangte Baujahr und Wartungsintervall, das Schema aus #45 hatte beides nicht.
- **Bei den Fragen 36 und 37 hatte die Sitzung schon gebaut, bevor ich gefragt wurde.** Mein
  Ja kam danach.
- Die erste Frage zum Test-Framework nannte weder Herkunft noch Ziel und empfahl „nach dem
  Review".
- GitHub ging seit dem Vormittag wieder, die KI wartete trotzdem weiter.
- Zwei fertige PRs (#101, #103) lagen rund 20 Minuten, ohne dass die Meldung ankam. Dazwischen
  waren schon andere gemergt.
- Meine Annahme „Sprint 3 ist durch" stimmte nicht: #8, #99 und #93 waren offen.

**Lösung**

- #85: Die Suche fragt jetzt denselben Speicher wie das Reservieren. Nach einer Reservierung
  zeigte sie vorher 10 von 10 Maschinen, jetzt 9 von 10. Vor #2 umgebaut, dass auch Maschinen
  nur über den Speicher gelesen werden.
- #2: Schema ergänzt statt Story geändert (Antwort 36). Die Kriterien gehören den Lehrkräften
  als Product Owner.
- #1: Kunden finden ihre Reservierungen mit E-Mail und Vorgangsnummer (Antwort 34). Passt
  eines nicht, kommt eine neutrale Meldung.
- Test-Framework: nach Herkunft und Ziel gefragt. Die Frage kam mit Bildern neu, die
  Empfehlung lautete jetzt „vor dem Review". Gegenprobe: Mit der alten Suche wird genau der
  Test zu #85 rot.
- Dass GitHub wieder geht, habe ich gemeldet. Vor dem Merge von #101 und #103 musste die KI
  zeigen, dass nichts verloren geht: `git merge-tree`, keine Konflikte.

**Lessons Learned**

- **Erst eine Quelle, dann bauen.** Der Haken in #1 war gesetzt, weil die Beispieldaten
  stimmten. Neue Reservierungen landeten nur im Speicher, und den fragte die Suche nicht.
- **Erst Story und Schema gegenlesen, dann bauen.** Der Widerspruch zwischen #2 und #45 kam
  erst beim Bauen heraus.
- **Was abgehakt ist, prüft ein Test.** Bis Sprint 2 gab es keine Testdatei, deshalb fiel der
  falsche Haken in #1 nicht auf. Ein Test zählt erst, wenn er mit dem alten Code rot wird.
- **Eine Frage, auf die schon gebaut ist, ist keine echte Wahl mehr.** Wirklich entschieden
  habe ich heute nur bei Frage 34.
- **Was die KI über den Zustand der Werkzeuge sagt, prüfe ich nach.** Dass GitHub wieder
  ging, habe ich bemerkt, nicht die KI.

---

## 2026-11-11 · Mittwoch

Kein Schultag. Die Fragen vom Vortag entschieden, GitHub war weiter gesperrt.

**Tätigkeit**

- Rechnungsanschrift entschieden: wird beim Ausstellen kopiert (Antwort 19), lokal umgesetzt
- Branch-Schutz auf `staging` entschieden: grüner Check Pflicht, mit Bypass (Antwort 20)
- Dependabot einrichten lassen (Antwort 21)
- Schätzung meiner Issues festgelegt (Antworten 25 und 32)
- Issue-Texte für GitHub Actions und das Rollen-Datenmodell freigegeben (Antworten 23 und 24)
- Die Nachricht ans Team selbst verschickt

**Problem**

- Ein Pflicht-Check, der aus einem Randfall rot wird, könnte uns selbst blockieren.
- Die KI fragte, ob in Stunden oder in Story Points geschätzt wird. Vorgegeben sind
  T-Shirt-Größen.
- Laut `CLAUDE.md` formuliert das Team Stories und Tasks selbst, Claude nur auf ausdrückliches
  Verlangen.

**Lösung**

- Die Rechnung bekommt eigene Empfängerspalten, die nur ein Trigger beim Ausstellen aus den
  Kundendaten füllt. Das Prüfskript spielt einen Umzug durch: Die alte Rechnung behält die
  alte Anschrift.
- Pflicht-Check ja, mit Bypass für den Admin. Der Bypass kam von mir.
- Mit eigener Antwort statt einer der Optionen: T-Shirt-Größen, wie die Lehrkräfte es
  vorgeben.
- Die Texte von #97 und #99 hat die KI auf mein ausdrückliches Verlangen geschrieben, ich habe
  sie freigegeben. Bei #99 habe ich ihr die Art überlassen, Task oder Story.

**Lessons Learned**

- **Ein Bypass gehört zur Regel.** Ohne ihn hätten wir uns bei einem Randfall selbst
  blockiert. Mit ihm bleibt die Ausnahme sichtbar, weil GitHub jeden Bypass protokolliert.
- **Eine Frage mit falschen Optionen beantworte ich nicht mit einer der Optionen.**
- **Eine Regel im Schema ist erst belegt, wenn ein Prüffall den Ernstfall durchspielt.** Hier
  ist das der Umzug eines Kunden, nachdem die Rechnung ausgestellt ist.

---

## 2026-11-10 · Dienstag

Kein Schultag. GitHub war von meinem Rechner aus den ganzen Tag nicht erreichbar, alles blieb
lokal.

**Tätigkeit**

- #45 Datenmodell lokal fertig bauen lassen: ERD angeglichen, Beziehung Wartung zu Bauteil,
  relationales Modell in 3. NF mit abgespaltenem Bauteiltyp, `schema.sql` von Hand mit
  Prüfskript
- Rechnungsanschrift: Recherche verlangt, statt sofort zu entscheiden (Frage 17)
- Umfang von #45 festgelegt: Rollen, Rechte, Stornofrist, Stornogrund und Protokoll in ein
  eigenes Item (Frage 18)
- GitHub Actions angefangen: Recherche, erster Workflow mit `tsc`, `eslint` und `next build`,
  Vortrag mit 14 Folien und Spickzettel fürs Review

**Problem**

- Kopiert die Rechnung Name und Anschrift beim Ausstellen, oder liest sie sie aus den
  Kundendaten? Ich wäre mit „so lassen" zufrieden gewesen, wollte den Lehrkräften aber zeigen
  können, warum.
- #45 drohte zu wachsen: Rollen, Rechte, Storno und Protokoll hingen noch daran.
- `tsc` war lokal grün und auf einem frischen Checkout rot: `Cannot find name 'LayoutProps'`.

**Lösung**

- Recherche mit Quellen: § 14 Abs. 4 UStG verlangt Name und Anschrift auf der Rechnung,
  § 14b UStG und § 146 Abs. 4 AO ein unverändertes Doppel. Nach GoBD Rz. 59, Beispiel 4 ist
  eine Rechnung, die nach einem Umzug aus den aktuellen Stammdaten neu erzeugt wird, nicht
  ordnungsgemäß. ERP-Systeme speichern die Anschrift deshalb am Beleg. „So lassen" ginge nur
  mit einer eigenen Adresshistorie. Entschieden am 11.11.
- #45 bleibt beim Stand vom 10.11., der Rest wird ein eigenes Item (später #99).
- Next.js 16 erzeugt diese Typen erst mit `next typegen`. Lokal lag `.next/` vom Entwickeln
  schon da. Im Workflow steht `next typegen` deshalb vor `tsc`.
- Lokal weiter, Push später (Antwort 15).

**Lessons Learned**

- **Erst Quellen, dann entscheiden.** Meine erste Wahl hätte eine Adresshistorie gebraucht,
  die wir nicht haben. Mit den Quellen kann ich die Entscheidung vortragen, nicht nur nennen.
- **GitHub prüft frisch, nicht mein Rechner.** Auf meinem Rechner fehlte nichts, weil Dateien
  vom Entwickeln herumlagen. Erst ein frischer Checkout zeigt, was wirklich im Repo steht.
- **Den Umfang festhalten, bevor er wächst.** #45 war am 12.11. umgesetzt, weil Rollen und
  Protokoll ein eigenes Item wurden. Das lief trotzdem noch im selben Sprint.

---

## 2026-11-09 · Montag: Planung bis zum Review

Kein Schultag. Den Rest von Sprint 3 bis zum Review am 19.11. geplant und mit dem Datenmodell
(#45) angefangen. Ab heute baut die KI in eigenen Sitzungen: Eine koordiniert, je Aufgabe baut
eine weitere in einer eigenen Arbeitskopie und öffnet einen PR. Fragen kommen nummeriert mit
Optionen und Empfehlung zu mir.

**Tätigkeit**

- Fahrplan bis zum Review: #45, #85, #1, #2, #8 in dieser Reihenfolge
- Board nachgezogen: E-Mail-Bestätigung aus #1 als #92 abgespalten, #93 „Sprint 3
  abschließen" angelegt, #5, #71 und #73 in Sprint 3, Sprints verschoben
- Modellierungsfragen zu Bauteil, Verbrauchsmaterial und Bestellung entschieden (Fragen 7
  bis 12), Punkt 1 aus #73 ins ERD bauen lassen
- #94 „Verbrauchsmaterial bestellen" ins Backlog, „wenn Zeit ist" noch vor dem Review
- Den Wunsch der Lehrkraft nach GitHub Actions aufgenommen: nicht nur Grundlagen, sondern was
  Actions in professioneller Entwicklung leisten. Vorstellen will ich das im Review
- Nachricht ans Team korrigiert

**Problem**

- Sprint 3 war bis zum 28.10. geplant, das nächste Review ist erst am 19.11.
- Auf die acht ERD-Fragen in #73 gab es nur eine Antwort von vier.
- Zu zwei Empfehlungen „so lassen" (Fragen 7 und 10) fehlte mir die Begründung.
- Der Entwurf der KI für die Nachricht ans Team zählte den anderen ihre Issue-Nummern auf.

**Lösung**

- Nicht nur Sprint 3 verschoben, sondern alle folgenden: Sprint 4 bis 03.12., Sprint 5 bis
  17.12., Sprint 6 bis 14.01.2027.
- Die eine Antwort als **vorläufig angenommen** in `docs/scrum/entscheidungen.md` eingetragen,
  mit dem Hinweis, dass drei fehlen. Sie kam von der Person, die im Team die Datenbank macht.
- Zu 7 und 10 nachgefragt: „Was würde dagegen sprechen?" Zu 7: Hersteller und Teilenummer
  wiederholen sich bei jedem Exemplar, also wird beim Normalisieren ein Bauteiltyp
  abgespalten. Zu 10: Eine Rechnungsposition gehört zu genau einer Ausleihe oder Bestellung.
- Kunden dürfen Material frei bestellen, auch für Maschinen, die sie nicht bei uns geliehen
  haben.
- Nachricht neu gefasst, ohne Nummern: Bitte, die eigenen Issues selbst dem Meilenstein
  zuzuordnen und zu pflegen. Verschickt habe ich sie am 11.11.

**Lessons Learned**

- **Eine Antwort von vier ist keine Abnahme, reicht aber zum Weiterbauen, wenn sie als
  vorläufig dasteht.** Auf dem Datenmodell bauen #1, #2 und #8 auf.
- **„So lassen" ist keine Begründung.** Die Abspaltung von `bauteiltyp` in `relational.md`
  geht auf meine Gegenfrage zurück.
- **Die anderen pflegen ihre Issues selbst.** Ich bitte darum, aber ich sortiere ihnen die
  Arbeit nicht vor. Moderieren, nicht verteilen, wie im Planning am 17.09.
- **Verschiebt sich das Ende eines Sprints, müssen die folgenden mit.** Sonst passen ihre
  Termine nicht mehr zusammen.

---

## 2026-10-15 · Donnerstag: Sprint-2-Review

**Tätigkeit**

- Review von Sprint 2 bei den Lehrkräften, zugleich erster Tag von Sprint 3. Die Issues für
  Sprint 3 (#1, #2, #8, #45, #85) standen dafür schon auf dem Board
- Vor dem Termin Code und Begriffe nachgefragt, um sie selbst erklären zu können:
  Objektorientierung am eigenen Code, Kontrastmessung, was bei `npm start` passiert
- Zwei Pull Requests aus dem Team gemergt (#88, #89), beide nach `main`

**Problem**

- Ich wollte am eigenen Code erklären können, was Folie 6 mit „objektorientiert" meint.
  `ueberlappt` in `Zeitraum` und `istVerfuegbarIn` in `Maschine` sahen für mich gleich aus.
- Beim Nachmessen des Kontrasts zeigte Chrome an einer Überschrift keinen Wert. Außerdem
  dachte ich, bei AA müsse genau 4,5 dastehen.
- Ich hatte mir gemerkt, Angular habe „keine Serverarchitektur".

**Lösung**

- `ueberlappt` zeigt Kapselung: dieselbe Bedingung wie früher, aber auf `this` statt auf einem
  ersten Argument. `istVerfuegbarIn` rechnet selbst nichts und reicht die Frage über den
  Belegungsplan an `ueberlappt` weiter. Das ist Delegation.
- Die Überschrift erbt ihre Farbe nur. Am richtigen Element gemessen: 7,8 zu 1. Damit war die
  Messung vom 13.10. live bestätigt.
- Die Aussage zu Angular war falsch, Angular kann Server-Rendering. Der Unterschied steht in
  ADR 0004 als Kriterium „Eigene Serverschicht im selben Projekt": In Next.js bleibt alles
  auf dem Server, außer es steht `"use client"` darüber.
- Am Review-Tag nichts mehr am Code geändert, die KI sollte nur im Chat antworten.

**Lessons Learned**

- **Zwei Methoden können gleich aussehen und verschiedene Prinzipien zeigen.** Erst mit dem
  Unterschied zwischen Kapselung und Delegation passt die Aussage auf Folie 6 zum Code.
- **Ein Grenzwert ist kein Zielwert.** WCAG AA verlangt mindestens 4,5 zu 1. Gemessen wird an
  dem Element, das die Farbe selbst setzt.
- **Eine Aussage über eine andere Technologie muss so genau sein wie unser eigenes ADR.**
  „Angular hat keine Serverarchitektur" hätte im Review jemand widerlegen können, die richtige
  Formulierung stand schon in ADR 0004.

---

## 2026-10-14 · Mittwoch

Kein Schultag. Vorbereitung auf das Review am 15.10.

**Tätigkeit**

- Präsentation neu strukturiert: Organisation, Entwurf, Umsetzung statt „geplant" und
  „ungeplant"
- Den Aufbau der Anwendung durchgegangen, bis ich ihn selbst erklären konnte
- Oberflächen-Konventionen um den Abschnitt erweitert, wo die Entscheidung fällt

**Problem**

- Die Präsentation legte den Schwerpunkt auf die kleinsten Themen. „Repo und Board
  aufsetzen" stand prominent, die **dreizehn Bildschirme als Mockups** kamen gar nicht vor,
  obwohl sie mit 1046 Zeilen das größte Einzelstück im Projekt sind.
- Die Folie „Aufbau der Anwendung" zeigte nur `lib/` und ließ `components/` weg, also den
  zweitgrößten Teil mit 336 von 736 Zeilen.
- **Der Nachweis, dass die Fachlogik nicht im Browser landet, war falsch geführt.** Gesucht
  wurde nach Funktionsnamen wie `ueberlappt`.
- Ich konnte den Satz „die Fachlogik landet nicht im Browser" nicht in eigenen Worten
  erklären, obwohl er auf einer Folie stand.
- Im Projekt gibt es **zwei** Dateien mit `"use client"`, nicht eine. In allen Unterlagen
  stand „genau eine Ausnahme".

**Lösung**

- Neue Gliederung: Organisation, Entwurf, Umsetzung, dann Entscheidungen, KI, Offenes. Die
  Mockups haben eine eigene Folie bekommen.
- Folie „Aufbau" zeigt jetzt alle drei Ordner mit ihrer Rolle, nur `lib/` ist in Dateien
  aufgeklappt.
- Nachweis auf **Zeichenketten** umgestellt und in den Konventionen dokumentiert, mit dem
  Hinweis, warum die Suche nach Bezeichnern nicht trägt.
- Die beiden Wege durch die Anwendung in `docs/frontend-konventionen.md` aufgeschrieben,
  Suche und Reservieren, Schritt für Schritt.
- `app/error.tsx` als zweite Client-Datei benannt, mit dem Vermerk, dass sie eine Vorgabe
  des Frameworks ist.

**Lessons Learned**

- **Der Schwerpunkt einer Präsentation gehört dorthin, wo die Arbeit war.** Nach Commits
  und Dateigrößen nachgesehen: der erste Projekttag hatte elf Commits und brachte das neu
  gefasste Backlog, der 08.10. hatte fünfzehn und brachte den Code. Dazwischen lagen die
  Mockups. Das Bauen war nicht der Zeitfresser, das Entscheiden und Entwerfen davor war es.
- **Ein Nachweis muss zu dem passen, was das Werkzeug tut.** Der Produktionsbau kürzt
  Funktionsnamen ab, deshalb findet eine Suche nach `ueberlappt` auch dann nichts, wenn der
  Code vorhanden wäre. Nur Zeichenketten überstehen die Minimierung. Ein Beleg, der immer
  bestätigt, belegt nichts.
- **„Die Fachlogik läuft auf dem Server" und „ihr Code ist nicht im Browser" sind zwei
  Aussagen.** Die erste sagt, wo die Entscheidung fällt, die zweite, was ausgeliefert wird.
  Beide treffen hier zu, aber aus verschiedenen Gründen.
- **Der eigentliche Grund für den Schnitt ist nicht Ordnung, sondern Manipulierbarkeit.**
  Alles im Browser kann der Nutzer über die Entwicklerwerkzeuge ändern. Läge die
  Überlappungsprüfung dort, könnte man sie durch `return false` ersetzen und jede Maschine
  doppelt buchen. Deshalb heißt es in unseren Konventionen: Server-Validierung ist die
  Wahrheit, Client-Validierung ist Komfort.
- **Die Grenze entsteht durch die Importkette, nicht durch eine Einstellung.** Der Bündler
  startet bei jeder `"use client"`-Datei und folgt ihren Importen. Deshalb gilt die Aussage
  nicht pauschal für `lib/`: `lib/datum.ts` ist im Browser, weil das Formular es für die
  Datumsanzeige braucht.
- **Was auf einer Folie steht, muss man in eigenen Worten erklären können.** Ich hatte
  Sätze übernommen, die ich nicht hätte verteidigen können. Das Durchgehen hat drei Fehler
  darin gefunden.

---

## 2026-10-13 · Dienstag

Kein Schultag. Vorbereitung auf das Review am 15.10. und die Barrierefreiheits-Abnahme
für #1.

**Tätigkeit**

- Rollenmodell für #8 von vier auf fünf Rollen erweitert und festgehalten, dass das System
  genau eine Firma verwaltet
- Begründung für Debian 13 aus der Entscheidungsrunde vom 11.09. in ADR 0001 nachgetragen,
  Quelle als Kommentar unter #55
- Deutsches Datumsformat in der Oberfläche
- Barrierefreiheits-Abnahme für #1 gegen die Checkliste aus ADR 0009
- Branches aufgeräumt, zwei Pull Requests von Nico geprüft

**Problem**

- Die Begründung für Debian in ADR 0001 war ein KI-Entwurf und stützte sich auf „wir
  kennen Debian besser" und „der Server läuft schon". Das zweite kann kein Grund gewesen
  sein: entschieden wurde am 11.09., der Server lief erst ab dem 18.09.
- In der Oberfläche standen Datumsangaben im Format `2026-09-24`. Im Code ist das richtig,
  für eine deutschsprachige Anwendung in der Anzeige nicht.
- Beim Prüfen der Kontraste kamen zunächst unsinnige Werte heraus: 19,6 statt 7,8.
- **Zwei Verstöße gegen die eigene Checkliste**, beide noch Vorgabewerte von
  `create-next-app`: `lang="en"` auf einer deutschen Anwendung, und der Seitentitel
  „Create Next App" auf jeder Seite.
- Im Prompt-Log von Nico (#77) fehlten Ergebnis und Bewertung je Prompt, also genau der
  Teil, der laut Projektregeln bewertet wird.

**Lösung**

- Laurin hat die Argumente der Runde vom 11.09. geschickt. Ausschlaggebend war, dass eine
  Person im Team Erfahrung mit Debian-Servern hat und bei dringenden Problemen
  ansprechbar ist; drei der fünf hatten keine. Das steht jetzt an erster Stelle. Der
  laufende Server und die Einarbeitungszeit stehen getrennt davon als Wechselkosten.
- Neue Datei `lib/datum.ts`, bewusst **ohne `Date` und ohne `Intl`**: beide brauchen eine
  Zeitzone. Es wird nur eine Zeichenkette umgestellt. `Zeitraum.alsText()` ist dafür
  entfallen, damit die Darstellung aus dem Fachobjekt heraus ist.
- Kontrast gemessen in heller und dunkler Darstellung, auch im Fehlerzustand. Niedrigster
  Wert **7,63 zu 1** bei gefordertem 4,5. Fehlermeldung 13,22, Rahmen des fehlerhaften
  Felds 6,90 bei gefordertem 3.
- `lang="de"` gesetzt und Seitentitel vergeben. Die Reservierungsseite nennt die Maschine,
  damit zwei offene Browser-Tabs unterscheidbar sind.
- Tastaturdurchgang und 200 Prozent Zoom selbst geprüft, beides ohne Befund. Damit sind
  die zwei Kriterien in #1 erfüllt, die bei mir lagen.
- #77 nicht gemerged, sondern mit Kommentar zurückgegeben.

**Lessons Learned**

- **Eine Begründung muss trennen zwischen dem, was damals entschieden hat, und dem, was
  heute gegen eine Änderung spricht.** „Der Server läuft schon" ist ein Argument gegen das
  Wechseln, keines für die ursprüngliche Wahl. Laurin hat diese Trennung von sich aus
  gemacht, und sie ist der Grund, warum die Begründung jetzt trägt.
- **Durchklicken ist keine Barrierefreiheitsprüfung.** Ich hatte die Anwendung mit der Maus
  bedient und für getestet gehalten. Die Checkliste verlangt ausdrücklich „Maus weglegen",
  Kontraste messen statt schätzen, und beides auch in dunkler Darstellung. Beim Messen kamen
  dann zwei Fehler heraus, die mit der Maus unsichtbar sind.
- **Die gefährlichsten Fehler sind die Vorgabewerte des Gerüsts.** `lang="en"` und „Create
  Next App" standen seit dem ersten Tag da und sind niemandem aufgefallen, weil sie nichts
  kaputt machen, was man sieht.
- **Ein Messwerkzeug muss man selbst prüfen.** Die ersten Kontrastwerte waren falsch, weil
  Tailwind 4 Farben als `lab()` ausgibt und meine Rechnung sie als `rgb()` gelesen hat. Ein
  Wert von 19,6 für grauen Text auf Weiß war zu gut, um zu stimmen, und genau das war der
  Hinweis.
- Im Code ISO-8601, in der Anzeige das Format des Landes. **Beides ist richtig, nur an
  verschiedenen Stellen.** Ein Format, das sortiert, und eines, das gelesen wird, sind zwei
  verschiedene Anforderungen.
- **Ein Nachweis ohne Bewertung erfüllt die Vorgabe nicht.** Bei #77 waren die Prompts
  sauber dokumentiert, aber ohne Ergebnis und Bewertung. Genau der zweite Teil wird benotet,
  und das steht so in unserem eigenen README.

---

## 2026-10-12 · Montag

Kein Schultag. Vorbereitung auf das Review am 15.10. und eine eigene Code-Review am
privaten Rechner.

**Tätigkeit**

- Eigene Code-Review der Oberflächenschicht aus #1, Datei für Datei
- Domänenschicht auf Klassen mit Verhalten umgestellt
- Präsentation für das Review vorbereitet, dazu ein Vorbereitungsdokument für das
  Fachgespräch
- Zuständigkeit für #45 geprüft und das Argument zu Debian in #55 festgehalten

**Problem**

- **ADR 0004 verlangt unter „Wo die Objektorientierung liegt", dass die Fachobjekte ihre
  Regeln selbst tragen. Im Code gab es keine einzige Klasse**, nur Typen und freie
  Funktionen. Mein eigenes Dokument und mein Code sagten verschiedene Dinge, und
  objektorientiert ist eine der vier Pflichtvorgaben
- `verfuegbarkeit.ts` machte drei Dinge: Verfügbarkeit, Suche und Eingabeprüfung. Der
  Dateiname deckte nur das Erste ab, und `suchlink.ts` importierte seinen Filtertyp
  deshalb aus einer Datei, in die er nicht gehört
- Die Suche liest die Belegungen aus den Beispieldaten, das Reservieren über den Speicher.
  **Zwei Quellen für dieselbe Frage.** Eine in der Anwendung angelegte Reservierung sieht
  die Suche deshalb nicht, obwohl das zugehörige Kriterium in #1 abgehakt ist
- Es gibt keine einzige Testdatei im Projekt
- `lib/` ist mit vier Leerzeichen eingerückt, `app/` und `components/` mit zwei. Kein
  Prettier, keine `.editorconfig`
- Beim Umbau wollte ich in `reservieren.ts` eine Maschine mit leeren Feldern anlegen, nur
  um an deren Konfliktmethode zu kommen

**Lösung**

- Fünf Klassen mit Verhalten: `Zeitraum` prüft Überlappung und Eingabe, `Belegungsplan`
  findet Konflikte, `Maschine` beantwortet Verfügbarkeit und Suchtreffer, `Kunde` prüft
  seine Vollständigkeit, `Reservierung` hält das Ergebnis. Aus `ueberlappt(a, b)` wurde
  `a.ueberlappt(b)`, die Rechnung selbst ist unverändert
- `Belegungsplan` als eigenes Fachobjekt eingeführt, statt die Scheinmaschine zu bauen
- `verfuegbarkeit.ts` in `zeitraum.ts`, `maschine.ts` und `suche.ts` aufgeteilt
- Für die Grenze zum Browser `alsAnzeige()` auf `Maschine` und `Reservierung`: das
  Fachobjekt bleibt auf dem Server, hinüber geht ein einfaches Objekt
- Geprüft mit `tsc`, `eslint` und `next build`, dazu von Hand gegen `next start`: der
  abgelehnte Rückgabetag, eine erfolgreiche Reservierung und eine Doppelbuchung
- Den Suchdefekt bewusst **nicht** mit behoben, damit Umbau und Fehlerbehebung getrennt
  bleiben. Er ist als offener Befund notiert

**Lessons Learned**

- **Objektorientiert gedacht ist nicht objektorientiert ausgedrückt.** Trennung von
  Darstellung und Fachlichkeit, Abhängigkeiten nach innen, eine Schnittstelle mit zwei
  Umsetzungen: das war alles da. Was fehlte, war, dass das Verhalten an den Daten hängt.
  Eine Funktion, die ihr Objekt als erstes Argument nimmt, ist eine Methode, die noch
  nicht umgezogen ist
- **Wenn man ein Objekt erfinden muss, das es fachlich nicht gibt, fehlt eine Klasse.** Die
  Maschine mit leeren Feldern war das Symptom, der fehlende `Belegungsplan` die Ursache
- **Klasseninstanzen können die Grenze zum Browser nicht überqueren.** React verlangt für
  Props einer Client-Komponente serialisierbare Werte, und beim Verschicken bleibt nur das
  übrig, was Daten sind. Die Methoden fallen weg. Das bricht erst beim Benutzen und nicht
  beim Kompilieren, deshalb habe ich es laufen lassen und nicht nur übersetzt
- **Die Fachlogik ist nachweislich nicht im Browser.** Im gebauten Bundle unter
  `.next/static/chunks` kommen `ueberlappt`, `konfliktMit`, `istVerfuegbarIn`,
  `Belegungsplan` und auch die Maschinendaten in keiner einzigen Datei vor, der Text der
  Client-Komponente dagegen schon. Das ist der Beleg für den Client-Server-Schnitt, und er
  ist mit einem `grep` nachprüfbar statt behauptet
- „Hinter einer Schnittstelle" und „nicht im Browser sichtbar" sind **zwei verschiedene
  Eigenschaften.** Die Schnittstelle macht den Speicher austauschbar, das Bündeln
  entscheidet, was im Browser landet. Ich hatte beides in einem Satz vermischt
- Ein Umbau, der kein Verhalten ändert, gehört **in einen eigenen Commit** und nicht
  zusammen mit einer Fehlerbehebung. Sonst kann niemand später trennen, was die Ursache
  einer Änderung war
- **Eine KI schreibt ohne Vorgabe idiomatisch, nicht nach unserem ADR.** Modernes
  TypeScript mit React benutzt Typen und Funktionen, und genau das kam heraus. An allen
  Stellen, an denen ich etwas vorgegeben hatte, steht es im Code: deutsche Fachbegriffe,
  Fehler als Rückgabewert, Schnittstelle vor Umsetzung. An der einen Stelle, an der ich
  nichts vorgegeben hatte, hat die Voreinstellung gewonnen, und es widersprach dem ADR

---

## 2026-10-09 · Freitag

**Tätigkeit**

- Eigenes Review des Boards und meiner User Stories, ohne KI, danach die Befunde abarbeiten lassen
- `staging` nach `main` zusammengeführt, 57 Commits
- #39 und #1 geprüft und die erfüllten Akzeptanzkriterien abgehakt
- Jede entschiedene ADR um einen Abschnitt „In einem Satz" ergänzt
- #70 und #71 angelegt für Arbeit, die in Dokumenten lag und kein Ticket hatte
- ERD-Abnahme vorbereitet: Übersichtsseite mit acht Fragen und #73 zum Antworten
- Aufgabenliste je Teammitglied für die Zeit bis zum Review geschrieben
- Kommentare an #55 und #35, damit die Hinweise dort stehen, wo gearbeitet wird

**Problem**

- In ADR 0001, 0004 und 0010 stand oben noch „Entwurf" und „die Begründung fehlt noch", obwohl die Issues geschlossen waren. Ich dachte, beim Schließen sei etwas schiefgelaufen
- Die KI hatte für #1 „sieben von zehn Kriterien erfüllt" behauptet. Es sind **neun** Kriterien, und erfüllt waren **fünf**. Keines war abgehakt
- Bei #45 war die Annahme, aus `staging` sei etwas erfüllt. Es gibt nur das ERD, kein relationales Modell und kein SQL
- Im ERD fehlen Bauteil, Verbrauchsmaterial und Bestellung, obwohl sie in unserem eigenen `docs/datenmodell/README.md` als fachliche Anker stehen. Bei sieben von neun Entitäten fehlen die Attribute
- Die Begründungen stehen verteilt in Issue-Kommentaren und ADRs und sind zu lang, um im Fachgespräch benutzbar zu sein
- #44 ist geschlossen, die Abnahme gegen die Checkliste war darin aber nicht enthalten. #2, #7 und #8 haben gar keine Barrierefreiheits-Kriterien
- Die Checkliste in ADR 0009 zeigte 30 leere Kästchen und sah aus wie Arbeitsrückstand, obwohl sie eine Vorlage ist
- Das Team konnte heute nicht gemeinsam am ERD arbeiten, und mehrere haben gesagt, dass sie nicht fertig werden
- Meine erste Aufgabenliste für die Gruppe war zu lang für den Weg, auf dem ich sie schicken wollte

**Lösung**

- Ursache der ADR-Beobachtung gefunden: **`main` lag 55 Commits hinter `staging`.** `main` ist der Standard-Branch, also sieht man dort den Stand vom 24.09. Fünf ADRs existierten auf `main` gar nicht, und alle Links in Issue-Kommentaren zeigten auf `blob/main/` und damit auf veraltete Dateien. Zusammengeführt und die Links auf `staging` umgestellt
- Kriterien in #39 und #1 nachgezählt und abgehakt, die veralteten Zahlen in #39 korrigiert
- Jede entschiedene ADR beginnt jetzt mit „In einem Satz", zwei bis drei Zeilen ganz oben. Als Konvention im ADR-Index festgehalten, zusammen mit der Regel: wer ein Issue schließt, prüft das zugehörige ADR auf offene Stellen
- #70 sammelt die offenen Stellen aus fünf ADRs, #71 die Anwendung der Barrierefreiheits-Checkliste auf #2, #7 und #8
- Hinweis über die Checkliste in ADR 0009, dass sie eine Vorlage ist
- ERD-Abnahme so gebaut, dass sie ohne Git funktioniert: Übersichtsseite zum Lesen, und in #73 eine Vorlage, bei der je Frage **ein Wort** genügt
- Aufgabenliste gekürzt, bis sie in eine Kurznachricht passt. Details bleiben in den Issues und werden nur verlinkt

**Lessons Learned**

- **Der Standard-Branch ist das, was andere sehen.** Wir arbeiten auf `staging`, aber jeder Link und jeder Repository-Aufruf landet auf `main`. Solange der nicht nachgezogen wird, ist die halbe Arbeit für Außenstehende nicht vorhanden. Wir hatten die Regel „wann geht `staging` nach `main`" als offen markiert und dann vergessen
- **Zahlen, die eine KI nennt, sind Behauptungen, bis sie gezählt sind.** Zweimal an einem Tag stimmten die Angaben nicht. Das eigene Review war die bessere Prüfung
- **Ein Dokument zu erzeugen ist nicht dasselbe wie es anzuwenden.** #44 hat die Checkliste erstellt und war damit erledigt. Dass drei von vier Oberflächen-Items sie nicht als Kriterium tragen, hatte niemandem gehört
- Arbeit, die als „offen" in einem Dokument steht, hat keinen Bearbeiter und erscheint auf keinem Board. Beim Schließen eines Issues muss man ins zugehörige Dokument schauen
- **Eine Begründung, die niemand liest, wirkt wie keine.** Drei Absätze im ADR sind richtig und nützen nichts, wenn die Frage im Fachgespräch in zehn Sekunden beantwortet werden muss. Deshalb die Kurzfassung oben und das Ausführliche darunter
- Kommunikation muss zum Medium passen. Eine Liste, die als Seite funktioniert, ist für eine Kurznachricht zu lang. Dann gehören die Details in das Issue und die Nachricht enthält nur, was ansteht und wo es steht
- Wer mit Git nicht zurechtkommt, braucht einen Weg ohne Git. Ein Kommentar in einem Issue ist ein Textfeld wie in einem Chat, und das muss man dazusagen, sonst ist die Hürde das Werkzeug und nicht die Aufgabe

---

## 2026-10-08 · Donnerstag

**Tätigkeit**

- Projektstand gegen die Review-Vorgaben vom 15.10. geprüft
- #40 und #41 abgeschlossen, jeweils mit Abschlusskommentar und Begründung
- Sprint 1 geschlossen, 14 unfertige Items nach Sprint 2 übertragen, Abschluss dokumentiert
- Reservieren gebaut: Fachlogik, Speicher-Umsetzung, Server Action, Formular
- Zwei Kriterien in #4 ergänzt, die aus Nicos Docker-Dokumentation kommen
- ADR 0009 geschrieben: ISO 9241 in prüfbare Kriterien übersetzt (#44)
- ADR 0011 geschrieben: Speicherzugriff über eine Schnittstelle
- Vier Tickets für Arbeit nachgetragen, die erledigt war und kein Ticket hatte
- #48 abgeschlossen, der Nachweis der KI-Nutzung war fast fertig

**Problem**

- Sprint 1 lag acht Tage über seinem Ende offen. Unser Plan sah ein Review am 01.10. vor, das nicht stattfand, und ohne Review gab es keinen Anlass abzuschließen
- Auf dem Board sahen drei von acht Issues erledigt aus, obwohl ich 71 Commits habe und alle anderen zusammen 13. Meine größte Arbeit hatte kein Ticket: Repo aufsetzen, Backlog neu fassen, Konventionen festlegen
- #8 kann ich nicht anfangen, weil #43 (Anmeldeverfahren) kein einziges abgehaktes Kriterium hat. Ich würde sonst eventuell doppelt bauen
- Nach einem Neuladen mit F5 standen wieder Werte in den Suchfeldern, obwohl die URL leer war
- Nach einer abgelehnten Reservierung waren Name, E-Mail und Telefon leer, der Kunde hätte alles neu eintippen müssen
- Das Akzeptanzkriterium „barrierefrei nach ISO 9241" in #1 verwies auf eine Checkliste, die es nicht gab
- Die Reservierungen liegen im Arbeitsspeicher, weil das Datenmodell aus #45 noch nicht steht
- Das angelegte Projekt ist **Next.js 16**, und mehrere Dinge funktionieren dort anders als in der Version 15, auf die sich die meisten Anleitungen beziehen. Drei Stellen haben mich aufgehalten: der Zugriff auf `searchParams` und `params`, der Zustand des Formulars nach dem Absenden, und dass die Server Action die Suchparameter der Seite nicht kennt

**Lösung**

- Sprint 1 geschlossen und die Zahlen festgehalten: 16 geplant, 2 fertig, 14 übertragen. Dazu der Befund, dass ein Sprint bei uns 14 Kalendertage hat, aber nur vier Schultage, und die letzten fünf Tage keine Projektzeit haben
- Vier Tickets für erledigte Arbeit nachgetragen, jedes mit Beleg und Datum aus der Git-Historie und mit dem Hinweis, dass es nachgetragen wurde. Dieselbe Logik wie bei #39 bis #41, nach denen die Lehrkräfte selbst gefragt hatten
- Den F5-Fehler mit `autoComplete="off"` behoben. Das war keine Fehlfunktion, sondern eine Hilfe des Browsers: Formularwerte werden beim Neuladen absichtlich wiederhergestellt
- Die Server Action gibt die Eingaben im Fehlerfall zurück, das Formular zeigt sie wieder an. Das Wiederanzeigen ist Darstellung und steht deshalb in der Action, nicht in der Fachlogik
- ADR 0009 geschrieben: drei einschlägige Teile der Norm benannt, Checkliste in sechs Abschnitten, jeder Punkt mit Tastatur, Screenreader oder Kontrastmessung nachweisbar
- ADR 0011 geschrieben: Schnittstelle zwischen Fachlogik und Speicher, zwei Umsetzungen, eine Auswahlstelle. Von Anfang an asynchron, damit das Umstellen kein Umbau wird
- Zu den drei Next.js-16-Stellen jeweils in der mitgelieferten Dokumentation unter `node_modules/next/dist/docs/` nachgesehen statt in Anleitungen im Netz, weil die sich auf Version 15 beziehen. `searchParams` und `params` werden `await`-et, der Formularzustand kommt über `useActionState` aus `react`, und die Inventarnummer geht als verstecktes Feld ins Formular. Die Begründung steht jeweils als Kommentar an der Stelle im Code

**Lessons Learned**

- **Ein Sprintende braucht einen Termin, an dem wir es selbst feststellen**, auch wenn kein Review von außen stattfindet. Sonst läuft die Arbeit weiter und niemand zieht einen Strich
- Unfertige Arbeit geht nach Scrum in den nächsten Sprint. Sie wird nicht gelöscht und nicht als erledigt gezählt
- **Arbeit ohne Ticket ist auf dem Board nicht vorhanden**, egal wie viel sie war. Das trifft Scrum-Master- und Dokumentationsarbeit besonders, weil sie nie aus einer User Story kommt
- Die Richtung der Abhängigkeit entscheidet, ob ein Wechsel ein Umbau ist. Wenn die Fachlogik sagt, **was** sie braucht, und der Speicher sich danach richtet, kostet der Wechsel eine Zeile. Das ist Dependency Inversion, und es ist die Stelle, an der der geforderte objektorientierte Ansatz einen echten Zweck hat
- Eine Schnittstelle muss **von Anfang an asynchron** sein, auch wenn die erste Umsetzung das nicht braucht. Synchron gebaut müsste beim Wechsel jeder Aufrufer mitgeändert werden, und genau das wollte man vermeiden
- **ISO 9241-110 heißt seit 2020 „Interaktionsprinzipien"** und hat sieben Prinzipien. Die Fassung von 2006 hieß „Grundsätze der Dialoggestaltung", und die Begriffe Lernförderlichkeit, Fehlertoleranz und Individualisierbarkeit gibt es nicht mehr. Wer sie nennt, zitiert eine zurückgezogene Ausgabe
- Eine Norm wird prüfbar, indem man sie **einmal** in eine Liste übersetzt, nicht indem man sie je Item neu auslegt. Die WCAG-Erfolgskriterien sind dafür der Aufhänger, weil sie enger und messbar formuliert sind
- Ein Fehler, der nach einem Neuladen auftritt, ist oft keiner: Browser helfen und stellen Formularwerte wieder her. Wer den Zustand in die URL legt, muss ihnen das abgewöhnen
- Software prüfen heißt, auch die unangenehmen Fälle auszulösen. Den Fehler mit den verlorenen Eingaben habe ich nur gefunden, weil ich eine Ablehnung absichtlich erzeugt habe
- **Bei einer frischen Hauptversion ist die mitgelieferte Dokumentation die verlässlichere Quelle als Anleitungen im Netz.** Die Umstellung von Next.js 15 auf 16 betrifft genau die Stellen, die in jedem Beispiel vorkommen, also Seitenparameter und Formularzustand. Ich habe die Zeit nicht beim Tippen verloren, sondern beim Suchen in Material, das sich auf die Vorversion bezog
- Eine Änderung, die vorher nur eine Warnung war, wird in der nächsten Hauptversion zum Fehler. Das gilt hier für den synchronen Zugriff auf `searchParams`

---

## 2026-10-01 · Donnerstag

**Tätigkeit**

- Board gegen den Sprintplan geprüft: Sprint 1 war seit dem 30.09. abgelaufen
- Die offenen Begründungen zu #40 (Client-Technologie) und #41 (Programmiersprache) im Team erarbeitet und in die ADRs eingetragen
- Styling-Entscheidung getroffen: **Tailwind CSS**, dazu Design-Tokens in `app/globals.css` und „nur lokaler Zustand" festgelegt
- Issue #55 für die Debian-Begründung angelegt und Laurin zugewiesen, weil er die Analyse gemacht hat und den Server einrichtet
- Commit-Typ `chore` in `CONTRIBUTING.md` aufgenommen
- Next.js-Projekt mit TypeScript, Tailwind und App Router angelegt
- Vier Pull Requests nach `staging` gemergt und dabei zwei Konflikte aufgelöst
- Nico Rückmeldung zur Doku-Ablage gegeben

**Problem**

- Als Begründung für React hatte ich „geringere Lernkurve" genannt. Das Kriterium in unserer Tabelle heißt **Lernzuwachs**, und dort gewinnt Angular mit 5 gegen 4
- Für TypeScript hatte ich Typsicherheit und Objektorientierung angeführt. Bei **beiden verliert TypeScript gegen C#** (4 gegen 5), und beide sind die höchstgewichteten Kriterien der Tabelle
- Beim Auflösen von zwei Merge-Konflikten sind zwei Stellen auf den Stand vor dem 25.09. zurückgefallen: in `TECHSTACK.md` stand beim Betriebssystem wieder 540, im ADR-Index wieder „die Abweichung ist noch nicht begründet"
- Nico hatte die Referenzarchitektur in der `README.md` verändert (caddy ergänzt, Container-Liste verkürzt) und in ADR 0002 eine Entscheidung behauptet, die noch nicht gefallen ist („#12 ist entschieden")
- Für das Projektgerüst passte keiner unserer vier Commit-Typen

**Lösung**

- Beide Argumentationen durch die tragfähigen ersetzt: bei React die **eigene Serverschicht** (trägt 0,60 der 0,75 Abstand) und die **Anlaufzeit** (0,30), bei TypeScript die **Web-Eignung**, weil C# und C++ dort je einen Punkt bekommen
- In ADR 0004 eine Warnung eingebaut, die Lernzuwachs und Lernkurve auseinanderhält, damit der Fehler nicht zurückkommt
- In beiden ADRs den Abstand Kriterium für Kriterium aufgeschlüsselt und festgehalten, wo die eigene Wahl verliert
- Die Rückschritte in `TECHSTACK.md` und im ADR-Index repariert
- Nico die Ablageregeln weitergegeben, er bessert selbst nach. Wir prüfen in den Tagen danach
- `chore` als fünften Commit-Typ aufgenommen, mit Tabelle und einem Absatz dazu, wann eine `Co-Authored-By`-Zeile gesetzt wird und wann nicht

**Lessons Learned**

- **Ein Argument muss zur eigenen Tabelle passen.** Zweimal am selben Tag hatte ich Kriterien als Begründung genannt, bei denen unsere Wahl verliert. Das wäre im Fachgespräch die erste Rückfrage gewesen
- Der Abstand zwischen zwei Optionen lässt sich als Gewicht mal Bewertungsdifferenz **Kriterium für Kriterium aufschlüsseln**. Erst danach weiß man, worauf die Entscheidung wirklich steht. Bei React sind es zwei von sieben Kriterien
- **Lernzuwachs ist nicht Lernkurve.** Ein hoher Lernzuwachs ist nach der Aufgabenstellung erwünscht, weil wir Technologien nutzen sollen, die wir noch nicht gut können
- Eine Nutzwertanalyse kann rechnerisch stimmen und trotzdem falsch begründet werden. Die Zahlen prüfen reicht nicht, die Begründung muss zu ihnen passen
- Beim Auflösen eines Merge-Konflikts muss man prüfen, **welche Seite neuer ist**. Beide Rückschritte standen drei Zeilen neben ihrem eigenen Widerspruch
- Ablage: die `README.md` beschreibt das Projekt und die Vorgabe, `docs/TECHSTACK.md` unsere Entscheidungen, die ADRs begründen sie. Wer über die eigene Wahl schreibt und in der README landet, ist in der falschen Datei
- **Zitate aus der Aufgabenstellung darf man nicht verbessern.** Ein Abschnitt, der die Vorlage der Lehrkräfte wiedergibt, muss sie wiedergeben, auch wenn uns eine Option fehlt. Zusätzliche Kandidaten gehören in den eigenen ADR
- Tailwind bewusst gewählt, obwohl CSS für mich der einfachere Weg wäre. Die Aufgabenstellung verlangt Unbekanntes, und wenn sich Tailwind hier als falsche Wahl erweist, ist genau das ein vorzeigbares Ergebnis

---

## 2026-09-25 · Freitag

**Tätigkeit**

- Git-Arbeitsweise mit dem Team festgelegt und in `CONTRIBUTING.md` eingetragen: Feature-Branch von `staging`, Pull Request zurück nach `staging`
- Die offenen Entscheidungen #39, #40 und #41 im Team durchgesprochen und moderiert
- Nutzwertanalyse zur Programmiersprache korrigiert und neu gerechnet
- ADR 0001 zur Linux-Distribution abgeschlossen: Entscheidung, Begründung der Abweichung, Konsequenzen
- Zwei Annahmen der Linux-Analyse gegen externe Quellen geprüft
- Ordner `docs/ki/prompts` für den Nachweis der KI-Nutzung angelegt (#48)
- Zehn nachgetragene Tickets #39 bis #48 aufs Board gehängt und die Felder gesetzt
- #39 geschlossen und auf `Done`, #45 mir zugewiesen, #42 an Nico, #43 an Laurin

**Problem**

- In der Nutzwertanalyse zur Sprache summierten die Gewichte auf 1,10 statt 1,00, dadurch lagen Nutzwerte über der Skalenobergrenze
- JavaScript hatte bei „Typen aus dem Datenbankschema ableitbar" die Höchstpunktzahl, obwohl es Typen gar nicht kennt. Genau dieser Posten hob es auf Platz 2
- Unsere Begründung für Debian stützte sich auf Vorkenntnisse im Team. Die eigene Tabelle bewertete Ubuntu bei genau diesem Kriterium aber besser
- Die Nutzwertanalyse gewinnt Ubuntu 26.04, entschieden ist Debian 13, und der Server läuft bereits darauf
- Der wörtliche Chatverlauf mit der KI enthält Arbeitsnotizen über die Lehrkräfte. Das Repository ist öffentlich
- Seit dieser Woche arbeiten vier weitere Personen am selben Repository, vorher nur ich

**Lösung**

- Gewicht von „Passt zur Client-Technologie" von 0,20 auf 0,10 gesenkt, weil es sich inhaltlich mit „Eignung für Weboberflächen" überschneidet. Summe jetzt 1,00
- JavaScript bekommt bei den Typen 1 Punkt statt 5. Erwogen war 0, verworfen, weil die Skala bei 1 beginnt. Neue Rangfolge: TypeScript 4,45, C# 3,70, JavaScript 3,25, C++ 2,80
- Die Bewertung „Vorkenntnisse im Team" war vertauscht und ist korrigiert. Die Entscheidung für Debian steht jetzt auf zwei Gründen: wir kennen Debian besser, und ein Wechsel würde Sprintzeit kosten, die gegen den Abgabetermin nicht da ist
- Ins ADR einen Abschnitt geschrieben, **was die Begründung nicht behauptet**: Debian gewinnt kein einziges Kriterium der Tabelle
- Zwei Annahmen extern geprüft, beide bestätigt: STRATO bietet Ubuntu 26.04 nur für eine Serverklasse, Debian 13 breiter. Ubuntu ist auf Webservern tatsächlich verbreiteter als Debian (15,1 % gegen 5,8 %)
- Prompts werden sinngemäß und geordnet dokumentiert, nicht wörtlich. Die Rohprotokolle bleiben lokal und sind auf Nachfrage vorzeigbar
- Branch-Regeln und die Pflicht, vor jedem Abzweigen zu fetchen, in `CONTRIBUTING.md` festgeschrieben

**Lessons Learned**

- Eine Gewichtung nachträglich zu verschieben, bis das gewünschte Ergebnis herauskommt, ist der auffälligste Fehler in einer Nutzwertanalyse. Damit Debian allein über „Vorkenntnisse" gewinnt, hätte das Kriterium von 5 auf 45 Punkte steigen müssen und wäre damit das schwerste von allen geworden. Das hält keiner Rückfrage stand
- Ein Argument muss zur eigenen Tabelle passen. Steht dort das Gegenteil, ist entweder das Argument falsch oder die Bewertung. Bei uns war es die Bewertung
- Von der Rangfolge abzuweichen ist erlaubt, muss aber **als Abweichung** dastehen und nicht als Rechenergebnis getarnt werden
- Aufzuschreiben, was die eigene Begründung **nicht** behauptet, nimmt der ersten Rückfrage im Review die Spitze
- Annahmen in einer Nutzwertanalyse lassen sich nachprüfen. Beide Prüfungen haben unsere Zahlen bestätigt, und ein geprüfter Wert trägt weiter als ein ungeprüfter
- Eine Skala von 1 bis 5 hat keine 0. Was eine Option grundsätzlich nicht erfüllen kann, bekommt den kleinsten Wert der Skala, nicht einen Wert außerhalb
- Nachweis der KI-Nutzung heißt nachvollziehbare Dokumentation, nicht Mitschnitt. Was in ein öffentliches Repository kommt, entscheidet man bewusst
- Sobald mehr als eine Person am Repository arbeitet, gehört vor jede Änderung ein `git fetch`. Sonst zweigt man von einem alten Stand ab und baut sich den Konflikt selbst

---

## 2026-09-24 · Donnerstag

**Tätigkeit**

- README überarbeitet nach dem ersten Gespräch mit den Lehrkräften
- Technologie-Stack als eigene Übersicht sichtbar gemacht (`docs/TECHSTACK.md`): was entschieden ist, womit begründet, was noch offen ist
- Aufgabenstellung, Projektregeln und Lerntagebuch-Vorlage ins Repo aufgenommen
- Ticket #4 in #4 und #32 aufgeteilt, weil die Projektregeln genau eine Person je Userstory verlangen
- Lerntagebuch angelegt und die zurückliegenden Schultage nachgetragen
- Oberflächen-Konventionen als Entwurf festgelegt: Styling- und React-Muster mit Begründung
- Bündelungsfach-Abdeckung über alle 20 Items ausgezählt
- Backlog darauf geprüft, zu welchen Themen noch gar kein Issue existiert
- Zehn Tickets angelegt (#39 bis #48) und aufs Board gehängt
- Branch-Schutz auf `main` nachgemessen und die Doku richtiggestellt

**Problem**

- Im Gespräch wurde gesagt, T-Shirt-Größen seien nach Scrum dasselbe wie Story Points
- #4 hatte zwei Personen zugewiesen, die Projektregeln verlangen genau eine je Userstory
- Die Lehrkräfte wollen im Review nach den verwendeten React- und Styling-Mustern fragen. Wer die beim Programmieren nebenbei wählt, kann sie hinterher nicht begründen
- Im Backlog gibt es nur ein Item im Bündelungsfach GID
- Die Projektregeln verlangen das Logbuch als Word-Datei in Loop, nicht als Markdown in Git
- Für drei bereits gefallene Entscheidungen (Linux-Distribution, Client-Technologie, Programmiersprache) gab es kein Issue. Die Lehrkräfte hatten zu Recht gefragt, was man denn auf `Done` schieben könne
- In der Doku stand, direkter Push auf `main` sei geblockt. Das stimmt nicht
- Sechs fachliche Themen der Aufgabenstellung kommen im Backlog gar nicht vor: Abrechnung, Shop, Marketing, DSGVO, Bestellhistorie und wartungsrelevante Bauteile
- Für die Datenmodell-Arbeit gab es immer noch kein Ticket, obwohl sie sieben andere Items blockiert

**Lösung**

- #4 in zwei gleichlautende Tickets aufgeteilt, mit Anleitung zur Absprache: beide streichen durch, was der andere übernimmt
- Die Regeln aus den Projektregeln im Repo festgehalten, damit sie nicht wieder untergehen
- Oberflächen-Konventionen **vor** dem Programmieren festgelegt, mit einem Abschnitt „Fragen, die im Review kommen" samt Verweis auf die Antwort
- GID-Abdeckung und die Loop-Frage beim nächsten Termin ansprechen. Vermutlich klärt sich GID von selbst, sobald die fehlenden Userstories zu Abrechnung, Shop und Marketing geschrieben sind. Dort liegen die kaufmännischen Themen
- Zehn Tickets angelegt: sechs Entscheidungen (#39 bis #44) und vier eigene Arbeitspakete (#45 bis #48). Bei den drei schon gefallenen Entscheidungen steht im Ticket, wann die Entscheidung fiel und dass der ADR vorliegt
- Branch-Schutz praktisch geprüft statt nur behauptet: PR mit einer Freigabe ist gesetzt, `enforce_admins` ist aus. Als Admin geht ein direkter Push durch, GitHub meldet dabei `Bypassed rule violations`
- CONTRIBUTING.md um eine Tabelle ergänzt, die Regel für Regel zeigt, was gilt und für wen. Wie wir tatsächlich mit Git arbeiten, legen wir am 25.09. im Team fest
- Die sechs fachlichen Stories bewusst **nicht** angelegt. Das sind User Stories, die schreibt das Team, und sie hängen an der GID-Frage

**Lessons Learned**

- Scrum schreibt **kein** Schätzverfahren vor. Der Scrum Guide nennt nur das Attribut „size" und sagt, dass die Developers schätzen. Insofern sind T-Shirt-Größen und Story Points gleichermaßen „nach Scrum"
- **Aber:** die T-Shirt-Größen der Aufgabenstellung sind in Stunden definiert (XS 1-2, S 4, M 8, L 16, XL über 16). Damit sind sie eine absolute Zeitschätzung. Story Points sind ausdrücklich keine Zeit, sondern relative Größe aus Komplexität, Aufwand und Unsicherheit
- Story Points sind addierbar und ergeben Velocity. `S + M + L` hat keine Summe. Wer mit T-Shirt-Größen prognostizieren will, muss sie erst in Zahlen übersetzen
- Die Skala 1, 2, 3, 5, 8, 13 trägt Unsicherheit: die Abstände werden absichtlich größer, weil große Aufgaben sich nicht genau schätzen lassen. `L = 16 h` ist genau das Doppelte von `M = 8 h` und behauptet damit eine Genauigkeit, die es nicht gibt
- Der eigentliche Einwand ist nicht die Einheit, sondern **wer geschätzt hat**: die T-Shirt-Größen kommen von den Lehrkräften, nach Scrum schätzen die Developers, die die Arbeit machen
- Projektregeln genau lesen lohnt sich. Mehrere Regeln mit Folgen für Board und Noten waren vorher nicht bekannt
- ADR heißt *Architecture Decision Record*: eine Datei pro Entscheidung mit Kontext, Optionen, Begründung und Konsequenzen. Der Sinn ist, dass Wochen später noch nachvollziehbar ist, **warum** etwas so ist
- Eine Entscheidung ohne Ticket ist auf dem Board unsichtbar und damit nicht bewertbar. Der ADR allein reicht nicht, weil ihn im Review niemand sieht
- Ein Ticket nachträglich anzulegen ist in Ordnung, solange im Text steht, wann die Entscheidung wirklich fiel. Sonst sieht es aus wie rückwärts erfundener Prozess
- Branch-Schutz mit ausgeschaltetem *Include administrators* heißt nicht, dass keine Regel da wäre. Sie gilt für alle außer Admins, und GitHub protokolliert jeden Bypass
- Doku, die einen technischen Zustand behauptet, muss nachgemessen werden. Ein Satz, den niemand geprüft hat, fällt spätestens im Review auf
- Zuerst das, was andere blockiert: das Datenmodell hängt vor #1, #2, #6, #7, #8, #9 und #20

---

## 2026-09-18 · Freitag

**Tätigkeit**

- Nutzwertanalysen zu Framework und Sprache selbst in Excel erstellt, drei Blätter: Framework-Ausschluss, Framework, Sprache
- Ausschlusskriterien **vor** der Bewertung angewendet, statt alles über die Gewichtung zu regeln
- Daraus die Architekturentscheidungen ADR 0004 (Client-Technologie) und ADR 0010 (Programmiersprache)
- Nutzwertanalyse zur Linux-Distribution nach Markdown überführt (ADR 0001)
- Entschieden: Supabase selbst gehostet auf der Strato-VM statt als Cloud-Dienst
- KI-erstelltes Material von der Teamarbeit getrennt

**Problem**

- Eigene Tabelle, Blatt Sprache: die Gewichte summieren auf **1,10 statt 1,00**. Dadurch Nutzwerte über 5 bei einer Skala von 1 bis 5
- JavaScript hatte bei „Typen aus dem Datenbankschema ableitbar" **5 Punkte**, obwohl JavaScript keine Typen hat. Genau dieser Posten hob es auf Platz 2
- Im Blatt Framework-Ausschluss stand „Client-Server-Architektur möglich" zweimal, die zweite Zeile meint vermutlich den objektorientierten Ansatz
- In ADR 0001 gewinnt die Analyse **Ubuntu 26.04 mit 630 Punkten**, entschieden wurde **Debian 13 mit 540**, ohne dass die Abweichung begründet ist

**Lösung**

- Fehler in den ADRs unter „Anmerkungen zur Vorlage" benannt, statt sie stillschweigend zu korrigieren. Die Zahlen bleiben meine
- Normierte Werte gegenübergestellt: TypeScript 4,50 · JavaScript 3,77 · C# 3,45 · C++ 2,64. Die Rangfolge ändert sich durch das Normieren nicht
- Korrektur der Tabelle und die Begründung für Debian sind noch offen

**Lessons Learned**

- Gewichte müssen auf 1,00 summieren, sonst ist der Nutzwert nicht interpretierbar. Ein Wert über der Skalenobergrenze fällt sofort auf
- Ein Kriterium, das eine Option grundsätzlich **nicht erfüllen kann**, bekommt 1 Punkt. Nicht dieselbe Punktzahl wie der Sieger
- „Die höchste Punktzahl allein ist keine Begründung" ist keine Floskel: wer vom Sieger abweicht, muss das schriftlich begründen
- Ausschlusskriterien vor der Bewertung sind stärker als Gewichtung allein. Was eine Pflichtvorgabe reißt, fällt unabhängig von der Punktzahl heraus
- Eine glaubwürdige Nutzwertanalyse ist die, in der die eigene Wahl **nicht** überall vorne liegt. C++ ist bei Typsicherheit und Objektorientierung besser als TypeScript und verliert nur an der Web-Eignung. Das stehen zu lassen trägt weiter, als es glattzubügeln

---

## 2026-09-17 · Donnerstag: Sprint-1-Planning

**Tätigkeit**

- Sprint 1 moderieren
- Sprintlänge auf 2 Wochen und sechs Sprints festgesetzt
- Tech Stack entschieden: React (next.js), typescript, supabase, debian 13
- Prioritäten, Zuweisungen und erste Schätzungen auf dem Board gesetzt
- ERD im Team besprochen
- Kapazität gerechnet: viert Schultage je Sprint
- 13 Oberflächen Entwürfe #1, #2, #8
- ISO-9241-Bbezug in #1 zurückgeschrieben

**Problem**

- 2 Wöchige Sprint hat nur 4 Schultage und einer geht für Review, Retor und Planning drauf
- Das Kriterium "Barrierefrei gemäß ISO 9241" ist nicht prüfbar, war aber durch zwei konkrete Kriterien ersetzt worden
- Für die Arbeit am Datenmodell gibt es kein Ticket

**Lösung**

- Kapazität mit den echten Schulzeiten gerechnet statt geschätzt
- Normbezug wieder in #1 aufgenommen, zeigt jetzt auf eine noch zu erstllende Barrierefreiheits-Checkliste. Die Zwei konkreten Kriterien daneben stehen
- Datenmodel Ticket noch offen

**Lessons Learned**

- Was der Scrum Master macht und was nicht: ***moderieren, nicht verteilen*** 

- Ein nicht prüfbares Kriterium darf man nichts ersetzt, wenn es eine Pflichtvorgabe bennent. Prüfbarkeit ***und*** Nachvollziehbarkeit sind beides nötig
- DOM und ARIA: Hilfstechnik liest den Dokumentenbaum, nicht den Bildschirm

---

## 2026-09-11 · Freitag: Projektstart

**Tätigkeit**

- Repository aufgesetz
- Git Hub Board
- 15 User Storys angehangen
- Backlog gegen Scrum Guids
- ERD + Nutzwerkanalyse
- Milestones und Sprints

**Problem**

- Neun der 15 Items waren keine User Storys

**Lösung**

- Die neue technischen Items auf "Task" umgestellt
- Board auf eigenes Schema umgestellt

**Lessons Learned**

- Woran erkennt man, ob etwas eine UserStory ist? Die Rolle im "Als ..." muss das Produkt benutzten, nicht es bauen
- Ein Akzeptanzkriterium muss prüfbar sein
- Änderung an fremden Vorgaben muss man dokumentieren, nicht nur machen

---

## Vorlage zum Kopieren

```markdown
## JJJJ-MM-TT · Wochentag

**Tätigkeit**

**Problem**

**Lösung**

**Lessons Learned**
```
