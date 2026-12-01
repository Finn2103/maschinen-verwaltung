# Arbeitsweise

Scrum nach Lehrbuch. Lehrkräfte sind Product Owner, wir sind das
Entwicklungsteam. Scrum Master: Finn2103.

## Board

Ein Board für das ganze Team: [Maschinenverwaltung-IHK](https://github.com/users/Finn2103/projects/32).
Zwei Sichten: **Planner** (Tabelle, Planung) und **Board** (Kanban, laufender Sprint).

Jedes Item trägt diese Felder:

| Feld | Werte | Bedeutung |
| --- | --- | --- |
| `Status` | Backlog · Next · Todo · In Progress · Testing · On Hold · Done | Wo das Item gerade steht |
| `work-type` | Epic · User Story · Task · Bug | Art der Arbeit |
| `prio` | P0 … P4 | P0 blockiert, P1 im Abgabe-Scope, P2 danach, P3 ohne Termin, P4 zurückgestellt |
| `story-points` | 1 · 2 · 3 · 5 · 8 · 13 | Schätzung aus dem Planning. Über 13 → Item aufteilen |
| `domain` | general · verleih · katalog · abrechnung · maintenance · shop · infra · migration | Fachlicher Schnitt |
| `plan-depth` | none · light · standard · deep | Wie ausführlich vor dem Coden geplant wird |
| `gate` | main · light · nightly · none | Welches Test-Gate das Item absichern muss |
| `Milestone` | Sprint 1 … n | Sprint-Zuordnung |

### Status-Fluss

`Backlog` → `Next` (für den nächsten Sprint vorgemerkt) → `Todo` (im Sprint,
noch nicht begonnen) → `In Progress` → `Testing` (PR offen, Review/Abnahme) →
`Done`. `On Hold` nur mit Begründung im Issue.

### Rollen und Item-Arten

- **User Story**: Anwendungsentwicklung und Datenanalyse. Aus Nutzersicht, mit Akzeptanzkriterien.
- **Task**: Systemintegration und Datenverarbeitung. Technische Arbeit ohne eigenes Nutzerverhalten.
- **Epic**: Klammer über mehrere Stories/Tasks. Label `epic`, Sub-Issues verknüpfen.

Jedes Item braucht **Akzeptanzkriterien**. Das ist Vorgabe der Lehrkräfte.

## Issues

Über die Templates anlegen (`.github/ISSUE_TEMPLATE`). Kein Item ohne Epic-Bezug,
kein Sprint-Item ohne `story-points` und `prio`.

## Branches und PRs

**Beschlossen am 25.09.2026.** Gearbeitet wird auf Feature-Branches, die von `staging`
abzweigen und per Pull Request nach `staging` zurückgehen. Nicht von `main`, nicht nach
`main`.

| Branch | Zweck |
| --- | --- |
| `main` | Abgabestand. Bekommt nur geprüfte Stände aus `staging` |
| `staging` | Arbeitsstand des Teams. Ziel jedes Pull Requests |
| `feat/…` `fix/…` `infra/…` `docs/…` `test/…` | Ein Branch je Issue, abgezweigt von `staging` |

**Vor jedem Abzweigen `git fetch` und `staging` aktualisieren.** Fünf Leute arbeiten im
selben Repository. Wer von einem alten Stand abzweigt, baut sich einen Konflikt.

```bash
git fetch origin
git checkout -b feat/42-reverse-proxy origin/staging
```

```
feat/<issue-nr>-kurzbeschreibung     neue Funktion
fix/<issue-nr>-kurzbeschreibung      Fehlerbehebung
infra/<issue-nr>-kurzbeschreibung    Server, Container, Netz, IaC
docs/<issue-nr>-kurzbeschreibung     Dokumentation, UML, ADR
test/<issue-nr>-kurzbeschreibung     automatische Tests, ohne Änderung am Verhalten
```

Ein PR pro Issue, Ziel ist **`staging`**. Im PR-Text `Closes #<issue-nr>`. Das Issue
schließt der PR. Den Status auf `Done` setzt, wer die Abnahme gemacht hat.

### Was davon technisch erzwungen ist

Damit hier nichts Falsches steht, der tatsächliche Stand auf GitHub. Zuletzt über die
GitHub-API nachgesehen am 12.11.2026.

#### `main`: Branch-Schutz (seit 24.09.2026)

| Regel | gesetzt | gilt für Admins |
| --- | --- | --- |
| Pull Request mit **einer Freigabe** nötig | ja | **nein** |
| Offene Kommentare müssen aufgelöst sein | ja | **nein** |
| Force-Push auf `main` | gesperrt | gesperrt |
| Löschen von `main` | gesperrt | gesperrt |

`enforce_admins` ist **aus**. Repository-Admin ist derzeit nur der Scrum Master
([@Finn2103](https://github.com/Finn2103)); alle anderen haben Schreibrechte. Für alle
außer dem Admin ist die Review-Pflicht damit wirklich bindend. Der Admin kann ohne PR
auf `main` mergen.

Am 24.09.2026 nachgemessen: ein `git push origin main` als Admin geht durch, GitHub meldet
dabei `Bypassed rule violations for refs/heads/main`. Ein Merge ohne Freigabe geht über
`gh pr merge --admin`. Beides wird von GitHub protokolliert.

Das ist Absicht: in der Aufbauphase muss eine Person durchgreifen können, ohne auf eine
Freigabe zu warten. **Wer den Bypass nutzt, hält es fest**, in der Commit-Message oder im
Lerntagebuch. Ein Bypass, den niemand sieht, ist ein umgangener Prozess; ein
dokumentierter ist eine Entscheidung.

#### `staging`: Ruleset „staging: PR-Prüfung Pflicht“ (seit 12.11.2026, #97)

Jeder Pull Request nach `staging` läuft automatisch durch die PR-Prüfung
([`.github/workflows/pr-pruefung.yml`](.github/workflows/pr-pruefung.yml)): `tsc`,
`eslint`, die Tests der Fachregeln (`npm test`) und `next build`. Nach jedem Merge läuft
sie auf `staging` noch einmal. Der Check heißt **„tsc, eslint, next build“**, und genau
diesen Check verlangt das Ruleset.

| Regel | gesetzt | gilt für Admin und Schreibrechte |
| --- | --- | --- |
| Check „tsc, eslint, next build“ grün, bevor nach `staging` gemergt wird | ja | **nein** (Bypass) |
| Der Check muss aus GitHub Actions kommen | ja | – |
| PR muss auf dem neuesten Stand von `staging` sein | nein | – |
| Pull Request mit Freigabe nötig | nein | – |

Was das im Alltag heißt:

- **Check rot:** Der Merge-Knopf ist gesperrt, am Check steht „Required“. Den Fehler im
  Log nachsehen (tsc- und Testfehler hängen im PR direkt an der Codezeile), Korrektur auf
  denselben Branch pushen. Der neue Lauf startet von selbst, ein noch laufender alter Lauf
  wird abgebrochen.
- **Direkt auf `staging` pushen** geht seit dem 25.11. auch für Schreibrechte, weil sie auf
  der Bypass-Liste stehen. Der normale Weg bleibt der Pull Request.
- **Warum kein „neuester Stand“:** Sonst müsste nach jedem Merge jeder offene PR
  aktualisiert werden und noch einmal laufen. Ob die Kombination passt, zeigt der Lauf nach
  dem Merge auf `staging`.
- **„Muss aus GitHub Actions kommen“:** Ein Status mit demselben Namen, von Hand über die
  API gesetzt, zählt nicht.
- **Job-Namen nicht umbenennen.** Wer `name: tsc, eslint, next build` in der Workflow-Datei
  ändert, muss das Ruleset im selben Zug anpassen. Sonst wartet jeder PR auf einen Check,
  der nie kommt.

**Bypass:** Auf der Bypass-Liste stehen die Rolle Repository-Admin, derzeit nur der Scrum
Master, und seit dem 25.11.2026 die Rolle Write, also alle mit Schreibrechten. Grund
(Finn, 30.11.): Die anderen sind keine Admins, sollen aber ohne Freigabe mergen können,
weil für Reviews keine Zeit ist. Gedacht ist der Bypass weiter für den Ausnahmefall, dass
ein Check aus einem Grund rot bleibt, der
nichts mit dem PR zu tun hat (Entscheidung vom 11.11.2026, siehe
[`docs/scrum/entscheidungen.md`](docs/scrum/entscheidungen.md)). Gemergt wird dann über
„Merge without waiting for requirements to be met“ oder `gh pr merge --admin`. Wie auf
`main` gilt: **Wer den Bypass nutzt, schreibt den Grund und den Link zum roten Lauf in den
PR.**

Nachgewiesen am 12.11.2026 mit einem Demo-PR (rot, abgebrochen, grün, Cache-Treffer). Die
Läufe sind in #97 verlinkt.

### Was noch offen ist

Am 25.09.2026 festgelegt wurde der Branch-Fluss. Noch nicht beschlossen:

- Wer reviewt wen, und wie lange darf ein PR offen liegen?
- Wann geht `staging` nach `main`, und wer gibt das frei?
- Bleibt der Admin-Bypass auf `main`, oder wird `enforce_admins` eingeschaltet?

Auf `staging` verlangt das Ruleset nur den grünen Check, und auch den können alle mit
Schreibrechten umgehen. Eine Freigabe-Pflicht gibt es
dort nicht, da zählt die Absprache. Was beschlossen wird, kommt in
[`docs/scrum/entscheidungen.md`](docs/scrum/entscheidungen.md).

## Commits

Conventional Commits, auf Deutsch oder Englisch, aber einheitlich pro Commit:

```
feat(verleih): Reservierung mit Zeitraumprüfung
fix(abrechnung): Rundung der Umsatzsteuer auf Positionsebene
infra(proxy): Traefik mit Let's Encrypt
docs(datenmodell): ERD in Chen-Notation, erster Entwurf
chore(web): Next.js-Projekt mit TypeScript und Tailwind anlegen
```

| Typ | Wofür |
| --- | --- |
| `feat` | Neue Funktion, die ein Nutzer merkt |
| `fix` | Fehlerbehebung |
| `infra` | Server, Container, Netz, Infrastructure as Code |
| `docs` | Dokumentation, UML, ADR, Lerntagebuch |
| `test` | Automatische Tests hinzufügen oder ändern. Ändert kein Verhalten |
| `chore` | Gerüst, Abhängigkeiten, Werkzeuge. Ändert kein Verhalten |

`chore` ist der Typ für alles, was das Projekt aufbaut, ohne dass sich für einen Nutzer
etwas ändert: das Anlegen des Anwendungsgerüsts, das Aktualisieren von Abhängigkeiten, eine
Konfigurationsdatei für den Editor. **Kein `feat`**, solange niemand eine neue Funktion
sieht.

### KI-Anteil kennzeichnen

Ein Commit, dessen Inhalt von einer KI stammt, bekommt am Ende eine `Co-Authored-By`-Zeile.
Ein Commit, den man selbst geschrieben hat, bekommt sie **nicht**, auch nicht, wenn vorher
mit einer KI darüber gesprochen wurde. Das Projekt ist eine Prüfungsleistung; wer die Zeile
überall hinschreibt, gibt eigene Arbeit ab.

## Datenbank

Das Schema wird **explizit** als SQL-DDL geschrieben und versioniert
(`docs/datenmodell`, später Migrationen). Werkzeuge, die die Datenbank implizit
aus Code erzeugen, sind laut Vorgabe nicht zulässig, also kein Auto-Migrate,
kein Schema-aus-ORM.
