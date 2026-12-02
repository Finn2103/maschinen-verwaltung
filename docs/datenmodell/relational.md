# Relationales Modell

Vom ERD ([`ERD-Maschinenverwaltung.drawio`](ERD-Maschinenverwaltung.drawio)) zu den
Tabellen in [`schema.sql`](schema.sql). Dieses Dokument zeigt, **wie** jede Tabelle aus dem
ERD entsteht und **warum** das Ergebnis in 3. Normalform ist.

- **Stand:** Entwurf vom 11.11.2026 zu #45, auf Grundlage der ERD-Entscheidungen aus #73
  (seit dem 18.11. von allen abgenommen) und Finns Antworten vom 09.11. und 11.11. (alle in
  [`docs/scrum/entscheidungen.md`](../scrum/entscheidungen.md)). Nachtrag 12.11. für #2:
  Baujahr und Wartungsintervall der Maschine (Antwort 36, siehe 4.6). Nachtrag 16.11. für
  #99: Benutzer, Rolle, Recht, Einstellung, Storno an der Ausleihe und Protokoll nach der
  Rollenmatrix vom 16.11. ([`rollen-und-rechte.md`](../rollen-und-rechte.md), siehe 4.7 bis
  4.10). Nachtrag 30.11. für #121 (Teil Schema): nur Trigger schreiben ins Protokoll, kein
  `TRUNCATE` auf Protokoll und Belegen, Relation `zugriff_abgelehnt`, Rechte der
  Datenbank-API (siehe 4.3 und 4.10 bis 4.12).
- **Geprüft:** `schema.sql` läuft fehlerfrei auf einer leeren PostgreSQL 17,
  `schema-pruefen.sql` prüft jede Zusicherung unten mit einem Fall. Aufruf:
  [`schema-pruefen.ps1`](schema-pruefen.ps1).

**Schreibweise:** `Relation(`**Primärschlüssel**`, ↑Fremdschlüssel, Attribut)`. Ein
Fremdschlüssel heißt wie der Schlüssel, auf den er zeigt. Namen nach ERD-Entscheidung 8:
Deutsch, kleingeschrieben, Einzahl; „nr.“ aus dem ERD wird „nummer“, Umlaute werden
ae/oe/ue.

---

## 1 Die Regeln der Überführung

| ERD | wird zu | Beispiel hier |
| --- | --- | --- |
| Entität | Relation, Schlüsselattribut wird Primärschlüssel | Kunde → `kunde(`**kundennummer**`, …)` |
| Beziehung 1 : N | Fremdschlüssel auf der N-Seite | Kunde 1 tätigt N Ausleihe → `ausleihe.↑kundennummer` |
| Beziehung M : N | eigene Relation, beide Fremdschlüssel zusammen sind der Primärschlüssel, Beziehungsattribute kommen mit | Bestellung enthält Verbrauchsmaterial → `bestellposition` mit `menge` |
| Beziehung 1 : 1, auf beiden Seiten freiwillig | Fremdschlüssel auf einer Seite, eindeutig, leer erlaubt | Benutzer gehört zu Kunde → `benutzer.↑kundennummer` (UNIQUE) |
| schwache Entität | Primärschlüssel aus dem Schlüssel der starken Entität und dem partiellen Schlüssel | Rechnungsposition → **rechnungsnummer, positionsnummer** |
| rekursive Beziehung 1 : 1 | Fremdschlüssel auf die eigene Relation, eindeutig | Rechnung storniert Rechnung → `rechnung.↑storniert_rechnungsnummer` (UNIQUE) |
| zwei sich ausschließende N : 1 | zwei Fremdschlüssel, eine Bedingung „genau einer gesetzt“ | Rechnungsposition betrifft Ausleihe **oder** berechnet Bestellung |

---

## 2 Das Ergebnis: 25 Relationen

**Kunde und Ausleihe**

- `kunde(`**kundennummer**`, name, strasse, plz, ort, email, telefon)`
- `ausleihe(`**ausleihnummer**`, ↑kundennummer, ↑inventarnummer, von, bis, status, storniert_am, ↑storniert_von, stornogrund)`

