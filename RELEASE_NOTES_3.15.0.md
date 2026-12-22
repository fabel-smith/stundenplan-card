# Card v3.15.0: Familienansicht mit JSON

Mehrere Kinder mit gleichen Stundenzeiten lassen sich jetzt direkt über die **Wochenplan-JSON-Sensoren von Schulmanager Online** in einer Karte anzeigen. Dafür brauchst du keine Stundenplan Suite.

![Familienplan mit drei JSON-Beispielplänen](https://raw.githubusercontent.com/fabel-smith/stundenplan-card/v3.15.0/docs/screenshots/familienansicht-json.png)

## Einrichtung

1. **Stundenplan Card** in HACS bzw. im Marketplace aktualisieren und das Dashboard neu laden. Ein Neustart von Home Assistant ist nicht nötig.
2. Im Karteneditor **Datenquellen → Quelle → Mehrere Kinder (JSON)** wählen.
3. Pro Kind einen Anzeigenamen und den eigenen **Wochenplan JSON** auswählen. Weitere Kinder über **+ Kind hinzufügen** ergänzen.

Für Schulmanager Online sind `plan` und `Stunde` voreingestellt. Andere Feldnamen kannst du einmal für alle oder über **Eigene JSON-Einstellungen** nur für ein Kind festlegen.

Die Karte zeigt nur die Woche, die der jeweilige Sensor liefert. Fehlt in der Vorschau noch der nächste Montag, steht dort **Kein Plan** statt der Stunden vom letzten Montag. Bestehende Einzelkarten und die Suite-Ansicht musst du nicht umstellen.

[Anleitung mit YAML-Beispiel](https://github.com/fabel-smith/stundenplan-card/blob/v3.15.0/README.md#familienansicht-mit-json) · Danke an @GitMensch für den Vorschlag in [#20](https://github.com/fabel-smith/stundenplan-card/issues/20).
