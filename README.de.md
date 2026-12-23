# ☕ BrewHub

[English](README.md) · [Polski](README.pl.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md)

Gemeinsame Jura-Rezepte für Home Assistant

[Repository hinzufügen](https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=https%3A%2F%2Fgithub.com%2Fbuuuudzik%2FHa-Brew-Hub)

BrewHub installieren und starten. Home Assistant Core neu starten, BrewHub als Administrator öffnen und nach der automatischen Einrichtung die Seite neu laden. Jura muss Statussensor und Bezugstasten bereitstellen.

![BrewHub](screenshots/panel.png)

Unter **Meine Tassen** blendet **Ausblenden** eine Tasse auf allen Geräten aus. Zum Einblenden ausschalten. Nach dem Update auf 0.1.8 HA Core neu starten.

![80–400 ml](screenshots/cups.png)

## Meine Rezepte

Getränk auswählen, anpassen und mit Namen, Symbol oder Foto speichern. Rezepte lassen sich suchen und kopieren. BrewHub verkleinert die Portion nach Möglichkeit automatisch und fragt vor dem Vergrößern.

![BrewHub](screenshots/recipes.png)

## Personen

Unter **Neue Person** einen Namen speichern. **Zu Favoriten hinzufügen** verknüpft ein Jura-Getränk oder ein Rezept. Das Profil bleibt auch ohne Getränke erhalten.

![Personen](screenshots/favorite-picker.png)

Im Getränkeeditor kannst du eine Person auswählen oder anlegen. Neue Verlaufseinträge zeigen das Foto des fertigen Getränks oder die gewählte Tasse.

## Demo

Demo startet keinen Bezug. Vor dem Speichern einen Namen eingeben und danach in den Listen suchen. Das Kamerasymbol fügt ein Foto hinzu. Unter Meine Tassen Namen, ml und Foto speichern. Direkt am Eintrag Tasse oder ml und Stärke wählen. Der Favorit bleibt unverändert.

<img src="screenshots/demo.png" width="300" alt="Jura"> <img src="screenshots/quick.png" width="300" alt="Cappuccino">

## Dashboard-Karten

Eigenen Statussensor einsetzen. Das Modul lädt automatisch. Ohne list erscheinen alle Listen. Möglich sind queue, history und favorites.

```yaml
type: custom:brewhub-card
entity: sensor.jura_status
```

```yaml
type: custom:brewhub-list
entity: sensor.jura_status
list: favorites
```

## Einstellungen

Seitenleiste für Admins. Listen, Fotos und Tassen werden je Maschine geteilt. Karten auf Admins beschränken oder HA-Rechte nutzen. JSON-Sicherung herunterladen. Ablegen und Bestätigen ersetzt Listen und Tassen.
