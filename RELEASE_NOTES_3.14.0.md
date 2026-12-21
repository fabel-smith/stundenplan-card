# Card v3.14.0: Familienansicht für mehrere Kinder

Ein Stundenplan für die ganze Familie: Die Uhrzeiten stehen nur einmal links.
Unter jedem Schultag hat jedes Kind seine eigene Spalte.

![Familienansicht mit drei Beispielplänen](https://raw.githubusercontent.com/fabel-smith/stundenplan-card/v3.14.0/docs/screenshots/familienansicht.png)

## So geht's

1. Im Karteneditor **Datenquellen → Quelle → Mehrere Kinder (Suite)** wählen.
2. Pro Kind einen Anzeigenamen und einen eigenen Suite-Wochensensor mit gleichen Stundenzeiten auswählen. Weitere Kinder über **+ Kind hinzufügen** ergänzen.
3. Für heute und den nächsten Schultag unter **Ansicht & Rolling** auf **Ab heute (rolling)** umstellen und **Zusätzliche Tage im Voraus** auf **1** setzen.

Freistunden bleiben beim richtigen Kind. Fehlt ein Plan, wird das in der jeweiligen Spalte angezeigt. Im kompakten Layout lassen sich lange Kurslisten aufklappen. Fachnamen, Farben und Kartenfilter gelten gemeinsam. Persönliche Termine und einzelne Fachabweichungen bleiben der Einzelansicht vorbehalten.

## Aktualisieren

Die **Stundenplan Card** über HACS bzw. den Marketplace aktualisieren und das Dashboard neu laden. Ein Neustart von Home Assistant ist für das Kartenupdate nicht nötig. Bestehende Einzelkarten bleiben unverändert. Die neue Ansicht benötigt die datumsgenaue Abfrage der Stundenplan Suite (ab v0.4.0).

[Anleitung mit YAML-Beispiel](https://github.com/fabel-smith/stundenplan-card/blob/v3.14.0/README.md#familienansicht) · Danke an @GitMensch für die Idee in [#20](https://github.com/fabel-smith/stundenplan-card/issues/20).