**Benutzer, Rolle, Recht (#99, #121)**

- `rolle(`**rolle**`, bezeichnung)`
- `recht(`**recht**`, bezeichnung)`
- `rolle_recht(`**↑rolle, ↑recht**`, umfang)`
- `benutzer(`**benutzer_id**`, email, name, aktiv, ↑kundennummer, ↑rolle)`
- `einstellung(`**schluessel**`, wert, geaendert_am, ↑geaendert_von)`
- `protokoll(`**protokoll_id**`, zeitpunkt, ↑benutzer_id, objekt, objekt_id, feld, alt, neu)`
- `zugriff_abgelehnt(`**zugriff_abgelehnt_id**`, zeitpunkt, ↑benutzer_id, rolle, ziel, grund)` (#121)

**Maschine**

- `maschinentyp(`**typnummer**`, bezeichnung, kategorie, tagessatz)`
- `maschine(`**inventarnummer**`, ↑typnummer, seriennummer, baujahr, standort, betriebsstunden, wartungsintervall)`
- `messgroesse(`**messgroesse_id**`, bezeichnung, einheit)` (aus der Normalisierung, siehe 3.3)
- `messwert(`**messwert_id**`, ↑inventarnummer, ↑messgroesse_id, zeitpunkt, wert)`

**Bauteil und Wartung**

- `bauteiltyp(`**bauteiltyp_id**`, hersteller, teilenummer, bezeichnung)` (aus der Normalisierung, siehe 3.3)
- `bauteil(`**bauteil_id**`, ↑inventarnummer, ↑bauteiltyp_id, einbaudatum)`
- `wartung(`**wartungsnummer**`, ↑inventarnummer, datum, art)`
- `wartungsmassnahme(`**↑wartungsnummer, ↑bauteil_id**`, massnahme)`

**Verbrauchsmaterial und Bestellung**

- `verbrauchsmaterial(`**verbrauchsmaterial_id**`, bezeichnung, einheit, preis)`
- `passt_zu(`**↑verbrauchsmaterial_id, ↑typnummer**`)`
- `bestellung(`**bestell_id**`, ↑kundennummer, bestelldatum, lieferstatus)`
- `bestellposition(`**↑bestell_id, ↑verbrauchsmaterial_id**`, menge)`

**Abrechnung**

- `rechnung(`**rechnungsnummer**`, ↑kundennummer, rechnungsdatum, empfaenger_name, empfaenger_strasse, empfaenger_plz, empfaenger_ort, ↑storniert_rechnungsnummer, erfasst_am)`
- `rechnungsposition(`**↑rechnungsnummer, positionsnummer**`, bezeichnung, menge, einzelpreis, steuersatz, ↑ausleihnummer, ↑bestell_id)`
- `zahlung(`**zahlungs_id**`, ↑rechnungsnummer, betrag, zahldatum)`
- `nummernkreis(`**bezeichnung**`, letzte_nummer)` (technisch, siehe 4.2)

### Woher jede Relation kommt

| ERD | Relation | Bemerkung |
| --- | --- | --- |
| Kunde | `kunde` | Adresse in drei Spalten zerlegt (1. NF) |
| Ausleihe | `ausleihe` | Reservierung ist eine Ausleihe mit Status `reserviert` (ERD-Entscheidung 2) |
| tätigt (1 : N) | `ausleihe.kundennummer` | |
| umfasst (N : 1) | `ausleihe.inventarnummer` | eine Ausleihe, eine Maschine |
| Maschinentyp | `maschinentyp` | |
| Maschine | `maschine` | |
| ist vom Typ (N : 1) | `maschine.typnummer` | |
| Messwert | `messwert` + `messgroesse` | Einheit abgespalten (3. NF) |
| liefert (1 : N) | `messwert.inventarnummer` | |
| Bauteil | `bauteil` + `bauteiltyp` | Teiletyp abgespalten (3. NF, Antwort 7) |
| hat (1 : N) | `bauteil.inventarnummer` | |
| Wartung | `wartung` | |
| unterliegt (1 : N) | `wartung.inventarnummer` | |
| bearbeitet (M : N) | `wartungsmassnahme` | mit `massnahme` (Antwort 8) |
| Verbrauchsmaterial | `verbrauchsmaterial` | |
| passt zu (M : N) | `passt_zu` | kein Beziehungsattribut, deshalb kein besserer Name als die Beziehung |
| Bestellung | `bestellung` | |
| gibt auf (1 : N) | `bestellung.kundennummer` | |
| enthält (M : N) | `bestellposition` | mit `menge` |
| Rechnung | `rechnung` | Empfängeradresse in drei Spalten zerlegt (1. NF), bewusste Kopie aus `kunde` (3.4, Antwort 19) |
| erhält (1 : N) | `rechnung.kundennummer` | |
| storniert (1 : 1, rekursiv) | `rechnung.storniert_rechnungsnummer` | ERD-Entscheidung 6 |
| Rechnungsposition, besteht aus | `rechnungsposition` | schwache Entität |
| betrifft (N : 1) | `rechnungsposition.ausleihnummer` | genau eines von beiden (Antwort 10) |
| berechnet (N : 1) | `rechnungsposition.bestell_id` | genau eines von beiden (Antwort 10) |
| Zahlung, begleicht (N : 1) | `zahlung`, `zahlung.rechnungsnummer` | |
| Rolle | `rolle` | fünf Zeilen (F1, F2) |
| Recht | `recht` | eine Zeile je Aktion der Matrix, 26 |
| darf (M : N) | `rolle_recht` | mit `umfang` (`alle` oder `eigene`) |
| Benutzer | `benutzer` | eigene Relation, solange #43 offen ist (F13) |
| hat (N : 1) | `benutzer.rolle` | eine Rolle je Person (F7), deshalb keine Relation `benutzer_rolle` |
| gehört zu (1 : 1) | `benutzer.kundennummer` | eindeutig, auf beiden Seiten leer erlaubt (F14, #1) |
| storniert (1 : N) | `ausleihe.storniert_von` | dazu `storniert_am` und `stornogrund` an der Ausleihe |
| Einstellung, ändert (N : 1) | `einstellung`, `einstellung.geaendert_von` | Zeile `stornofrist_tage` (F8) |
| Protokolleintrag, verursacht (N : 1) | `protokoll`, `protokoll.benutzer_id` | `objekt`, `objekt_id` ohne Fremdschlüssel, siehe 4.10 |
| Abgelehnter Zugriff, versucht (N : 1) | `zugriff_abgelehnt`, `zugriff_abgelehnt.benutzer_id` | leer, wenn niemand angemeldet war; `rolle` ist eine Kopie (3.4), siehe 4.11 |

M : N-Relationen heißen nach dem, was eine Zeile ist, wenn es dafür ein Wort gibt
(Bestellposition, Wartungsmaßnahme), sonst nach den beiden Relationen (`rolle_recht`) oder
nach der Beziehung (`passt_zu`).

---

## 3 Normalisierung

### 3.1 Erste Normalform: nur atomare Werte

| Was | Vorher | Nachher |
| --- | --- | --- |
| Adresse des Kunden | ein Attribut „Adresse“ im ERD | `strasse`, `plz`, `ort`. Die Hausnummer bleibt in `strasse`, weil niemand nach ihr sucht |
| Empfängeradresse der Rechnung | ein Attribut „Empfängeradresse“ im ERD | `empfaenger_strasse`, `empfaenger_plz`, `empfaenger_ort`, zerlegt wie beim Kunden |
| Zeitraum der Ausleihe | „von – bis“ als eine Angabe | `von` und `bis` als `date` (ERD-Entscheidung 3) |
| Inhalt einer Bestellung | mehrere Materialien in einer Bestellung | eine Zeile je Material in `bestellposition` |

### 3.2 Zweite Normalform: kein Attribut hängt nur an einem Teil des Schlüssels

Betrifft nur Relationen mit zusammengesetztem Schlüssel:

| Relation | Schlüssel | Nichtschlüssel-Attribute | Hängt am ganzen Schlüssel? |
| --- | --- | --- | --- |
| `rechnungsposition` | rechnungsnummer, positionsnummer | bezeichnung, menge, einzelpreis, steuersatz, ausleihnummer, bestell_id | ja, alles beschreibt die eine Position, nicht die Rechnung |
| `bestellposition` | bestell_id, verbrauchsmaterial_id | menge | ja |
| `wartungsmassnahme` | wartungsnummer, bauteil_id | massnahme | ja |
| `passt_zu` | verbrauchsmaterial_id, typnummer | keine | trivial erfüllt |
| `rolle_recht` | rolle, recht | umfang | ja: der Kunde hat `ausleihe.sehen` mit `eigene`, aber `maschine.suchen` mit `alle`. Der Umfang hängt also weder an der Rolle allein noch am Recht allein |

**Was deshalb bewusst fehlt:** `wartungsmassnahme` hat keine Spalte `inventarnummer`.
Damit ließe sich in der Datenbank prüfen, dass Wartung und Bauteil zur selben Maschine
gehören. Die Maschine hängt aber allein an `wartungsnummer`, also nur an einem Teil des
Schlüssels, und das verletzt die 2. NF. Diese Prüfung macht die Anwendung (siehe 4.13).

### 3.3 Dritte Normalform: keine transitiven Abhängigkeiten

Gesucht: ein Nichtschlüssel-Attribut, das von einem anderen Nichtschlüssel-Attribut
abhängt. Zwei Fälle stehen so im ERD und werden hier aufgelöst.

**Bauteil (Antwort 7 vom 09.11.).** Im ERD hat das Bauteil Hersteller, Teilenummer und
Bezeichnung. Die Bezeichnung hängt aber an Hersteller und Teilenummer, nicht am Exemplar:

```
bauteil_id → (hersteller, teilenummer) → bezeichnung
```

Jeder Hydraulikfilter desselben Typs würde Hersteller und Bezeichnung wiederholen, und eine
Korrektur der Bezeichnung müsste jedes Exemplar treffen. Deshalb `bauteiltyp`. Das
**Exemplar** bleibt eine eigene Relation, weil #3 den Verschleiß je Exemplar braucht
(Einbaudatum, Wartungen). Teilenummern sind nur je Hersteller eindeutig, deshalb hat
`bauteiltyp` einen eigenen Schlüssel und `UNIQUE (hersteller, teilenummer)`.

**Messwert.** Im ERD hat der Messwert Messgröße und Einheit. Die Einheit folgt aus der
Messgröße (Öltemperatur ist immer °C):

```
messwert_id → messgroesse → einheit
```

Deshalb `messgroesse`. Bei vielen Messwerten (ERD-Entscheidung 7) spart das zusätzlich
Platz.

**Geprüft und kein Verstoß:**

| Verdacht | Warum kein Verstoß |
| --- | --- |
| `kunde`: plz → ort | Keine funktionale Abhängigkeit. Eine Postleitzahl kann mehrere Orte abdecken und ein Ort mehrere Postleitzahlen haben |
| `maschine`: Bezeichnung und Kategorie | stehen nicht in `maschine`, sondern schon im ERD am Maschinentyp |
| `maschinentyp`: kategorie | Die Kategorie bestimmt kein weiteres Attribut. Eine eigene Relation würde nichts auflösen |
| `ausleihe`: kundennummer und inventarnummer | Fremdschlüssel, hängen an der Ausleihe |
| `ausleihe`: storniert_am, storniert_von, stornogrund | beschreiben den einen Storno der einen Ausleihe. Eine eigene Relation „Storno“ hätte denselben Schlüssel (`ausleihnummer`) und wäre nur eine 1 : 1-Abspaltung |
| `benutzer`: rolle und die Bezeichnung der Rolle | die Bezeichnung steht nicht in `benutzer`, sondern in `rolle`. Sonst hinge sie transitiv an `benutzer_id → rolle → bezeichnung` |
| `benutzer`: email → name | `email` ist ein zweiter Schlüsselkandidat (eindeutig). Hängt etwas an einem Schlüsselkandidaten, ist das keine transitive Abhängigkeit |
| `protokoll`: gleicher Zeitpunkt und Benutzer in mehreren Zeilen | Eine Änderung an drei Feldern gibt drei Zeilen mit gleichem Zeitpunkt und Benutzer. Es gibt aber kein Attribut „Änderung“, von dem beides abhinge, also keine transitive Abhängigkeit. Die Alternative wäre `aenderung` plus `aenderungsfeld`; eine Zeile je Feld entspricht `lib/protokoll.ts` und hält „Verlauf eines Feldes“ zu einer einfachen Abfrage |
| `einstellung`: wert als Text | Keine Frage der Normalform, sondern des Typs: Text passt für jede künftige Einstellung, was gültig ist, prüft je Schlüssel ein `CHECK` (4.9) |

### 3.4 Bewusste Kopien sind keine Redundanz

`rechnungsposition` enthält `bezeichnung`, `einzelpreis` und `steuersatz`, obwohl
Bezeichnung und Preis auch in `maschinentyp` oder `verbrauchsmaterial` stehen. Das sieht
wie ein Verstoß aus, ist aber keiner, weil es **verschiedene Fakten** sind:

- `maschinentyp.tagessatz` ist der **heutige** Preis und darf sich ändern.
- `rechnungsposition.einzelpreis` ist der Preis, **zu dem abgerechnet wurde**. Er hängt an
  der Position und ändert sich nie.

ERD-Entscheidungen 4 und 5: Eine Rechnung von 2026 muss 2029 denselben Betrag ergeben
(GoBD). Würde die Rechnung den Preis zur Laufzeit aus den Stammdaten lesen, änderte jede
Preiserhöhung alte Rechnungen. Der Steuersatz steht an der Position, damit eine Rechnung
gemischte Sätze haben kann.

**Empfänger (Antwort 19 vom 11.11.).** Dasselbe gilt für `rechnung.empfaenger_name`,
`empfaenger_strasse`, `empfaenger_plz` und `empfaenger_ort`:

- `kunde.strasse` ist die **heutige** Anschrift und ändert sich beim Umzug.
- `rechnung.empfaenger_strasse` ist die Anschrift, **an die die Rechnung ausgestellt
  wurde**. Sie hängt an der Rechnung und ändert sich nie.

Deshalb gilt auch nicht `kundennummer → empfaenger_strasse`: Zwei Rechnungen desselben
Kunden können verschiedene Anschriften tragen, eine vor und eine nach dem Umzug. Ohne diese
funktionale Abhängigkeit gibt es keine transitive, die 3. NF ist erfüllt.

Warum kopiert und nicht gelesen:

- § 14 Abs. 4 Nr. 1 UStG verlangt den vollständigen Namen und die vollständige Anschrift
  des Leistungsempfängers auf der Rechnung, § 14b UStG ein unversehrtes Doppel über die
  ganze Aufbewahrungsfrist.
- GoBD Rz. 59, Beispiel 4: Wird eine Rechnung aus den **aktuellen** Stammdaten neu
  erzeugt und der Kunde hat sich inzwischen geändert, stimmt sie nicht mehr mit dem
  Original überein. Genau das wäre die Rechnung, die die Anschrift aus `kunde` liest.
- Die Alternative nach GoBD Rz. 76 und 111 wäre eine Adresshistorie mit „gültig ab“ in
  einer eigenen Tabelle, und jede Abfrage bräuchte dann das Rechnungsdatum. Vier Spalten
  sind weniger Aufwand.
- So machen es auch ERP-Systeme: Business Central speichert Name und Anschrift des
  Rechnungsempfängers im Kopf der gebuchten Rechnung (Tabelle „Sales Invoice Header“),
  ERPNext behält an gebuchten Belegen den Adresstext.

Quellen mit Links: [`docs/scrum/entscheidungen.md`](../scrum/entscheidungen.md), Abschnitt
„Empfänger auf der Rechnung“. Wie die Datenbank die Kopie sicherstellt: 4.5.

**Rolle beim abgelehnten Zugriff (#121).** `zugriff_abgelehnt` hat neben `benutzer_id` eine
Spalte `rolle`, obwohl die Rolle auch in `benutzer` steht:

- `benutzer.rolle` ist die **heutige** Rolle und ändert sich, wenn Owner oder Admin eine
  andere zuweisen (#122).
- `zugriff_abgelehnt.rolle` ist die Rolle, **mit der** der Zugriff abgelehnt wurde. Beim
  Grund „Recht fehlt für diese Rolle“ ist genau sie gemeint.

Es gilt also nicht `benutzer_id → rolle`: Zwei Ablehnungen desselben Benutzers können
verschiedene Rollen tragen, eine vor und eine nach dem Rollenwechsel. Keine transitive
Abhängigkeit, die 3. NF ist erfüllt. Die Kopie setzt der Trigger beim Eintragen (4.11).

### 3.5 Was nicht gespeichert wird

Abgeleitete Werte stehen in keiner Tabelle, sie werden beim Lesen berechnet:

- Rechnungsbetrag = Summe über `menge × einzelpreis` je Steuersatz, plus Steuer
- offener Betrag = Rechnungsbetrag − Summe der Zahlungen
- „ist storniert“ = es gibt eine Rechnung, deren `storniert_rechnungsnummer` auf diese zeigt
- „ist ausgebaut“ = es gibt eine Wartungsmaßnahme `getauscht` zu diesem Bauteil
- „Storno nach Fristablauf“ = der Storno-Tag liegt nach `von − stornofrist_tage`. Das prüft
  der Trigger beim Stornieren (4.9), gespeichert wird nur der Grund

Gespeichert würden sie in der nächsten Änderung auseinanderlaufen.

---

## 4 Zusicherungen in der Datenbank

Was die Datenbank selbst garantiert, auch wenn die Anwendung einen Fehler hat oder zwei
Anfragen gleichzeitig kommen. Jede Zeile hat in `schema-pruefen.sql` einen Fall, der zeigt,
dass die Datenbank ablehnt.

### 4.1 Keine Doppelbuchung (ERD-Entscheidungen 2 und 3)

```sql
CONSTRAINT ausleihe_keine_doppelbuchung EXCLUDE USING gist (
    inventarnummer WITH =,
    daterange(von, bis, '[]') WITH &&
) WHERE (status <> 'storniert')
```

Gelesen: Keine zwei Zeilen mit derselben Maschine (`=`), deren Zeiträume sich überlappen
(`&&`). `'[]'` heißt: von und bis gehören beide dazu, wie in `lib/zeitraum.ts` (der
Rückgabetag bleibt belegt). Stornierte Ausleihen zählen nicht.

**Warum in der Datenbank:** Prüft nur die Anwendung, lesen zwei gleichzeitige Anfragen beide
„frei“ und schreiben dann beide. Die Ausschlussbedingung lässt die zweite scheitern
(Fehlercode `23P01`), egal wie schnell sie kommt. Das ist die Zusicherung, die
[`rollen-und-rechte.md`](../rollen-und-rechte.md) für „first come, first serve“ verlangt.

**Warum Reservierung und Ausleihe eine Tabelle sind:** Eine Ausschlussbedingung gilt
innerhalb einer Tabelle. Bei zwei Tabellen könnte eine Reservierung eine laufende Ausleihe
überlappen, ohne dass die Datenbank es merkt.

Das `=` auf einer Textspalte in einem GiST-Index braucht die Erweiterung `btree_gist`. Sie
gehört zum Lieferumfang von PostgreSQL und ist auch bei Supabase dabei.

### 4.2 Lückenlose Rechnungsnummern (ERD-Entscheidung 6, GoBD)

Eine **Sequenz** (`GENERATED … AS IDENTITY`) reicht für Rechnungsnummern nicht: Sie wird
bei einem Rollback nicht zurückgedreht. Bricht das Anlegen einer Rechnung ab, fehlt die
Nummer für immer. Für Kunden, Ausleihen und Bestellungen ist das egal, für Rechnungen nicht.

Deshalb eine **Zählertabelle** `nummernkreis` mit einer Zeile `rechnung`. Ein Trigger vor
jedem `INSERT` auf `rechnung` zählt sie hoch und setzt die Nummer:

1. Das Hochzählen läuft in derselben Transaktion wie das Anlegen der Rechnung. Bricht die
   Rechnung ab, wird auch das Hochzählen zurückgenommen. Keine Lücke.
2. Das `UPDATE` sperrt die Zeile bis zum Ende der Transaktion. Zwei gleichzeitige
   Rechnungen bekommen ihre Nummern nacheinander. Keine doppelte Nummer.
3. Eine mitgeschickte Nummer wird überschrieben. Die Nummer vergibt nur die Datenbank.

Der Preis: Rechnungen werden nacheinander angelegt, nicht gleichzeitig. Bei einem
Maschinenverleih ist das kein Engpass.

Die Storno-Rechnung bekommt ihre Nummer aus demselben Kreis.

### 4.3 Gebuchte Belege sind unveränderbar (ERD-Entscheidung 6, GoBD)

- **Kein `UPDATE`, kein `DELETE`** auf `rechnung`, `rechnungsposition` und `zahlung`. Ein
  Trigger lehnt beides ab.
- **Korrektur per Storno:** eine neue Rechnung, deren `storniert_rechnungsnummer` auf die
  alte zeigt, mit denselben Positionen und negativer Menge. Die alte bleibt unverändert.
  `UNIQUE` verhindert, dass eine Rechnung zweimal storniert wird.
- **Zahlungen korrigieren** über eine Gegenbuchung mit negativem Betrag.
- **Kein `TRUNCATE` (#121).** `TRUNCATE` leert eine Tabelle, ohne die Trigger für einzelne
  Zeilen auszulösen. Bei `rechnung` ginge das per `CASCADE` samt Positionen und Zahlungen.
  Ein Trigger `BEFORE TRUNCATE` an allen drei Tabellen lehnt es ab. Er feuert auch, wenn eine
  Belegtabelle nur über `CASCADE` mitgeleert würde, etwa bei `TRUNCATE maschine CASCADE`
  über die Ausleihen bis in die Rechnungspositionen. Den Rollen der Datenbank-API fehlt das
  Recht dazu ohnehin (4.12).
- **Keine nachgeschobenen Positionen:** Eine Position darf nur in der Transaktion angelegt
  werden, in der ihre Rechnung entstand. Der Trigger vergleicht dazu `rechnung.erfasst_am`
  mit `now()`, das in PostgreSQL die Startzeit der laufenden Transaktion liefert. Sonst
  ließe sich der Betrag einer gebuchten Rechnung durch eine weitere Position still ändern.

**Folge für die Anwendung:** Rechnung und Positionen müssen in **einer** Transaktion
geschrieben werden. Über PostgREST heißt das: eine Datenbankfunktion, die als RPC
aufgerufen wird, nicht zwei REST-Aufrufe nacheinander. Das gehört zur Abrechnung, nicht zu
#45.

### 4.4 Eine Position berechnet genau eines (Antwort 10)

```sql
CHECK (num_nonnulls(ausleihnummer, bestell_id) = 1)
```

`num_nonnulls` zählt die gesetzten Werte. Genau einer muss gesetzt sein: eine Position mit
beidem oder mit keinem lehnt die Datenbank ab.

Die Alternative wäre eine gemeinsame Oberrelation „Vorgang“ für Ausleihe und Bestellung
gewesen. Sie hätte eine Tabelle mehr gebracht, nur damit die Rechnungsposition einen statt
zwei Fremdschlüssel hat.

### 4.5 Empfänger auf der Rechnung, ohne Anschrift keine Rechnung (Antwort 19)

Derselbe Trigger, der die Rechnungsnummer vergibt (`rechnung_nummer_vergeben`, 4.2),
kopiert vor jedem `INSERT` Name, Straße, PLZ und Ort aus `kunde` in die vier
`empfaenger_`-Spalten der Rechnung:

1. **Die Anwendung kann es nicht vergessen** und keinen anderen Empfänger mitschicken:
   mitgeschickte Werte werden überschrieben, wie die Nummer.
2. **Ohne Anschrift keine Rechnung.** Fehlt beim Kunden Straße, PLZ oder Ort, lehnt der
   Trigger die Rechnung ab (Fehlercode `23502`, mit Klartext). Die Spalten sind dazu noch
   `NOT NULL`. Die Nummer wird erst danach gezogen, eine abgelehnte Rechnung kostet also
   keine.
3. **Ein Umzug ändert keine gebuchte Rechnung.** `UPDATE` auf `rechnung` lehnt ohnehin
   der Trigger aus 4.3 ab. Die nächste Rechnung bekommt die neue Anschrift.

Beim Kunden selbst bleibt die Adresse leer erlaubt, weil das Reservierungsformular aus #1
keine abfragt. Spätestens vor der ersten Rechnung muss die Anwendung sie erfassen.

### 4.6 Baujahr und Wartungsintervall der Maschine (#2, Antwort 36)

#2 (Maschinenstammdaten) verlangt Baujahr und Wartungsintervall. Nachgetragen am 12.11.,
mit denselben Regeln wie das Formular (`Maschine.pruefe` in
`maschinen-verwaltung/lib/maschine.ts`):

| Spalte | Typ | Regel in der Datenbank |
| --- | --- | --- |
| `baujahr` | `smallint NOT NULL` | Pflicht. `maschine_baujahr_sinnvoll`: ab 1900, nicht nach dem laufenden Jahr |
| `wartungsintervall` | `integer`, darf `NULL` sein | in ganzen Betriebsstunden, größer als 0. `NULL` heißt: die Maschine hat keins |

- **Warum `NULL` statt 0:** 0 Stunden wäre ein Intervall, das sofort fällig ist. „Kein
  Intervall“ ist etwas anderes, deshalb leer. Das Formular sagt dasselbe.
- **Obergrenze am heutigen Datum:** Die Bedingung liest `current_date`. Sie wird mit der Zeit
  nur weiter, eine einmal gültige Zeile wird also nie ungültig, auch nicht beim
  Wiedereinspielen einer Sicherung. Eine feste Obergrenze wie 2100 ließe Tippfehler durch.
- **Keine neue Abhängigkeit:** Beide Werte gehören zum einzelnen Exemplar, nicht zum Typ.
  Zwei Minibagger desselben Typs können verschiedene Baujahre haben, und das Intervall legt
  der Verleih je Maschine fest. Die 3. NF bleibt erfüllt.

Ob eine Wartung fällig ist (Betriebsstunden seit der letzten Wartung ≥ Intervall), wird
beim Lesen berechnet, wie die Werte in 3.5.

### 4.7 Rollen und Rechte sind Zeilen (#99, #8)

#8 verlangt Rechte, die „zur Laufzeit änderbar“ sind, „ohne Code anzupassen“. Deshalb steht
die Matrix aus [`rollen-und-rechte.md`](../rollen-und-rechte.md) als Daten in drei
Relationen, nicht als Namen im Code:

| Relation | Inhalt nach der Fassung vom 16.11. |
| --- | --- |
| `rolle` | 5 Zeilen: kunde, mitarbeiter, manager, owner, admin |
| `recht` | 26 Zeilen, eine je Aktion, Schlüssel `objekt.aktion`, z. B. `maschine.anlegen` |
| `rolle_recht` | 105 Zeilen, 8 davon mit `umfang = 'eigene'` (alle beim Kunden) |

- **Recht vergeben** ist ein `INSERT` einer Zeile in `rolle_recht`, **entziehen** ein
  `DELETE`. Eine neue Rolle, etwa der Werkstattplaner aus F17, ist ein `INSERT` in `rolle`.
  Keins davon ändert das Schema.
- **Umfang:** `alle` oder `eigene`. „Eigene“ heißt beim Kunden: `benutzer.kundennummer` ist
  die Kundennummer des Datensatzes, bei Ausleihe, Rechnung, Bestellung und den eigenen
  Kundendaten.
- **„ja, mit Grund“** aus der Matrix ist hier `alle`. Den Grund verlangt nicht das Recht,
  sondern die Ausleihe (4.9).
- **„ohne Anmeldung“ ist keine Rolle**, sondern ein Besucher ohne Zeile in `benutzer`. Was
  er darf (nur suchen, F5), regeln #8 und die Datenbank-Rechte (F15).
- **Eine Rolle je Person (F7):** `benutzer.rolle` ist ein Fremdschlüssel. Eine Relation
  `benutzer_rolle` braucht es erst, wenn eine Person mehrere Rollen haben soll.
- **Benutzer und Kunde (F14):** `benutzer.kundennummer` ist eindeutig und darf leer sein.
  Ein Kunde kann sein Konto anlegen, bevor es seinen Kundendatensatz gibt, und ein Kunde
  ohne Konto bleibt möglich, solange Name und E-Mail-Adresse beim Reservieren aus dem
  Formular kommen (#1, bis #43).
- **E-Mail eindeutig ohne Groß- und Kleinschreibung:** ein eindeutiger Index auf
  `lower(email)`. `Info@…` und `info@…` sind dasselbe Postfach.
- **Benutzer werden nicht gelöscht,** sondern auf `aktiv = false` gesetzt. Das Protokoll
  zeigt auf sie, der Fremdschlüssel verhindert das Löschen.

So fragt #8 ein Recht ab:

```sql
SELECT rr.umfang
  FROM benutzer b JOIN rolle_recht rr ON rr.rolle = b.rolle
 WHERE b.benutzer_id = $1 AND b.aktiv AND rr.recht = 'ausleihe.sehen';
-- keine Zeile: darf nicht · 'alle' · 'eigene'
```

**Supabase Auth (F13, #43):** `benutzer_id` ist eine UUID wie `auth.users.id`. Fällt #43
auf Supabase Auth, bekommt `benutzer_id` einen Fremdschlüssel auf `auth.users`, sonst
ändert sich an diesen Relationen nichts.

### 4.8 Wer ändert: der angemeldete Benutzer

Storno, Einstellung und Protokoll brauchen den Benutzer, der gerade ändert. Die Datenbank
liest ihn an einer Stelle, der Funktion `aktueller_benutzer()`:

- **Bis #43:** Die Anwendung setzt ihn je Anfrage in ihrer Transaktion,
  `SET LOCAL app.benutzer_id = '<uuid>'`. Nicht gesetzt heißt nicht angemeldet, das Ergebnis
  ist leer.
- **Mit Supabase Auth:** Die Funktion liefert `auth.uid()`. Sonst ändert sich nichts.
- Ein gesetzter Benutzer, den es nicht gibt, lässt jede protokollierte Änderung am
  Fremdschlüssel von `protokoll.benutzer_id` scheitern (Fehlercode `23503`).

Die Spalten, die den Benutzer und den Zeitpunkt halten (`ausleihe.storniert_von`,
`storniert_am`, `einstellung.geaendert_von`, `geaendert_am`, alles im Protokoll), setzen
Trigger. Mitgeschickte Werte werden überschrieben, wie die Rechnungsnummer in 4.2.

### 4.9 Stornofrist und Stornogrund (Entscheidung 3, F8)

**Die Frist ist ein Wert in der Datenbank:** `einstellung` mit der Zeile
`stornofrist_tage = 3`. Ändern ist ein `UPDATE`, ein Trigger vermerkt Zeitpunkt und
Benutzer. Ein `CHECK` lässt nur ganze Tage von 0 bis 999 zu.

**Ohne Grund nur in der Frist.** Ein Trigger vor jedem Wechsel nach `storniert`:

1. setzt `storniert_am` auf jetzt und `storniert_von` auf den Benutzer (4.8),
2. rechnet den Storno-Tag in deutscher Zeit und vergleicht ihn mit `von − stornofrist_tage`,
3. lehnt den Storno ab, wenn der Tag danach liegt und kein Grund angegeben ist (Fehlercode
   `23514`, mit Klartext).

Beispiel mit 3 Tagen und Mietbeginn am 20.11.: bis einschließlich 17.11. ohne Grund, ab
18.11. nur mit Grund. Ein Grund aus Leerzeichen zählt nicht.

**Vollständig storniert:** `CHECK`-Bedingungen an `ausleihe`:

| Bedingung | Bedeutung |
| --- | --- |
| `ausleihe_storniert_genau_mit_zeitpunkt` | Status `storniert` genau dann, wenn `storniert_am` gesetzt ist |
| `ausleihe_storno_angaben_nur_bei_storno` | `storniert_von` und `stornogrund` nur bei einer stornierten Ausleihe |
| `ausleihe_stornogrund_nicht_leer` | ein Grund ist nie leer oder nur Leerzeichen |

**Nicht hier geprüft:** wer stornieren darf. Der Kunde storniert nur eigene und nur in der
Frist, Personal auch danach (Matrix). Das prüft die Anwendung gegen `rolle_recht` (#8). Die
Datenbank sorgt dafür, dass ein Storno nach der Frist **immer** einen Grund hat, egal wer
storniert.

### 4.10 Protokoll (Entscheidung 4, F12)

Jede Änderung an `maschine`, `ausleihe`, `kunde`, `rechnung` und `bestellung` schreibt ein
Trigger in `protokoll`, in derselben Transaktion. Bricht die Änderung ab, gibt es auch
keinen Eintrag.

| Änderung | Einträge |
| --- | --- |
| Anlegen | eine Zeile, `feld = 'Datensatz angelegt'` (wie `DATENSATZ_ANGELEGT` in `lib/protokoll.ts`) |
| Ändern | eine Zeile je geändertem Feld, `feld` ist der Spaltenname, mit `alt` und `neu` |
| Löschen | eine Zeile, `feld = 'Datensatz gelöscht'`, der ganze alte Datensatz als JSON in `alt` |

- **Unveränderbar:** Ein Trigger lehnt `UPDATE` und `DELETE` auf `protokoll` ab, wie bei
  den Belegen (4.3). Seit #121 auch `TRUNCATE`.
- **Nur die Trigger schreiben (#121, F15, Antwort 61).** Wer selbst ins Protokoll schreiben
  kann, kann auch Einträge erfinden. Zwei Riegel:
  1. Den Rollen der Datenbank-API fehlt das Recht: `service_role` darf `protokoll` nur
     lesen, `anon` und `authenticated` gar nicht (4.12). Damit der Trigger trotzdem
     schreibt, wenn `service_role` eine Maschine ändert, läuft `protokollieren()` als
     `SECURITY DEFINER` mit den Rechten ihres Eigentümers `postgres` und mit festem
     `search_path`. Ausführen darf `service_role` sie nicht: Ein Trigger feuert auch ohne
     dieses Recht, aber nur mit ihm ließe sie sich an eine eigene Temp-Tabelle hängen, um
     Einträge zu erfinden. Zur Sicherheit arbeitet sie nur für Tabellen in `public`.
  2. `postgres` ist Eigentümer und hat das Recht, sonst könnte auch `protokollieren()` nicht
     schreiben. Für ihn lehnt ein Trigger `BEFORE INSERT` jedes `INSERT` ab, das nicht aus
     einem Trigger kommt: Aus `protokollieren()` läuft es eine Trigger-Ebene tiefer
     (`pg_trigger_depth()` = 2), direkt auf Ebene 1.
- **Je Objekt und je Benutzer abfragbar:** die Indizes `protokoll_je_objekt`
  (`objekt, objekt_id, zeitpunkt`) für den Verlauf eines Datensatzes (Mockup 09) und
  `protokoll_je_benutzer` (`benutzer_id, zeitpunkt`) für die Auswertung über Personen.
- **`objekt_id` ist kein Fremdschlüssel.** Das Protokoll muss sein Objekt überleben: Ein
  Fremdschlüssel verhinderte das Löschen einer Maschine mit Verlauf oder müsste den Bezug
  beim Löschen leeren. Fünf Fremdschlüssel nebeneinander wie bei der Rechnungsposition
  (4.4) hätten dasselbe Problem. Deshalb Objekt und Schlüssel als Text, `M-1001` wie `42`.
- **Rechnung:** Sie wird nie geändert (4.3). Im Protokoll steht deshalb nur, wann und von wem
  sie angelegt wurde, auch bei einer Storno-Rechnung.
- **`alt` und `neu` sind Text**, so wie in `lib/protokoll.ts`. Leer (`NULL`) heißt kein Wert,
  im Code ist das der leere Text. `feld` ist der Spaltenname, die Oberfläche übersetzt ihn
  in den Feldnamen aus dem Formular.

Rechtlicher Rahmen (Mitbestimmung, Zweckbindung) und wer die Auswertung über Personen sehen
darf: [`rollen-und-rechte.md`](../rollen-und-rechte.md), „Rechtlicher Hinweis zum
Protokoll“.

### 4.11 Abgelehnte Zugriffe (#121, F16, #8 Kriterium 5)

#8 verlangt: „Jeder abgelehnte Zugriffsversuch wird mit Zeitpunkt, Benutzer und Ziel
protokolliert“. Die Relation hat die Felder von `AbgelehnterZugriff` in `lib/rechte.ts` und
die Spalten von Mockup 13, nach dem Muster von `protokoll`:

| Spalte | Inhalt |
| --- | --- |
| `zeitpunkt` | setzt der Trigger, `now()` |
| `benutzer_id` | setzt der Trigger aus `aktueller_benutzer()` (4.8), leer heißt nicht angemeldet |
| `rolle` | setzt der Trigger: Kopie von `benutzer.rolle` beim Eintragen (3.4), kein Fremdschlüssel |
| `ziel` | Seite oder Aktion, z. B. `/verwaltung/maschinen` |
| `grund` | `CHECK` auf die drei Gründe aus `lib/rechte.ts`: `keine Anmeldung`, `Recht fehlt für diese Rolle`, `fremder Datensatz` |

- **Die Anwendung schickt nur Ziel und Grund.** Wer angemeldet ist, liest die Datenbank aus
  derselben Sitzungsvariable wie beim Protokoll (4.8). Mitgeschickte Werte für Zeitpunkt,
  Benutzer und Rolle zählen nicht, wie bei der Rechnungsnummer (4.2).
- **Grund passt zur Anmeldung:** `keine Anmeldung` genau dann, wenn `benutzer_id` leer ist,
  wie in `darf()` in `lib/rechte.ts`. Rolle und Benutzer sind beide gesetzt oder beide leer.
- **Nur anhängen:** `UPDATE`, `DELETE` und `TRUNCATE` lehnt ein Trigger ab, wie beim
  Protokoll. `service_role` darf nur lesen und einfügen (4.12).
- **Neueste zuerst:** Die Seite zeigt die letzten 24 Stunden (Mockup 13), der Index
  `zugriff_abgelehnt_je_zeitpunkt` liefert sie sortiert.
- **Wie lange die Einträge bleiben,** entscheidet #19 (Aufbewahrung).

Die Anwendung schreibt und liest die Relation erst mit dem Speicher auf PostgreSQL (#120),
bis dahin liegen die abgelehnten Zugriffe im Arbeitsspeicher (siehe 5).

### 4.12 Rechte der Datenbank-API (#121, F15, #8 Kriterium 4)

Supabase gibt jeder Tabelle, die `postgres` in `public` anlegt, von sich aus alle Rechte für
die Rollen der Datenbank-API (PostgREST): `anon` ohne Anmeldung, `authenticated` angemeldet,
`service_role` für den Server. Mit dem öffentlichen Schlüssel könnte damit jeder alles lesen
und ändern, an der Anwendung und ihrer Rechteprüfung vorbei. `schema.sql` legt die Rechte
deshalb am Ende selbst fest:

| Rolle | Rechte |
| --- | --- |
| `anon`, `authenticated` | keine, auf keine Tabelle, Sequenz oder Funktion aus `schema.sql`, solange es keine Anmeldung gibt (#43). Aufrufbar bleiben nur die Vergleichsfunktionen der Erweiterung `btree_gist`, sie lesen keine Daten |
| `service_role` | `SELECT`, `INSERT`, `UPDATE`, `DELETE`, aber kein `TRUNCATE`; `protokoll` nur lesen, `zugriff_abgelehnt` nur lesen und einfügen, `nummernkreis` und `einstellung` nur lesen und ändern; ausführen nur `aktueller_benutzer()` und `naechste_nummer()`, die Trigger mit seinen Rechten aufrufen |
| `postgres` | Eigentümer; für ihn gelten die Trigger aus 4.3, 4.10 und 4.11 |

- **Row Level Security an jeder Tabelle, ohne Policy.** Selbst ein versehentlich vergebenes
  Recht liefert `anon` und `authenticated` dann keine Zeile. `service_role` und `postgres`
  umgehen sie (in Supabase `BYPASSRLS`). Die Policies „nur eigene“ für den Kunden kommen mit
  #43, wenn die Datenbank weiß, wer angemeldet ist.
- **Fester `search_path` an jeder Funktion** (`public, pg_temp`). Sonst sucht PostgreSQL
  Tabellen zuerst im Schema `pg_temp` der Sitzung. Wer dort eine leere Tabelle `rechnung`
  anlegt, schiebt sie dem Trigger aus 4.3 unter, und eine Position käme doch noch an eine
  gebuchte Rechnung. Genauso ließen sich Empfänger (`kunde`), Stornofrist (`einstellung`)
  oder die kopierte Rolle (`benutzer`) fälschen.
- **Auch spätere Objekte:** `ALTER DEFAULT PRIVILEGES` nimmt die Rechte, die Supabase neuen
  Objekten in `public` gibt: `anon` und `authenticated` bekommen nichts, `service_role` auf
  neue Tabellen nur lesen und schreiben. Jede neue Funktion von `postgres` darf zuerst nur
  `postgres` ausführen, auch nicht mehr `PUBLIC`, wie es PostgreSQL sonst vorgibt.
- **Geprüft wie im Betrieb:** Das Supabase-Image gibt die Rechte nur in der Datenbank
  `postgres`. `schema-pruefen.ps1` bildet sie deshalb vor `schema.sql` mit
  `supabase-nachbilden.sql` in der leeren Datenbank nach. Ohne das wären die Fälle auch mit
  einem Schema grün, das nichts entzieht.

### 4.13 Was die Datenbank nicht prüft

Diese Regeln gelten, die Anwendung muss sie aber selbst durchsetzen. Die Datenbank kann sie
meist nicht ohne Kopien prüfen, die die Normalform verletzen (siehe 3.2). Die letzten zwei
Zeilen sind Grenzen der Datenbank selbst (#121):

| Regel | Warum nicht in der Datenbank |
| --- | --- |
| Rechnung und die berechnete Ausleihe oder Bestellung gehören zum selben Kunden | bräuchte die Kundennummer zusätzlich in der Position |
| Ein Bauteil in einer Wartungsmaßnahme gehört zur Maschine der Wartung | bräuchte die Inventarnummer in `wartungsmassnahme`, verletzt die 2. NF |
| Eine Storno-Rechnung wird nicht selbst storniert | Ein `CHECK` sieht nur die eigene Zeile |
| Eine Rechnung hat mindestens eine Position | bräuchte einen Trigger am Ende der Transaktion; der Aufwand lohnt sich erst mit der Abrechnung |
| Wer was darf (Rolle, Recht, Umfang) | die Matrix steht in der Datenbank (4.7), geprüft wird sie in der Anwendung (#8, `lib/rechte.ts`). In der Datenbank selbst ginge das mit Policies je Rolle, wenn die Datenbank den angemeldeten Benutzer kennt (#43). Bis dahin haben `anon` und `authenticated` gar keine Rechte (4.12) |
| Jede Ablehnung steht in `zugriff_abgelehnt` | Ein Eintrag entsteht, wenn die Anwendung ablehnt. Lehnt die Datenbank selbst ab (fehlendes Recht, Fehlercode `42501`), wird die Transaktion zurückgerollt, ein Eintrag darin auch. Solche Versuche stehen nur im Log von PostgreSQL |
| `postgres` kann die Trigger nicht abschalten | Der Eigentümer einer Tabelle kann ihre Trigger abschalten (`ALTER TABLE … DISABLE TRIGGER`) oder sie löschen. In Supabase darf `postgres` zudem `SET session_replication_role = replica` setzen, das schaltet die Trigger für die Sitzung ab (`service_role` darf das nicht). Dagegen hilft nur, dass die Anwendung nicht als `postgres` verbindet (#120) |
| Eine stornierte Ausleihe bleibt storniert | Zurücknehmen geht, wenn die Anwendung `storniert_am` und `stornogrund` mit leert; das Protokoll hält den Storno fest. Ob das erlaubt sein soll, steht in keiner Entscheidung |

---

## 5 Abgleich mit dem Code

| Im Code (`maschinen-verwaltung/lib`) | In der Datenbank |
| --- | --- |
| `Reservierung` mit `id` wie `R-0001` | `ausleihe` mit `status = 'reserviert'`, `ausleihnummer` |
| `Zeitraum(von, bis)`, geschlossenes Intervall | `ausleihe.von`, `ausleihe.bis`, `daterange(von, bis, '[]')` |
| `Kunde(name, email, telefon)` | `kunde.name`, `kunde.email`, `kunde.telefon` |
| `Maschine.inventarnummer`, z. B. `M-1001` | `maschine.inventarnummer` (Text, vergibt der Verleih) |
| `Maschine.bezeichnung`, `Maschine.kategorie` | `maschinentyp.bezeichnung`, `maschinentyp.kategorie` |
| `Maschine.standort` | `maschine.standort` |
| `Maschine.baujahr` (#2) | `maschine.baujahr` |
| `Maschine.wartungsintervall` in Betriebsstunden, `null` = keins (#2) | `maschine.wartungsintervall`, `NULL` = keins |
| `Protokolleintrag(inventarnummer, zeitpunkt, benutzer, feld, alt, neu)` (#2) | `protokoll` mit `objekt = 'maschine'`, `objekt_id` = Inventarnummer, `benutzer_id`, `feld`, `alt`, `neu` |
| `DATENSATZ_ANGELEGT` = „Datensatz angelegt“ | `protokoll.feld = 'Datensatz angelegt'` |
| leerer Text in `alt` oder `neu` = kein Wert | `NULL` |
| Feldname wie im Formular, z. B. „Betriebsstunden“ | Spaltenname, z. B. `betriebsstunden` |
| `Benutzer(benutzerId, email, name, rolle, rollenname, kundennummer, aktiv)` (#8) | `benutzer`, dazu `rolle.bezeichnung` als `rollenname` |
| `RECHTE`, 26 Schlüssel mit Bezeichnung (#8) | `recht` |
| `ROLLE_RECHT` im Arbeitsspeicher, 105 Zeilen (#8) | `rolle_recht`; `lib/rechte.test.ts` vergleicht beide mit `schema.sql` |
| `RechteSpeicher.umfang(benutzerId, recht)` (#8) | die Abfrage aus 4.7 |
| `AbgelehnterZugriff(zeitpunkt, benutzer, rolle, ziel, grund)` (#8) | `zugriff_abgelehnt` (#121, 4.11): `benutzer` ist die E-Mail-Adresse aus `benutzer` über `benutzer_id`, `rolle` die Bezeichnung aus `rolle` über die kopierte `rolle`, leer heißt nicht angemeldet |
| `Grund`, drei Texte (#8) | `CHECK` auf `zugriff_abgelehnt.grund`, dieselben drei Texte |

Die Speicher-Umsetzung für PostgreSQL (ADR 0011, `lib/speicher/postgres.ts`, kommt mit #120)
liest Bezeichnung und Kategorie deshalb über `maschine.typnummer` aus `maschinentyp`. Das
Protokoll und die abgelehnten Zugriffe liegen im Code bis heute im Arbeitsspeicher. Auf die
Tabellen umgestellt werden sie mit dieser PostgreSQL-Umsetzung (#120), nicht mit der
Rechteprüfung: #8 Teil 1 prüft gegen eine Kopie der Matrix im Arbeitsspeicher und setzt
`SET LOCAL app.benutzer_id` erst, wenn es eine Datenbankverbindung gibt. Dann schickt
`zugriffAbgelehntMerken()` nur Ziel und Grund, den Rest setzt die Datenbank (4.11).

---

## 6 Rollen, Rechte, Stornofrist und Protokoll

Bis zum 16.11. standen hier die vier Punkte, die
[`rollen-und-rechte.md`](../rollen-und-rechte.md) unter „Für #45 Datenmodell“ nennt. Seit
dem 10.11. gehören sie nicht mehr zu #45, sondern zu
[#99](https://github.com/Finn2103/maschinen-verwaltung/issues/99), und sind dort umgesetzt:

| Punkt | Wo |
| --- | --- |
| Relationen für Rolle, Recht und Zuordnung | 4.7 |
| ein Ort für die einstellbare Stornofrist | 4.9, `einstellung.stornofrist_tage` |
| ein Pflichtfeld für den Grund nach Ablauf der Frist | 4.9, `ausleihe.stornogrund` |
| ein Protokoll, abfragbar je Objekt und je Person | 4.10 |

Seit dem 30.11. mit #121 (Teil Schema) umgesetzt:

| Punkt | Wo |
| --- | --- |
| Datenbank-Rechte für PostgREST (`GRANT`, Row Level Security), F15 | 4.12 |
| nur die Trigger schreiben ins Protokoll, F15 (Antwort 61) | 4.10 |
| kein `TRUNCATE` auf Protokoll und Belegen (Befund aus #8 Teil 1) | 4.3, 4.10 |
| abgelehnte Zugriffe speichern (`zugriff_abgelehnt`, #8 Kriterium 5), F16 | 4.11 |

Weiter offen:

- **Benutzer in Supabase Auth** oder in der eigenen Relation (F13, #43). Die Relation ist so
  gebaut, dass beides geht (4.7).
- **Policies „nur eigene“** für den angemeldeten Kunden (#43).
- **Anschluss der Anwendung** an `protokoll` und `zugriff_abgelehnt`, mit dem Speicher auf
  PostgreSQL (#120).
- **Werkstattplaner** als eigene Rolle (F17): wäre ein `INSERT` in `rolle`.
