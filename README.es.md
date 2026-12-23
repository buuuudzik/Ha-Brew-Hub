# ☕ BrewHub

[English](README.md) · [Polski](README.pl.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md)

Recetas Jura compartidas en Home Assistant

[Añadir repositorio](https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=https%3A%2F%2Fgithub.com%2Fbuuuudzik%2FHa-Brew-Hub)

Instala e inicia BrewHub. Reinicia Home Assistant Core, abre BrewHub como administrador y recarga tras la configuración automática. Jura debe ofrecer un sensor de estado y botones de preparación.

![BrewHub](screenshots/panel.png)

En **Mis tazas**, activa **Ocultar** para quitar una taza de las sugerencias en todos los dispositivos. Desactívalo para recuperarla. Reinicia HA Core tras actualizar a 0.1.7.

![80–400 ml](screenshots/cups.png)

## Mis recetas

Elige una bebida, personalízala y guárdala con nombre, icono o foto. Puedes buscar y copiar recetas. La porción se reduce automáticamente si es posible. BrewHub pregunta antes de aumentarla.

![BrewHub](screenshots/recipes.png)

## Personas

Guarda un nombre en **Nueva persona**. Añade bebidas Jura o recetas a sus favoritos. El perfil se conserva aunque no tenga bebidas.

![Personas](screenshots/favorite-picker.png)

Selecciona o crea una persona en el editor de bebidas. El historial muestra la foto de la bebida preparada o la taza elegida.

## Demo

Demo no prepara bebidas. Escribe el nombre antes de guardar un favorito y búscalo en las listas. Usa la cámara para añadir una foto. Guarda tazas con nombre, ml y foto. Elige taza o ml e intensidad en cada fila sin modificar el favorito.

<img src="screenshots/demo.png" width="300" alt="Jura"> <img src="screenshots/quick.png" width="300" alt="Cappuccino">

## Tarjetas del panel

Usa tu sensor de estado. El módulo se carga automáticamente. Omite list para ver todo o elige queue, history o favorites.

```yaml
type: custom:brewhub-card
entity: sensor.jura_status
```

```yaml
type: custom:brewhub-list
entity: sensor.jura_status
list: favorites
```

## Ajustes

Panel lateral para administradores. Listas, fotos y tazas compartidas por máquina. Limita las tarjetas a administradores o usa los permisos de HA. Descarga una copia JSON. Arrástrala y confirma para sustituir listas y tazas.
