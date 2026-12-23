# ☕ BrewHub

[English](README.md) · [Polski](README.pl.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md)

Shared Jura coffee recipes for Home Assistant

[Add repository](https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=https%3A%2F%2Fgithub.com%2Fbuuuudzik%2FHa-Brew-Hub)

Install and start BrewHub. Restart Home Assistant Core, then open BrewHub as an administrator. The panel adds the integration automatically when available. Reload the page for dashboard cards. Jura must expose a status sensor and brew buttons.

![BrewHub](screenshots/panel.png)

Under **My cups**, use **Hide** to remove a cup from suggestions across all clients without deleting it. Turn the switch off to restore it. Restart HA Core after updating to 0.1.7.

![80–400 ml](screenshots/cups.png)

## My recipes

Choose a base drink, customize its supported parameters and save a recipe with a name, icon or photo. Search or duplicate shared recipes. A small cup triggers proportional reduction when possible. A larger cup prompts before increasing the portion.

![BrewHub](screenshots/recipes.png)

## People

Choose **New person**, enter a name and select **Save**. Profiles can stay empty. Use **Add to favorites** on the profile to assign a Jura drink or a saved recipe. Removing the last drink keeps the profile. Renaming updates linked entries. Removing a person keeps the drinks without the name.

![People](screenshots/favorite-picker.png)

Select or create a person in the drink editor. New history entries show the finished drink photo if available, otherwise the selected cup.

![BrewHub](screenshots/history.png)

## Demo

Choose Demo to try the controls without brewing. Enter a person’s name before saving a favorite. Search any list by name. Tap the camera to add a photo. Under My cups, save a name, ml and photo. Choose a cup or type ml and select strength right on a list row. The original favorite stays unchanged.

<img src="screenshots/demo.png" width="300" alt="Jura"> <img src="screenshots/quick.png" width="300" alt="Cappuccino">

## Dashboard cards

Use your own status sensor. The JS module loads automatically. Omit list to show all lists, or choose queue, history, recipes or favorites.

```yaml
type: custom:brewhub-card
entity: sensor.jura_status
```

```yaml
type: custom:brewhub-list
entity: sensor.jura_status
list: favorites
```

## Settings

The sidebar is for administrators. Lists, photos and cups are shared per machine. Restrict cards to administrators or use HA permissions. Download a JSON backup in Settings. Dropping it there replaces this machine’s lists and cups after confirmation.

## Brewing

- Machine presets use `button.press`. Quick changes require a compatible `jura/machines` profile and `jura.brew`. Profile defaults may differ from machine settings.
- Scaling targets the full cup capacity using supported increments and limits. At the water limit, choose **Top up with milk** to change the ratio in milk drinks. Milk and foam are estimates. Set a smaller capacity to leave space. Card options `milk_ml_per_s` and `foam_ml_per_s` default to 6 and 8.
- History records commands accepted by HA. Queue removal happens on acceptance. Each list holds 100 entries. Clients check for changes every 3 seconds.
- HA Core stores shared data. Private ManyWidgets entries are not automatically imported. Person labels are visible to users who can see that drink.
