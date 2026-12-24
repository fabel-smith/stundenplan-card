# Stundenplan Card (Home Assistant)

<img src="src/assets/icon.png" alt="Stundenplan Card" width="96" height="96">

[![HACS Default](https://img.shields.io/badge/HACS-Default-41BDF5.svg)](https://github.com/hacs/default/pull/11272)
![Version](https://img.shields.io/github/v/release/fabel-smith/stundenplan-card)
![Maintenance](https://img.shields.io/maintenance/yes/2026)
![License](https://img.shields.io/github/license/fabel-smith/stundenplan-card)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy_Me_a_Coffee-Unterst%C3%BCtzen-FFDD00?logo=buymeacoffee&logoColor=000000)](https://www.buymeacoffee.com/fabelsmith)

> **Welche Komponenten brauchst du?**
> - **Manueller Stundenplan oder vorhandener JSON-Sensor:** Die **stundenplan-card** genügt.
> - **Stundenplan24:** **stundenplan-suite** für die Daten und **stundenplan-card** für die Anzeige.
> - **Schulmanager Online:** Vorhandene **Schulmanager-Integration** mit der **stundenplan-suite** verbinden und in der **stundenplan-card** anzeigen.

Eine flexible Stundenplan-Karte für Home Assistant mit **visuellem Editor**,
**A/B-Wochen**, **Wochen- und Rolling-Ansicht** sowie individuellen Farben.
Sie zeigt manuelle Pläne, Daten aus JSON-Sensoren oder Wochensensoren der
Stundenplan Suite an und kann den aktuellen Unterricht hervorheben.

> **Hinweis:**\
> Diese Card ist das **Frontend**.\
> Wenn du deinen Stundenplan automatisch aus *stundenplan24.de* oder aus
> der Home-Assistant-Integration *Schulmanager Online* übernehmen möchtest,
> nutze die
> **stundenplan-suite**:\
> https://github.com/fabel-smith/stundenplan-suite

------------------------------------------------------------------------

## ✨ Features

> **Neu ab v3.16.1:** In der [Familienansicht](#für-beide-familienansichten)
> erscheinen gemeinsame Termine einmal über alle Kinderspalten. Die gemeinsame
> A/B-Kennzeichnung und Termine pro Kind sind seit v3.16.0 verfügbar.

> **Neu ab v3.15.0:** Die [Familienansicht mit JSON](#familienansicht-mit-json)
> zeigt die Wochenplan-Sensoren von Schulmanager Online direkt nebeneinander.
> Die Stundenplan Suite ist dafür nicht nötig.

> **Neu ab v3.14.0:** Die [Familienansicht](#familienansicht) zeigt mehrere
> Kinder nebeneinander, mit einer gemeinsamen Zeitspalte und einer Spalte je Kind
> unter jedem Schultag. Auch mit Rolling nutzbar.

> **Neu ab v3.13.0:** Unter **Farben → Ausfall & Änderungen** lassen sich
> Hintergrund und Textfarbe getrennt einstellen, Statushintergründe entfernen
> und ausgefallene Fächer durchstreichen. [Details und Update](RELEASE_NOTES_3.13.0.md).

> **Neu ab v3.12.1:** Lange Texte bleiben auch in schmalen Stundenplanzellen lesbar.
> Der Karteneditor erklärt bei der bisherigen Schulmanager-Anbindung, wie du
> Kursbezeichnungen verfügbar machst. [Details und Update](RELEASE_NOTES_3.12.1.md).

> **Neu ab v3.12.0:** Die Karte kann optional die Kursbezeichnungen der Schule
> anzeigen. Dafür braucht sie **Suite v0.5.0** mit direkter Schulmanager-Anbindung
> und **Schulmanager Online ab v0.14.0**. [Details und Update](RELEASE_NOTES_3.12.0.md).

> **Neu ab v3.11.0:** [Ferienkalender](docs/HOLIDAYS.md), geteilte Fachwechsel,
> transparente Suite-Kursfilter und Wochenwechsel ab Samstag oder Sonntag.
> Unter **Fachnamen & Abweichungen** lassen sich Kürzel dauerhaft umbenennen
> oder Fächer an einzelnen Tagen ersetzen. Übersprungene Kalendertermine werden
> nur im Editor gemeldet; echte Kalenderfehler bleiben auf der Karte sichtbar.
> Die neue Schulmanager-Anbindung benötigt **Suite v0.4.0** und
> **Schulmanager Online v0.13.0**. [Details und Update](RELEASE_NOTES_3.11.0.md).

> **Neu ab v3.10.0:** [Farben pro Fach](docs/SUBJECT_COLORS.md), auch mit externen
> Datenquellen, und [direkte Kalenderauswahl](docs/CALENDAR_DIRECT_TEST.md) im Editor.
> Zeitangaben mit Sekunden aus Schulmanager werden kompakt unter der Stundennummer angezeigt.

> **Neu ab v3.9.0:** [Termine & Abweichungen](docs/DATED_ENTRIES.md)
> ergänzt Klassenarbeiten, Erinnerungen und Fachwechsel an bestimmten Tagen.

**Termine aus einem Kalender übernehmen:** Die [Kalenderanleitung mit YAML-Beispiel](docs/CALENDAR.md)
zeigt, wie etwa `Mathearbeit [3,4]` automatisch am richtigen Tag in der Karte erscheint.
Der Sensor-Weg funktioniert ab v3.9.0; ab v3.10.0 genügt die Kalenderauswahl im Editor.

-   Tabellenansicht (Tage × Stunden)
-   Ganze Woche oder **Ab heute (rolling)**, optional auf die Kalenderwoche begrenzt
-   Normale und kompakte Darstellung
-   Optionale Schriftgrößen und Mindesthöhe der Stundenzeilen unter **Schrift & Abstände**
-   Titelzeile, Datum und Zeitspalte optional ausblendbar
-   Ansicht umschalten oder Wochen-Popup per Tipp auf die Karte
-   Gleiche Folgestunden verbinden und leere Endstunden ausblenden (optional)
-   Fächer/Angebote pro Karte gezielt ausblenden, etwa Essen, Betreuung oder AGs (optional)
-   Gleichmäßige Tages-Spalten für mehrere gleich breite Karten (optional)
-   **Kompletter visueller Editor (kein YAML notwendig)**
-   Manueller Stundenplan direkt im Dialog bearbeitbar
-   Aufklappbare Stunden (Accordion-Editor)
-   Fächer je Wochentag editierbar
-   Fach kann um Lehrer und Raum ergänzt werden
-   Mehrere Einträge pro Stunde möglich (Zellen teilbar / Leerzeile)
-   Kompletter Stundenplan direkt im UI pflegbar
-   Pausen-Zeilen (`break: true` + `label`)
-   Farbpalette, freier Farbwähler und Transparenzregler für Highlights und manuelle Zellen
-   Optionale transparente Hintergründe und Trennlinien unter **Hintergründe & Linien**, auch per CSS-Variablen
-   Hintergrund- und Textfarben pro Fachzelle; JSON-/Sensorquellen unterstützen `cell_styles`
-   **Farben pro Fach** unabhängig von der Datenquelle, mit Textfarbe und Transparenz
-   Heute-Highlight (`highlight_today`)
-   Aktuelles Fach hervorheben (`highlight_current`)
-   Stunden untereinander einfügen / Pausen darunter einfügen
-   Zeilen löschen
-   A/B-Wochen
-   HACS-kompatibel

------------------------------------------------------------------------

## 📸 Screenshots

Beispiele mit vollständig erfundenen Stundenplänen, Räumen und Lehrkräften.
Die Bilder werden mit der echten Karte in einer lokalen Browser-Testumgebung
erzeugt. Home-Assistant-Bedienelemente sind dort vereinfacht nachgebildet.

### Wochenansicht

[![Wochenansicht mit Pausen, verbundenen Folgestunden und aktuellem Unterricht](docs/screenshots/week.png)](docs/screenshots/week.png)

Alle Schultage im Überblick, mit Pausen, verbundenen Folgestunden und
Hervorhebung des aktuellen Unterrichts.

### Ab heute (rolling) und Farbeinstellungen

Highlights, Farbpalette und Transparenz lassen sich direkt im visuellen Editor
einstellen. Die Vorschau zeigt Donnerstag und Freitag mit Raum- und
Lehrerangaben, verbundenen Folgestunden und ausgeblendeten leeren Endstunden.
Die gezeigten Daten sind keine echten Schulmanager- oder Kinderdaten.

[![Visueller Editor mit Farbpalette und Rolling-Vorschau inklusive Raum- und Lehrerangaben](docs/screenshots/editor.png)](docs/screenshots/editor.png)

### Neuer visueller Editor (manueller Stundenplan)

Der Stundenplan kann vollständig direkt im Home-Assistant-Dialog
erstellt werden ---\
kein YAML und keine JSON-Dateien notwendig.

-   Stunde anklicken → Details bearbeiten
-   Fach pro Wochentag eintragen
-   Lehrer und Raum optional ergänzen
-   Farben individuell setzen
-   Pausen als eigene Zeile definieren

------------------------------------------------------------------------

## 🧩 Installation

### Installation über HACS (empfohlen)

Die Karte ist im **HACS-Standardkatalog** gelistet. Ein benutzerdefiniertes
Repository muss nicht mehr hinzugefügt werden.

1. HACS öffnen und nach **Stundenplan Card** suchen.
2. Den Eintrag von **fabel-smith** öffnen und herunterladen.
3. Home Assistant im Browser neu laden (bei Bedarf den Browser-Cache aktualisieren).
4. Im Dashboard **Karte hinzufügen** wählen und nach **Stundenplan** suchen.

Die Lovelace-Resource wird in der Regel automatisch hinzugefügt.
Bereits über HACS installierte Karten müssen nicht neu installiert werden.

> **HACS / künftig Home Assistant Marketplace:**\
> Ab Home Assistant 2026.11 soll HACS als **Marketplace** direkt enthalten sein.
> Marketplace verwendet denselben Katalog; die Aufnahme der Karte bleibt gültig.
> Siehe [offizielle Ankündigung](https://github.com/hacs/integration/issues/5590).

Falls der Eintrag unmittelbar nach der Aufnahme noch nicht erscheint, kann
die Verteilung des HACS-Katalogs bis zu acht Stunden dauern. Prüfe auch, ob
aktive Suchfilter den Eintrag ausblenden.

### Manuelle Prüfung der Resource (nur falls nötig)

Einstellungen → Dashboards → Ressourcen

URL:

    /hacsfiles/stundenplan-card/stundenplan-card.js

Typ:

    JavaScript-Modul

### Manuelle Installation (ohne HACS)

1. In den [Releases](https://github.com/fabel-smith/stundenplan-card/releases)
   die gewünschte Version öffnen. Die Datei `dist/stundenplan-card.js` aus
   dem Quellcode-Archiv dieser Version verwenden, nicht aus einem Teststand.
2. Die Datei als `/config/www/stundenplan-card.js` in Home Assistant ablegen.
3. Unter **Einstellungen → Dashboards → Ressourcen** die URL
   `/local/stundenplan-card.js` als **JavaScript-Modul** hinzufügen.
4. Den Browser neu laden und die Karte zum Dashboard hinzufügen.

Nicht gleichzeitig eine manuelle und eine HACS-Resource derselben Karte laden.
Bei manueller Installation müssen spätere Updates ebenfalls manuell erfolgen.

> **Hinweis (Browser-Cache):**\
> Nach einem Update der Card kann es notwendig sein den Browser-Cache zu
> leeren (`STRG + F5`), da Home Assistant Custom Cards aggressiv cached.

------------------------------------------------------------------------

## 🔁 Wechselwochen (A/B)

Die Card unterstützt Schulen mit **A/B-Wochenmodell**.

Empfohlener Standardfall: - Umschaltung rein nach Kalenderwoche (gerade
/ ungerade KW) - keine Ferienlogik erforderlich

------------------------------------------------------------------------

## 🧑‍🏫 Manueller Stundenplan (ohne Sensoren, ohne JSON)

Du kannst den Stundenplan komplett direkt in der Card pflegen.

Vorgehen:

1.  Card zum Dashboard hinzufügen
2.  Bearbeiten öffnen
3.  Unter **Datenquellen** die Quelle **Manuell** auswählen
4.  Den nun sichtbaren Abschnitt **Manueller Stundenplan** aufklappen
5.  Bei einem leeren Plan **Erste Stunde hinzufügen** anklicken. Die Zeile öffnet sich direkt für Zeiten und Fächer.
6.  Weitere Zeilen über **+ Stunde** oder **+ Pause** ergänzen. Neue Zeilen öffnen sich automatisch und werden ins Sichtfeld gescrollt; bestehende Stunden lassen sich weiterhin einzeln aufklappen.

Über **Zellfarben** lassen sich die Farbeinstellungen der einzelnen Fächer einblenden.

Ein Klick auf eine Fachzelle in der Vorschau öffnet die passende Zeile und
fokussiert das Fach im manuellen Editor. Bei verbundenen Folgestunden entscheidet
die angeklickte Zeilenposition; bei Rolling über eine A/B-Wochengrenze wird der
passende Wochenplan geöffnet. Die Tap-Aktion der Karte ist im Bearbeitungsdialog
deaktiviert, auf dem Dashboard bleibt sie unverändert aktiv.

Für diesen manuellen Modus brauchst du weder eine externe Integration noch
JSON-Dateien oder REST-Sensoren. Auch manuelle A/B-Pläne sind ohne Suite möglich.

### Einstellbar pro Stunde

-   Fachbezeichnung
-   Lehrer (optional)
-   Raum (optional)
-   Start- und Endzeit
-   Fach pro Wochentag (Mo--Fr)
-   Pause (colspan-Zeile)
-   Hintergrundfarbe je Fach
-   Transparenz
-   Textfarbe

Mit **„+ Stunde darunter"** oder **„+ Pause darunter"** kannst du den
Plan sehr schnell aufbauen.

### Manuelle Wechselwochen

Im Abschnitt **Manueller Stundenplan** kannst du **Wechselwochen A/B**
aktivieren. Anschließend lassen sich Woche A und Woche B getrennt im
visuellen Editor pflegen. Die Karte wechselt automatisch anhand der
Kalenderwoche. Dabei kannst du festlegen, ob Woche A auf eine gerade oder
ungerade Kalenderwoche fällt.

Im YAML entsprechen dem die Einstellungen:

```yaml
source_type: manual
week_mode: kw_parity
week_a_is_even_kw: true
rows:       # Woche A
  - time: 1.
    cells: [Mathe, Deutsch, Englisch, Sport, Biologie]
rows_b:     # Woche B
  - time: 1.
    cells: [Deutsch, Mathe, Kunst, Englisch, Sport]
```

## Anzeigeoptionen

Diese Optionen gelten unabhängig davon, ob die Daten manuell, aus einem
JSON-Sensor oder aus der Suite kommen.

### Zeitspalte ausblenden

Für Essenspläne und andere Wochenübersichten kann die Spalte
**„Stunde"** im Bereich **„Allgemein"** deaktiviert werden. Im YAML:

```yaml
show_time_column: false
```

### Leere Endstunden ausblenden

Unter **Allgemein → Ansicht** kann die Karte automatisch nach der letzten
belegten Stunde der aktuell sichtbaren Tage gekürzt werden. In YAML:

```yaml
trim_empty_rows: true
```

Die Einstellung entfernt nur vollständig leere Zeilen am Tabellenende. Pausen
und Freistunden zwischen belegten Stunden bleiben erhalten. In der
rollierenden Ansicht werden ausschließlich die gerade sichtbaren Tage
berücksichtigt.

### Doppelstunden verbinden

Unter **Allgemein → Ansicht** können direkt aufeinanderfolgende identische
Fächer automatisch zu einer gemeinsamen Zelle verbunden werden. In YAML:

```yaml
merge_double_lessons: true
```

Die Karte verbindet nur nicht-leere Zellen mit demselben Text und demselben
Zellstil. Pausenzeilen unterbrechen die Verbindung. Dadurch bleiben echte
Freistunden erhalten, und Ausfälle oder Änderungen werden nicht versehentlich
mit regulären Stunden zusammengefasst. Die Markierung der aktuellen Stunde gilt
für den gesamten verbundenen Zeitraum.

Unterschiede, die bei der Darstellung keine Wirkung haben (beispielsweise eine
Transparenzangabe ohne Hintergrundfarbe), verhindern die Verbindung nicht.

### Gleichmäßige Spaltenbreiten


Für mehrere gleich breite Stundenplan-Karten mit gleicher Anzahl sichtbarer
Tage kann unter
**Allgemein → Ansicht** die Option **Gleichmäßige Spaltenbreiten** aktiviert
werden. In YAML:

```yaml
equal_column_widths: true
```

Dann werden die Tages-Spalten gleichmäßig auf die verfügbare Kartenbreite
verteilt und lange Fachbezeichnungen innerhalb ihrer Spalte umgebrochen. Das
funktioniert sowohl mit der ganzen Woche als auch mit einer eintägigen
Rolling-Ansicht. Ohne diese Option bestimmt der Inhalt wie bisher die Breite.

### Transparente Hintergründe

Im visuellen Editor unter **Hintergründe & Linien** lassen sich Kartenfläche,
Tabellenkopf und Navigation, Zeilenzellen sowie Trennlinien unabhängig einstellen.
Alle Felder bieten Farbpalette, freie Farbwahl und Transparenzregler.
**100 % Transparenz** macht die jeweilige Fläche vollständig durchsichtig.

Beispiel für ein Dashboard mit Hintergrundbild (zusätzlich zur bisherigen Konfiguration):

```yaml
card_background: transparent
header_background: transparent
row_background: transparent
divider_color: "rgba(255, 255, 255, 0.15)"
```

Für eine leicht getönte Kartenfläche kann beispielsweise
`card_background: "rgba(20, 25, 30, 0.35)"` verwendet werden.
Unterstützt werden auch Hex-Farben, Hex-Farben mit Alpha und CSS-Farbvariablen.
Die Transparenz betrifft nur die Flächen, nicht die Lesbarkeit des gesamten Karteninhalts.

| YAML-Option | CSS-Variable am Element `stundenplan-card` |
| --- | --- |
| `card_background` | `--stundenplan-card-background` |
| `header_background` | `--stundenplan-header-background` |
| `row_background` | `--stundenplan-row-background` |
| `divider_color` | `--stundenplan-divider-color` |

Explizite Kartenoptionen haben Vorrang vor geerbten CSS-Variablen.
**Zurücksetzen** entfernt die jeweilige Option. Ohne Vorgaben bleiben die bisherigen
Theme-Farben erhalten; Zeilenzellen sind standardmäßig transparent zur Kartenfläche.
Die Kartenfläche berücksichtigt weiterhin `--ha-card-background` beziehungsweise
`--card-background-color`, der Tabellenkopf `--secondary-background-color`.

Die Optionen gelten für alle Datenquellen und das Wochen-Popup.
Individuelle Zellfarben und Zellrahmen haben Vorrang. Heute-/Stunden-Highlights
sowie Hinweisfarben bleiben unabhängig davon erhalten und können weiterhin
über ihre bisherigen Einstellungen angepasst werden. Der abgedunkelte Bereich
hinter dem Wochen-Popup bleibt unverändert.

### Editor und Fächer/Angebote filtern

Die aufklappbaren Editorbereiche haben Icons und kurze Erklärungen. Nach
**Allgemein** folgen **Datenquellen** und **Ansicht & Rolling**, danach bei manueller Quelle der
**Manuelle Stundenplan**. Unter **Inhalte filtern** wählst du anschließend
die Fächer/Angebote aus, die auf dieser Karte nicht angezeigt werden sollen.
Danach folgen Termine und Hinweise, Fachabweichungen, Schrift & Abstände, Highlights, Farben sowie
Hintergründe & Linien. Die Bereiche sind auch per Tastatur bedienbar.

[Editorübersicht](docs/screenshots/editor-overview.png) und
[Beispiel mit ausgeblendeten Fächern/Angeboten](docs/screenshots/filtered-offers.png)
zeigen die neuen Bereiche mit fiktiven Daten.

Unter **Fachnamen & Abweichungen > Dauerhaft umbenennen** änderst du nur die Anzeige in dieser Karte, ohne Datum. Für einzelne Tage gibt es im selben Bereich **An bestimmten Tagen ersetzen**.
Beispiel: Fach / Kürzel `BSS`, Anzeigen als `Sport`, dann **Zuordnung übernehmen**.
Filter, Fachfarben und datierte Abweichungen verwenden weiterhin das Originalkürzel.

```yaml
subject_aliases:
  - subject: BSS
    name: Sport
```

**Kursbezeichnung anzeigen (ab v3.12.0):** Unter
**Fachnamen & Abweichungen** kann optional die Schulbezeichnung angezeigt werden,
z. B. „WU Klettern“ statt „Sp“. Standardmäßig ist die Option ausgeschaltet.
Voraussetzung ist die Suite ab v0.5.0 mit der direkten
Schulmanager-Anbindung und Schulmanager Online ab v0.14.0. Die Bezeichnung wird
über die datumsgebundene Suite-Ansicht geliefert, nicht aus dem Zelltext erraten.
Fehlt sie, bleibt der bisherige Fachname sichtbar. Eigene Umbenennungen und
datierte Ersetzungen haben Vorrang. Filter und Fachfarben verwenden weiterhin
das ursprüngliche Fach. Bei rein manuellen Plänen wird der zusätzliche Schalter
standardmäßig nicht angeboten.

```yaml
show_subject_label: true
```

**Inhalte filtern** schlägt Fachnamen aus der aktuell verfügbaren Quelle vor.
Angehakte Namen werden ausgeblendet. Fehlende Namen kannst du einzeln über
**Fächer/Angebote ergänzen** hinzufügen. Bei einer direkten JSON-URL werden
keine zusätzlichen Daten im Editor abgerufen; ergänze dort die Namen selbst.
Bereits gewählte Namen bleiben auch dann editierbar, wenn sie gerade nicht
in der Quelle stehen. Ein Quellwechsel löscht die Filter nicht.

Beispiel für ein Kind ohne Nachmittagsbetreuung:

```yaml
hidden_subjects:
  - Ess/Spi GT
  - LZ_GS
  - AG GS 1
```

Verglichen wird der **vollständige Fachname in der ersten Zeile** eines
Eintrags. Groß-/Kleinschreibung und mehrfache Leerzeichen spielen keine Rolle;
Teiltreffer, Lehrer, Räume und Hinweise werden nicht durchsucht. Bei mehreren
durch Leerzeilen getrennten Einträgen in einer Zelle wird jeder einzeln
geprüft. Neue oder geänderte Fachnamen werden nicht automatisch ausgeblendet.

Bei aktivem Filter werden vollständig leere **Endzeilen** automatisch gekürzt,
auch ohne zusätzliche Einstellung „Leere Endstunden ausblenden“. Pausen und
Lücken zwischen verbleibenden Stunden bleiben erhalten. In der Wochenansicht
bleibt beispielsweise die 6. Zeile sichtbar, wenn am Freitag noch regulärer
Unterricht stattfindet; die ausgeblendeten Einträge anderer Tage sind leer.
Ist alles ausgeblendet, erscheint „Keine Einträge nach Filterung“.

Rolling mit **Nach der letzten Stunde** verwendet bei aktivem Filter die
letzte verbleibende Endzeit **des jeweiligen Tages**, inklusive A/B-Woche und
zellbezogener Zeiten. Bei fehlender Endzeit oder einem vollständig leeren Tag
wird nicht vorzeitig weitergeschaltet. Ohne Filter bleibt das bisherige
Verhalten erhalten. Es gibt keine feste Grenze bei einer bestimmten Stunde.

Der Filter gilt für alle Datenquellen und das Wochen-Popup, nur innerhalb
dieser Karte. Die Quelldaten und andere Karten bleiben unverändert. Mit
**Alle Einträge wieder anzeigen** lässt er sich vollständig zurücksetzen.
Standardmäßig ist nichts ausgeblendet. Bitte wähle nur Fächer/Angebote aus,
die für das Kind tatsächlich nicht relevant sind.

### Rolling auf eine Kalenderwoche begrenzen

Das Akkordeon **Ansicht & Rolling** steht immer direkt hinter **Datenquellen**.
Unter **Ansichtsmodus** wählst du **Ganze Woche** oder **Ab heute (rolling)**.
Bei Rolling erscheinen die zusätzlichen Tage, der Tageswechsel, die feste
Umschaltzeit und **Auf Kalenderwoche begrenzen** direkt darunter.
Beim Wechsel zur Wochenansicht werden nur diese Zusatzfelder ausgeblendet;
gespeicherte Rolling-Einstellungen bleiben erhalten.

```yaml
view_mode: rolling
days_ahead: 4
rolling_week_only: true
```

Ab Donnerstag erscheinen bei Schultagen Mo–Fr nur Donnerstag und Freitag.
Die Grenze ist der Sonntag der Woche des Starttags. Am Wochenende springt die
Ansicht wie bisher zum nächsten konfigurierten Schultag (normalerweise Montag).
Auch die eingestellte Umschaltzeit bleibt wirksam: Nach der letzten Stunde am
Freitag kann Montag bereits der neue Starttag sein. Die Option ist standardmäßig
aus; bestehende Rolling-Ansichten bleiben wochenübergreifend.

### Editor und Farben

Der Editor passt seine Felder an die verfügbare Breite an. Ansichtsmodus,
Ansichtsdichte und Tap-Aktion werden über kompakte Dropdowns ausgewählt.
Der Bereich **Manueller Stundenplan** erscheint nur bei der Datenquelle
**Manuell**. Gespeicherte A/B-Pläne bleiben bei einem Quellenwechsel erhalten.

Unter **Farben** und bei manuellen Zellen stehen eine Farbpalette, ein freier
Farbwähler und ein Transparenzregler bereit: **0 % = deckend, 100 % = durchsichtig**.
Bestehende Farbwerte werden beim Öffnen nicht verändert. Individuelle CSS-Werte
können weiterhin unter **Farbcode** eingetragen werden. Die Schalter für farbige
Fach- und Zeittexte befinden sich unter **Highlights**.

### Schrift & Abstände

Unter **Allgemein → Titel & Kopfzeile → Wochennavigation anzeigen** kannst du
die Pfeile mit dem Wochenversatz oben rechts ausblenden. Datenquelle und
ausgewählter Wochenversatz bleiben dabei erhalten; eine A/B-Wochenanzeige
ist davon unabhängig. Ohne neue Einstellung bleibt die Navigation sichtbar,
sofern die gewählte Quelle sie unterstützt.

Unter **Schrift & Abstände → Abstand Kopfzeile / Tabelle (px)** kannst du den
zusätzlichen Abstand unterhalb von Titel und Navigation festlegen (0–64 px).
Leer lässt den bisherigen Abstand unverändert; `0` entfernt den zusätzlichen
Zwischenraum. Ist die gesamte Kopfzeile ausgeblendet, wird kein leerer Platz
reserviert. Die Einstellung gilt auch im Wochen-Popup.

```yaml
show_week_navigation: false
header_table_gap: 4
```

Im aufklappbaren Bereich **Schrift & Abstände** kannst du Fachtext, Stunden und
Uhrzeiten, Wochentage sowie Raum-, Lehrer- und Hinweistext vergrößern.
Die Einstellungen gelten für alle Datenquellen, für die normale und kompakte
Ansicht sowie für das Wochen-Popup.

**Leere Felder verwenden die bisherigen Standardgrößen.** Damit sehen bestehende
Karten ohne neue Einstellungen weiterhin gleich aus. Die Mindesthöhe gilt je
Stundenzeile, auch bei verbundenen Folgestunden. Längere Inhalte vergrößern die
Zeile bei Bedarf; Pausenzeilen erhalten diese Mindesthöhe nicht.

Titelgröße und Titel-Schriftfamilie stehen ebenfalls in diesem Bereich.
Die bisherige Titelgröße gilt für die normale Ansicht und das Wochen-Popup;
für die Kompaktansicht gibt es einen eigenen optionalen Wert (Standard: 16 px).
**Größen zurücksetzen** entfernt die neuen Größenangaben und setzt die normale
Titelgröße auf 20 px zurück. Farben und Titel-Schriftfamilie bleiben erhalten.

<details>
<summary>YAML und CSS-Variablen</summary>

Optional zur bestehenden Kartenkonfiguration ergänzen (Zahlen in Pixeln):

```yaml
font_size_subject: 24
font_size_time: 18
font_size_header: 20
font_size_details: 16
row_height: 72
font_size_title_compact: 24
```

Die neuen Schriftgrößen erlauben 8–64 px, die Mindesthöhe 24–240 px.
Entferne einen Schlüssel oder leere sein Editorfeld, um den Standard zu verwenden.

Alternativ können folgende CSS-Variablen an die Karte vererbt werden. CSS-Werte
benötigen eine Einheit, beispielsweise `24px` oder `1.5rem`:

| Einstellung | CSS-Variable |
| --- | --- |
| `font_size_subject` | `--stundenplan-font-size-subject` |
| `font_size_time` | `--stundenplan-font-size-time` |
| `font_size_header` | `--stundenplan-font-size-header` |
| `font_size_details` | `--stundenplan-font-size-details` |
| `row_height` | `--stundenplan-row-height` |
| `font_size_title_compact` | `--stundenplan-font-size-title-compact` |

Explizite Größen in der Kartenkonfiguration haben Vorrang vor geerbten
CSS-Variablen. Nach dem Leeren eines Feldes greift eine vorhandene CSS-Variable
wieder; sonst gilt der Standard der jeweiligen Ansicht.

</details>

Mehrere Fächer innerhalb einer Stunde sind möglich (z. B.
Gruppenunterricht / AG / Teilung).\
Durch eine Leerzeile kann eine Stunde mehrfach unterteilt werden.

### Unterschiedliche Unterrichtszeiten je Tag

JSON- und Sensorquellen können optional für jede Tageszelle eine eigene Zeit
über `cell_times` bereitstellen. Das ist beispielsweise für verkürzte
Unterrichtstage geeignet. Jeder Eintrag darf ein Zeitbereich als Text oder ein
Objekt mit `time`, `start` und `end` sein:

```yaml
time: 08:00-08:45
cells: [Mathe, Englisch]
cell_times:
  - start: "08:00"
    end: "08:45"
  - "08:00-08:30"
```

In der Wochenansicht verwendet die gemeinsame Stunden-Spalte heute als
Fokustag, andernfalls den ersten sichtbaren Tag. In der rollierenden Ansicht
gilt der erste sichtbare Tag. Die Hervorhebung der aktuellen Stunde
berücksichtigt dabei ebenfalls die jeweilige Zellzeit.

------------------------------------------------------------------------

## 🔌 Nutzung mit der stundenplan-suite

Bei Quellen mit `week_offset_entity` richtet sich die A/B-Kennzeichnung nach der
ausgewählten Woche, auch bei ausgeblendeter Wochennavigation. Das gilt sowohl
für gerade/ungerade ISO-Kalenderwochen als auch für `week_map`. Ohne Wochenversatz
wird weiterhin die aktuelle Woche verwendet. Ein Sensor, der selbst die gewählte
Woche liefert (z. B. `rows_table`), benötigt keine getrennten A/B-Quellsensoren.

Die Card dient sowohl als Anzeige für automatisch importierte Daten
(*stundenplan-suite*) als auch als vollständig eigenständig gepflegter
Stundenplan.

Die Suite unterstützt zwei Datenquellen:

- **Stundenplan24** wird direkt von der Suite abgerufen.
- **Schulmanager Online** wird über die bereits installierte
  [Schulmanager-Integration von MrIcemanLE](https://github.com/MrIcemanLE/Schulmanager-homeassistant)
  angebunden. Die Suite liest deren Kalender- und Stundenplan-Entitäten und
  erzeugt daraus den einheitlichen Wochensensor für die Karte.

Die Suite-Einrichtung erwartet die Domain `schulmanager`. Das ähnlich benannte
Projekt von rwunsch (`schulmanager_online`) ist dort derzeit nicht direkt
auswählbar; siehe die Installationshinweise der Suite.

In der Kartenkonfiguration unter **Datenquellen → Stundenplan Suite
(Integration)** einfach den passenden `*_woche`-Sensor auswählen. Die Karte
benötigt keine Schulmanager-Zugangsdaten. Weitere Informationen zur Einrichtung
stehen im Repository der
[Stundenplan Suite](https://github.com/fabel-smith/stundenplan-suite).

### Familienansicht

Für Kinder mit gleichen Stundenzeiten gibt es zwei Möglichkeiten:
die [direkten JSON-Sensoren](#familienansicht-mit-json) oder pro Kind einen
Wochensensor der Stundenplan Suite mit datumsgenauer Abfrage (Suite ab v0.4.0).

#### Familienansicht mit JSON

![Zwei Schultage mit drei JSON-Beispielplänen](docs/screenshots/familienansicht-json.png)

1. Wähle **Datenquellen → Quelle → Mehrere Kinder (JSON)**.
2. Gib jedem Kind einen Anzeigenamen und wähle jeweils den eigenen Sensor
   **Wochenplan JSON** von Schulmanager Online. Weitere Kinder ergänzt du mit **+ Kind hinzufügen**.
3. Für Schulmanager Online passen die gemeinsamen Vorgaben: Attribut `plan`,
   Time-Key `Stunde`. Bei anderen Feldnamen kannst du die Werte einmal für
   alle ändern oder beim jeweiligen Kind **Eigene JSON-Einstellungen** aktivieren.
   Leere Felder beim Kind übernehmen die gemeinsamen Werte.

Die Karte liest die Sensorattribute direkt. Ein Wochenplan gilt nur für die
gelieferte Woche. Zeigt Rolling am Freitag schon den nächsten Montag, steht
dort **Kein Plan**, bis der Sensor diese Woche liefert. Ohne Datumsangabe
ordnet die Karte den Plan mit einem Hinweis der aktuellen Woche zu.

<details>
<summary>YAML-Beispiel für drei JSON-Sensoren</summary>

```yaml
type: custom:stundenplan-card
title: Familienplan
source_type: family_json
family_json:
  attribute: plan
  time_key: Stunde
family_members:
  - name: Mia
    entity: sensor.mia_wochenplan_json
  - name: Leo
    entity: sensor.leo_wochenplan_json
  - name: Lina
    entity: sensor.lina_wochenplan_json
view_mode: rolling
days_ahead: 1
```

Ersetze die Beispiel-IDs durch deine Sensoren. Liefert etwa Linas Sensor
andere Feldnamen, ergänze bei ihr auf derselben Ebene wie `entity` die
Einträge `attribute: rows_table` und `time_key: time`.

</details>

#### Familienansicht mit Suite

![Familienplan für drei Kinder am Freitag und am folgenden Montag, mit Beispieldaten](docs/screenshots/familienansicht.png)

1. Öffne im Karteneditor **Datenquellen → Quelle → Mehrere Kinder (Suite)**.
2. Gib jedem Kind einen Anzeigenamen und wähle den jeweiligen Wochensensor aus.
   Für das dritte und jedes weitere Kind klicke auf **+ Kind hinzufügen**.
3. Für heute und den nächsten Schultag wähle **Ansicht & Rolling → Ab heute (rolling)**
   und stelle **Zusätzliche Tage im Voraus** auf **1**. Für den Wechsel von Freitag
   auf Montag lass **Auf Kalenderwoche begrenzen** ausgeschaltet.

<details>
<summary>YAML-Beispiel für drei Suite-Sensoren</summary>

```yaml
type: custom:stundenplan-card
title: Familienplan
source_type: family
family_members:
  - name: Mia
    entity: sensor.mia_woche
  - name: Leo
    entity: sensor.leo_woche
  - name: Lina
    entity: sensor.lina_woche
view_mode: rolling
days_ahead: 1
rolling_week_only: false
```

</details>

#### Für beide Familienansichten

![Woche A und B mit einer Arbeit für Mia und einem Schulfest für alle Kinder](docs/screenshots/familienansicht-termine.png)

Unter **Datenquellen → A/B-Kennzeichnung für alle Kinder** kannst du festlegen,
ob Woche A auf gerade oder ungerade Kalenderwochen fällt. Standardmäßig ist die
Kennzeichnung aus. Sie gilt für die gesamte Karte und ändert die gelesenen Pläne
nicht. Bei einem Wechsel von A nach B oder umgekehrt zeigt die Rolling-Ansicht
die jeweilige Woche direkt am Schultag statt einmal über der Tabelle.

Beim Tageswechsel **Nach der letzten Stunde** zählt die späteste sichtbare
Stunde aller Kinder. Fehlt ein Plan, zeigt die betroffene Spalte **Kein Plan**.
Abweichende Stundenzeiten stehen in getrennten Zeilen. Im kompakten Layout
kannst du Listen mit mindestens drei parallelen Einträgen aufklappen.

Fachnamen, Fachfarben und Kartenfilter gelten gemeinsam. Für einen manuellen
Termin klickst du in der Editorvorschau auf die Stunde des Kindes. Kind,
Datum und Stunde sind dann vorausgewählt. Unter **Für wen?** kannst du auch
**Alle Kinder** wählen. Ein gemeinsamer Hinweis steht einmal unter den Fächern
aller Kinder. Gibt es in dieser Stunde auch einen persönlichen Termin, fehlt
ein Plan oder weichen die Zeiten ab, bleiben die Hinweise in den einzelnen
Spalten. Über **Termine und Hinweise eintragen → + Termin
hinzufügen** kannst du Termine vorab anlegen. Sie erscheinen in den passenden
Stunden, sobald der Plan vorliegt.

Die Zuordnung folgt dem Wochensensor, nicht dem Anzeigenamen oder der
Spaltenposition. Wechselst du den Sensor, ordne bestehende Termine neu zu.
Termine der Einzelansicht bleiben getrennt. Kalender für Termine, externe
Hinweisquellen und datumsbezogene Fachabweichungen bleiben der Einzelansicht
vorbehalten.

------------------------------------------------------------------------

## ⚠️ Wichtiger Hinweis zu automatischen Datenquellen

Die Nutzung der *stundenplan-suite* bzw. der automatischen
Datenübernahme aus **stundenplan24.de** oder **Schulmanager Online** erfolgt **auf eigene
Verantwortung**.

Diese Anzeige ist kein offizielles System der Schule.\
Sie dient ausschließlich der komfortablen Darstellung.

Für die Richtigkeit, Vollständigkeit oder Aktualität der Daten wird
keine Gewähr übernommen.\
Bitte regelmäßig mit den offiziellen Schulquellen abgleichen und nicht
ausschließlich darauf verlassen, insbesondere bei Vertretungen,
Raumänderungen oder Unterrichtsausfall.

------------------------------------------------------------------------

## Update-Hinweise

**v3.6.0** ergänzt **Hintergründe & Linien** mit optionalen Farben und Transparenz
für Kartenfläche, Tabellenkopf, Zeilenzellen und Trennlinien. Die vier Optionen
sind auch per CSS-Variablen verfügbar. Ohne neue Vorgaben bleiben Darstellung,
Fachfarben und Highlights wie bisher.

**v3.5.1** ergänzt die MIT-Lizenz, Lizenzhinweise für eingebundenen Lit-Code und
die automatische HACS-Validierung. Die HACS-Installationsanleitung wurde berichtigt.
Funktionen und Darstellung bleiben unverändert. Die damals noch ausstehende
Aufnahme in den HACS-Standardkatalog ist seit dem 20. Oktober 2026 erfolgt.

**v3.5.0** ergänzt den Bereich **Schrift & Abstände** mit optionalen Schriftgrößen,
Mindesthöhe für Stundenzeilen und CSS-Variablen. Titelgröße und Titel-Schriftfamilie
stehen jetzt ebenfalls dort. Ohne neue Größenangaben bleibt die bisherige Darstellung erhalten.

**v3.4.1** korrigiert die Zellenauswahl per Klick in der manuellen Vorschau.
Im Bearbeitungsdialog öffnet der Klick die passende Zelle statt die Tap-Aktion
auszuführen. Auf dem Dashboard bleiben Ansichtswechsel und Wochen-Popup aktiv.

**v3.4.0** ergänzt einen kompakteren, an die Editorbreite angepassten Dialog,
Farbpalette und Transparenzregler sowie die optionale Rolling-Wochengrenze.
Der manuelle Editor erscheint nur bei manueller Datenquelle; gespeicherte
A/B-Pläne bleiben beim Quellenwechsel erhalten.

Bestehende Einstellungen und Farbwerte bleiben erhalten. Die neue
Wochenbegrenzung ist standardmäßig ausgeschaltet.

Alle Änderungen und Hinweise stehen in den
[GitHub-Releases](https://github.com/fabel-smith/stundenplan-card/releases).

------------------------------------------------------------------------

## Lizenz

Der eigene Code der Stundenplan Card steht unter der [MIT-Lizenz](LICENSE).
Der eingebundene Lit-Code unterliegt weiterhin der BSD-3-Clause-Lizenz;
der vollständige Hinweis steht in [THIRD_PARTY_NOTICES](THIRD_PARTY_NOTICES)
und in der ausgelieferten JavaScript-Datei.

## Unabhängiges Projekt & Datenschutz

Die Stundenplan Card ist ein unabhängiges Community-Projekt, kein offizielles
Produkt von Home Assistant, Indiware/Stundenplan24 oder Schulmanager Online.
Anbieternamen beschreiben kompatible Quellen und keine Partnerschaft.

Die Karte zeigt Daten in deiner Home-Assistant-Oberfläche an. Bei Verwendung
einer JSON-URL ruft dein Browser die konfigurierte Quelle ab. Es gibt keinen
eingebauten Telemetrie-Endpunkt des Projektbetreibers. Nutze nur berechtigte
Datenquellen; die MIT-Lizenz verleiht keine Rechte an fremden Schulplänen.
Prüfe wichtige Änderungen im Zweifel an der Originalquelle.

Bitte verwende in öffentlichen Issues und Screenshots erfundene Beispieldaten.
Keine Zugangsdaten, vollständigen HA-Konfigurationen, echten Namen oder
identifizierbaren Schulpläne veröffentlichen. Auch Lehrer- und Raumkürzel können
mit Zusatzinformationen Personen erkennbar machen. Für Sicherheitsmeldungen
siehe [SECURITY.md](SECURITY.md).

------------------------------------------------------------------------

## ☕ Unterstützung

Wenn dir die Card hilft oder dir Zeit spart, freue ich mich über Unterstützung:

<a href="https://www.buymeacoffee.com/fabelsmith" target="_blank">
  <img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" height="45" alt="Buy Me a Coffee">
</a>
