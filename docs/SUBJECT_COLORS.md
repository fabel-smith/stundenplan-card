# Farben pro Fach (ab v3.10.0)

Im Editor unter **Farben > Farben pro Fach** ein Fach hinzufuegen und Hintergrund
und/oder Textfarbe waehlen. Die vorhandenen Fachkuerzel werden vorgeschlagen;
eigene Eingaben sind auch ohne geladenen Plan moeglich. Jede Farbe hat eine
Transparenzregelung und kann separat zurueckgesetzt werden.

```yaml
subject_colors:
  - subject: M
    background: "rgba(3, 169, 244, 0.25)"
    color: "#ffffff"
  - subject: D
    background: "#ffcc00"
    color: "#112233"
```

- Gilt fuer manuelle Plaene, JSON, Sensoren und Suite, nur auf dieser Karte.
- Fachkuerzel muessen uebereinstimmen; Gross-/Kleinschreibung ist egal.
  `M` und `Mathe` sind verschiedene Kuerzel. Gruppen wie `M G1` bleiben getrennt.
- Bekannte Statuszeichen am Ende (z. B. Ausfall) stoeren die Zuordnung nicht.
  Fachwechsel mit Originalfach in Klammern werden bewusst nicht geraten.
- Bei mehrfachen Regeln fuer dasselbe Fach gilt der erste exakte Treffer.
- Leerzeilen-getrennte parallele Faechereintraege bekommen eigene Farben.
- Datumsbezogene Fachabweichungen verwenden die Farbe des angezeigten Fachs.
- Vorhandene Zellfarben ueberschreiben die jeweilige Fachfarbe. Heutige Spalte,
  aktueller Fachtext und farbige Hinweise behalten ihre eigenen Hervorhebungen.
- Ohne konfigurierte Fachfarben bleibt die Darstellung unveraendert.
- Die Quelldaten werden nicht veraendert.

## Ausfall und Änderungen (ab v3.13.0)

Unter **Farben → Ausfall & Änderungen** lassen sich Ausfälle und Änderungen
auf dieser Karte getrennt einstellen. **Kein Hintergrund** entfernt die
jeweilige Statusfläche, nicht den normalen Zeilenhintergrund. **Zurücksetzen**
verwendet wieder die Farbe aus der Datenquelle.

```yaml
cancelled_background: transparent
cancelled_text_color: "#f44336"
changed_background: transparent
changed_text_color: "#ffffff"
strike_cancelled_subject: true
```

Die Textfarbe gilt für den betroffenen Eintrag, nicht für regulären
Parallelunterricht. Sind beide Status in einer Zelle enthalten, hat der Ausfall
beim Hintergrund Vorrang. Beim Durchstreichen bleibt „Entfällt:“ lesbar und nur
der ausgefallene Fachname wird durchgestrichen. Ohne Einstellungen bleibt die
bisherige Darstellung erhalten.
