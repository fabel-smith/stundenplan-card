# Card v3.16.0: A/B-Wochen und Termine pro Kind

In der Familienansicht kannst du jetzt **Woche A oder B** anzeigen und **Termine und Hinweise für einzelne Kinder** eintragen. Das funktioniert mit den Wochensensoren der Stundenplan Suite und mit direkten JSON-Sensoren.

![Mias Mathearbeit am Freitag in Woche A und das gemeinsame Schulfest am Montag in Woche B](https://raw.githubusercontent.com/fabel-smith/stundenplan-card/v3.16.0/docs/screenshots/familienansicht-termine.png)

## So geht's

1. **Datenquellen → A/B-Kennzeichnung für alle Kinder**: Wähle, ob Woche A auf gerade oder ungerade Kalenderwochen fällt. Die Kennzeichnung ist standardmäßig aus und ändert deine Datenquellen nicht. Bei einem A/B-Wechsel in der Rolling-Ansicht steht die Woche direkt am jeweiligen Tag.
2. Klicke im Karteneditor in der **Vorschau auf die Stunde des Kindes**. Kind, Datum und Stunde sind vorausgewählt. Gib den Text ein und speichere die Karte. Zum Bearbeiten klickst du auf den Hinweis.
3. Für einen gemeinsamen Termin wie ein Schulfest wählst du **Für wen? → Alle Kinder**. Über **Termine und Hinweise eintragen → + Termin hinzufügen** kannst du auch Termine für spätere Wochen vorbereiten.

Die Zuordnung folgt dem Wochensensor, nicht der Spaltenposition. Termine aus Einzelkarten bleiben getrennt. Die neuen Familientermine werden manuell in der Karte erfasst.

## Aktualisieren

Die **Stundenplan Card** in HACS bzw. im Marketplace aktualisieren und das Dashboard neu laden. Kein Update der Suite und kein Neustart von Home Assistant nötig.

[Zur Anleitung](https://github.com/fabel-smith/stundenplan-card/blob/v3.16.0/README.md#für-beide-familienansichten) · Danke an @GitMensch für die Rückmeldung in [#20](https://github.com/fabel-smith/stundenplan-card/issues/20).
