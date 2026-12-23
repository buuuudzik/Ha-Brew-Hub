# ☕ BrewHub

[English](README.md) · [Polski](README.pl.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md)

Recettes Jura partagées dans Home Assistant

[Ajouter le dépôt](https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=https%3A%2F%2Fgithub.com%2Fbuuuudzik%2FHa-Brew-Hub)

Installez et démarrez BrewHub. Redémarrez Home Assistant Core, ouvrez BrewHub en tant qu’administrateur et rechargez après la configuration automatique. Jura doit fournir un capteur d’état et des boutons de préparation.

![BrewHub](screenshots/panel.png)

Dans **Mes tasses**, activez **Masquer** pour retirer une tasse des suggestions sur tous les appareils. Désactivez-le pour la retrouver. Redémarrez HA Core après la mise à jour 0.1.7.

![80–400 ml](screenshots/cups.png)

## Mes recettes

Choisissez une boisson, adaptez-la et enregistrez-la avec un nom, une icône ou une photo. Recherchez ou copiez des recettes. BrewHub réduit la portion si possible et demande avant de l’augmenter.

![BrewHub](screenshots/recipes.png)

## Personnes

Enregistrez un nom dans **Nouvelle personne**. Ajoutez une boisson Jura ou une recette à ses favoris. Le profil reste disponible même sans boisson.

![Personnes](screenshots/favorite-picker.png)

Choisissez ou créez une personne dans l’éditeur de boissons. L’historique affiche la photo de la boisson préparée ou la tasse choisie.

## Demo

La démo ne lance aucune préparation. Entrez un prénom avant de créer un favori et recherchez-le dans les listes. Touchez la caméra pour ajouter une photo. Enregistrez vos tasses avec nom, ml et photo. Choisissez la tasse ou les ml et la force sur chaque ligne sans modifier le favori.

<img src="screenshots/demo.png" width="300" alt="Jura"> <img src="screenshots/quick.png" width="300" alt="Cappuccino">

## Cartes du tableau de bord

Utilisez votre capteur d’état. Le module se charge automatiquement. Omettez list pour tout afficher ou choisissez queue, history ou favorites.

```yaml
type: custom:brewhub-card
entity: sensor.jura_status
```

```yaml
type: custom:brewhub-list
entity: sensor.jura_status
list: favorites
```

## Paramètres

Panneau latéral réservé aux administrateurs. Listes, photos et tasses partagées par machine. Limitez les cartes aux administrateurs ou utilisez les droits HA. Téléchargez une sauvegarde JSON. Déposez-la et confirmez pour remplacer listes et tasses.
