# Sprint 3: Abschluss und Übertrag

Sprint 3 lief vom **Do 15.10.2026 bis Do 03.12.2026**, geplant war er bis Mi 28.10.2026. Aus
zwei Wochen wurden sieben. Geschlossen wurde er am **03.12.2026**, am Tag des Reviews.

Stellen mit „(Finn ergänzt: …)“ sind noch offen.

## Zahlen

Gezählt sind die Items im Meilenstein Sprint 3.

| | |
| --- | --- |
| Zum Sprintstart geplant | **5** |
| Im Sprint dazugekommen | **10** |
| Geschlossen | **12** |
| Nach Sprint 4 übertragen | **3** (#8, #71, #93) |
| Fertigstellungsgrad | 80 % (12 von 15) |

Von den fünf Items, die zum Sprintstart geplant waren, sind vier geschlossen. #8 ist
übertragen.

| Item | Thema | Eingeplant | Ergebnis |
| --- | --- | --- | --- |
| [#1](https://github.com/Finn2103/maschinen-verwaltung/issues/1) | Maschinen suchen und reservieren | zum Sprintstart | geschlossen 16.11.2026 |
| [#2](https://github.com/Finn2103/maschinen-verwaltung/issues/2) | Maschinenstammdaten | zum Sprintstart | geschlossen 16.11.2026 |
| [#8](https://github.com/Finn2103/maschinen-verwaltung/issues/8) | Rollen- und Zugriffsrechte | zum Sprintstart | **übertragen** |
| [#45](https://github.com/Finn2103/maschinen-verwaltung/issues/45) | Datenmodell und SQL-DDL | zum Sprintstart | geschlossen 01.12.2026 |
| [#85](https://github.com/Finn2103/maschinen-verwaltung/issues/85) | Suche sieht neue Reservierungen nicht | zum Sprintstart | geschlossen 16.11.2026 |
| [#5](https://github.com/Finn2103/maschinen-verwaltung/issues/5) | Infrastructure as Code | 09.11.2026, aus Sprint 2 | geschlossen 25.11.2026 |
| [#71](https://github.com/Finn2103/maschinen-verwaltung/issues/71) | Barrierefreiheits-Checkliste anwenden | 09.11.2026 | **übertragen** |
| [#73](https://github.com/Finn2103/maschinen-verwaltung/issues/73) | ERD abnehmen | 09.11.2026 | geschlossen 02.12.2026 |
| [#93](https://github.com/Finn2103/maschinen-verwaltung/issues/93) | Sprint 3 abschließen | 09.11.2026 | **übertragen** |
| [#97](https://github.com/Finn2103/maschinen-verwaltung/issues/97) | PR-Prüfung mit GitHub Actions | 12.11.2026 | geschlossen 03.12.2026 |
| [#98](https://github.com/Finn2103/maschinen-verwaltung/issues/98) | Tests der Fachregeln | 12.11.2026 | geschlossen 16.11.2026 |
| [#99](https://github.com/Finn2103/maschinen-verwaltung/issues/99) | Datenmodell: Rollen, Storno, Protokoll | 12.11.2026 | geschlossen 18.11.2026 |
| [#122](https://github.com/Finn2103/maschinen-verwaltung/issues/122) | Rollen zuweisen, Rechte je Rolle | vorgezogen aus Sprint 4 | geschlossen 01.12.2026 |
| [#124](https://github.com/Finn2103/maschinen-verwaltung/issues/124) | Probe-Anmeldung ohne Rückmeldung | vorgezogen aus Sprint 4 | geschlossen 18.11.2026 |
| [#125](https://github.com/Finn2103/maschinen-verwaltung/issues/125) | Reservieren ohne Anmeldung möglich | vorgezogen aus Sprint 4 | geschlossen 18.11.2026 |

Die drei vorgezogenen Items standen zuerst im Meilenstein Sprint 4. Seit dem 01.12.2026
stehen sie in Sprint 3, weil sie dort fertig wurden.

### Geschlossen heißt noch nicht fertig nach DoD

Bei den umgesetzten Items der Anwendungsentwicklung fehlen zwei Punkte der
[Definition of Done](definition-of-done.md):

- **Review durch eine zweite Person (Punkt 2):** An den Pull Requests hängt auf GitHub keins.
- **Betrieb auf Strato (Punkt 3):** Auf Strato läuft noch keins davon.

#1 ist außerdem mit einem offenen Kriterium geschlossen. Reservierungen liegen bis
[#120](https://github.com/Finn2103/maschinen-verwaltung/issues/120) im Arbeitsspeicher und
sind nach einem Neustart weg ([ADR 0011](../adr/0011-speicherzugriff.md)).

## Übertrag nach Sprint 4

| Item | Was fertig ist | Was fehlt |
| --- | --- | --- |
| #8 | Rechteprüfung auf dem Server (Teil 1, [PR #119](https://github.com/Finn2103/maschinen-verwaltung/pull/119)), Rollen und Rechte zur Laufzeit ändern (#122) | Anmeldung ([#43](https://github.com/Finn2103/maschinen-verwaltung/issues/43)), Anschluss an die Datenbank (#120, [#121](https://github.com/Finn2103/maschinen-verwaltung/issues/121)) |
| #71 | – | Die Checkliste ist noch auf kein Item angewendet |
| #93 | Meilenstein geschlossen, Übertrag dokumentiert | Siehe „Stand der übrigen Punkte“ |

Von #121 ist der Schema-Teil schon in Sprint 3 entstanden
([PR #140](https://github.com/Finn2103/maschinen-verwaltung/pull/140)). Das Item bleibt in
Sprint 4 und zählt oben nicht mit.

Vereinbart sind für Sprint 4 außer dem Übertrag #120 (L), #121 (M) und
[#123](https://github.com/Finn2103/maschinen-verwaltung/issues/123) (S). Das nächste Review
ist am **Do 07.01.2027**.

## Warum der Sprint sieben Wochen lief

> **Von Finn bestätigt am 18.12.2026.** Die Termine sind belegt, und sie sind der Grund für die
> Verlängerung.

| Stand vom | Review zu Sprint 3 |
| --- | --- |
| Plan vom September | Do 29.10.2026 |
| 09.11.2026 | Do 19.11.2026 |
| 18.11.2026 | Do 26.11.2026 |
| 01.12.2026 | **Do 03.12.2026**, so gehalten |

1. **Die Herbstferien lagen im Sprint.** Sie dauerten in NRW vom 17.10.2026 bis 31.10.2026.
   Zwei der vier geplanten Schultage (22.10.2026 und 23.10.2026) und der geplante Review-Tag
   fielen hinein. Dass die Ferien zu prüfen sind, stand seit September als offener Punkt im
   Sprintplan und blieb bis zum Sprintende offen.
2. **Der Sprint endete erst mit dem Review.** Am 09.11.2026 war der nächste Termin der
   19.11.2026. Sprint 3 und alle folgenden Sprints wurden an diesem Tag verschoben.
3. **Das Review wurde danach noch zweimal verschoben**: auf den 26.11.2026, weil die Lehrkräfte
   krank waren, und auf den 03.12.2026 wegen eines Arzttermins von Finn. Festgehalten ist, wann
   der neue Termin jeweils feststand: am 18.11.2026 und am 01.12.2026. Am 30.11.2026 stand er
   noch aus.

Statt vier hatte der Sprint damit zehn Schultage, gerechnet aus Stundenplan und Ferien. In der
Verlängerung wurden Themen vorgezogen, die schon entschieden und für Sprint 4 vorgesehen waren:
#122 und der Schema-Teil von #121.

## Stand der übrigen Punkte aus #93

| Punkt | Stand |
| --- | --- |
| `main` | Sprint 3 liegt auf `main`, seit dem 16.11.2026 ([PR #109](https://github.com/Finn2103/maschinen-verwaltung/pull/109)) und dem 01.12.2026 ([PR #145](https://github.com/Finn2103/maschinen-verwaltung/pull/145)) |
| `staging` und `main` gleich | **Offen.** `staging` ist weiter, angeglichen wird vor dem Review am 07.01.2027 |
| Lerntagebuch | **Offen.** [`jendras.md`](../lerntagebuch/jendras.md) hat Einträge für die Tage mit Beleg, nicht für jeden Schultag |
| Prompt-Nachweis | **Offen.** [`docs/ki/prompts`](../ki/prompts/README.md) endet am 14.10.2026, für Sprint 3 gibt es einen Entwurf außerhalb des Repos |

## Retrospektive

Die Retrospektive zu Sprint 3 lief am **03.12.2026**.

- Beibehalten: (Finn ergänzt: …)
- Ändern: (Finn ergänzt: …)

> **Offen.** Die Fragen unten folgen aus den Zahlen. Welche davon die Retrospektive
> beantwortet hat, steht hier noch nicht. Die Schlüsse zieht das Team.

- **Wer stellt das Sprintende fest, wenn sich das Review verschiebt?** Dieselbe Frage steht
  schon im [Abschluss von Sprint 1](sprint-1-abschluss.md).
- **Wer prüft vor dem Planning Ferien und freie Tage?**
- **Zehn von 15 Items kamen erst im laufenden Sprint dazu.** Was darf nachträglich hinein, und
  was wartet auf den nächsten Sprint?
- **#8 ist jetzt im vierten Sprint.** Ist das Item zu groß geschnitten, oder fehlte vor allem
  die Anmeldung (#43)?
- **#71 war ab dem 09.11.2026 im Sprint, kein Kriterium ist abgehakt.** Gehört die Checkliste
  in jedes Item statt in ein eigenes?
- **Passt die Definition of Done zu uns?** Punkt 2 und 3 hat kein umgesetztes Item der
  Anwendungsentwicklung erfüllt, und sie steht noch auf „Entwurf“.

## Belege

- [Meilenstein Sprint 3](https://github.com/Finn2103/maschinen-verwaltung/milestone/3):
  geschlossen am 03.12.2026, 12 erledigt, 0 offen. Wann ein Item dazukam, steht im Verlauf
  des Issues
- Übertrag: Kommentar vom 03.12.2026 in
  [#93](https://github.com/Finn2103/maschinen-verwaltung/issues/93)
- Review-Termine: [`jendras.md`](../lerntagebuch/jendras.md), Einträge vom 09.11.2026,
  18.11.2026, 30.11.2026 und 01.12.2026
- Grund der Verlängerung und der zwei Verschiebungen: von Finn bestätigt am 18.12.2026
- Vorgezogene Themen: [`entscheidungen.md`](entscheidungen.md), Abschnitte zu #121 und #122
- Sprintplan, erster Plan und Verlauf: [`entscheidungen.md`](entscheidungen.md), Abschnitt
  „Sprints“
- Ferien: [Ferienordnung NRW](https://www.schulministerium.nrw/themen/recht/schulrecht/erlasse-fuer-den-schulbereich/ferienordnung-fuer-nordrhein-westfalen-fuer),
  Schulministerium, gelesen am 15.12.2026
