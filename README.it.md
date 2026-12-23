# ☕ BrewHub

[English](README.md) · [Polski](README.pl.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md)

Ricette Jura condivise in Home Assistant

[Aggiungi repository](https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=https%3A%2F%2Fgithub.com%2Fbuuuudzik%2FHa-Brew-Hub)

Installa e avvia BrewHub. Riavvia Home Assistant Core, apri BrewHub come amministratore e ricarica dopo la configurazione automatica. Jura deve fornire un sensore di stato e pulsanti di erogazione.

![BrewHub](screenshots/panel.png)

In **Le mie tazze**, attiva **Nascondi** per escludere una tazza dai suggerimenti su tutti i dispositivi. Disattivalo per ripristinarla. Riavvia HA Core dopo l’aggiornamento alla versione 0.1.8.

![80–400 ml](screenshots/cups.png)

## Le mie ricette

Scegli una bevanda, personalizzala e salvala con nome, icona o foto. Puoi cercare e copiare ricette. BrewHub riduce la porzione quando possibile e chiede conferma prima di aumentarla.

![BrewHub](screenshots/recipes.png)

## Persone

Salva un nome in **Nuova persona**. Aggiungi bevande Jura o ricette ai preferiti della persona. Il profilo rimane anche senza bevande.

![Persone](screenshots/favorite-picker.png)

Scegli o crea una persona nell’editor delle bevande. La cronologia mostra la foto della bevanda pronta o la tazza scelta.

## Demo

La demo non eroga bevande. Inserisci il nome prima di salvare un preferito e cercalo negli elenchi. Tocca la fotocamera per aggiungere una foto. Salva tazze con nome, ml e foto. Scegli tazza o ml e intensità sulla riga senza modificare il preferito.

<img src="screenshots/demo.png" width="300" alt="Jura"> <img src="screenshots/quick.png" width="300" alt="Cappuccino">

## Schede della dashboard

Usa il tuo sensore di stato. Il modulo si carica automaticamente. Ometti list per vedere tutto o scegli queue, history o favorites.

```yaml
type: custom:brewhub-card
entity: sensor.jura_status
```

```yaml
type: custom:brewhub-list
entity: sensor.jura_status
list: favorites
```

## Impostazioni

Pannello laterale per amministratori. Liste, foto e tazze condivise per macchina. Limita le schede agli amministratori o usa i permessi HA. Scarica una copia JSON. Trascinala e conferma per sostituire liste e tazze.
