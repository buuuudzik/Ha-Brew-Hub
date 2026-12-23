# ☕ BrewHub

[English](README.md) · [Polski](README.pl.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md)

Wspólne przepisy na kawę z ekspresu Jura w Home Assistant

[Dodaj repozytorium](https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=https%3A%2F%2Fgithub.com%2Fbuuuudzik%2FHa-Brew-Hub)

Zainstaluj i uruchom BrewHub w aplikacjach HA. Uruchom ponownie Home Assistant Core. W Ustawienia → Urządzenia i usługi dodaj integrację BrewHub, a potem odśwież przeglądarkę. Integracja Jura musi już udostępniać czujnik statusu i przyciski parzenia.

![BrewHub](screenshots/panel.png)

W zakładce **Moje szklanki** włącz **Ukryj**, aby wyłączyć podpowiadanie naczynia na wszystkich urządzeniach. Wyłącz przełącznik, aby je przywrócić. Własne kubki, zdjęcia i przepisy pozostają zapisane. Po aktualizacji do 0.1.2 uruchom ponownie HA Core i odśwież przeglądarkę.

![80–400 ml](screenshots/cups.png)

## Demo

Wybierz Demo, aby wypróbować panel bez parzenia. Wpisz imię przed dodaniem napoju do ulubionych. Wyszukiwarka filtruje listy po imieniu. Dotknij aparatu, aby dodać zdjęcie. W sekcji Moje szklanki zapisz kubek z nazwą, pojemnością w ml i zdjęciem. Przy napoju wybierz kubek lub wpisz ml i ustaw moc. Oryginał w ulubionych pozostanie bez zmian.

<img src="screenshots/demo.png" width="300" alt="Jura"> <img src="screenshots/quick.png" width="300" alt="Cappuccino">

## Osoby

Wybierz osobę, aby zobaczyć jej ulubione, kolejkę i historię. Przycisk **Wybierz napój** przenosi imię do formularza. Aby dodać osobę, wybierz **Nowa osoba**, wpisz imię i zapisz pierwszy napój. Lista powstaje z imion przy napojach. Po usunięciu ostatniego wpisu z danym imieniem osoba znika z listy.

![Osoby](screenshots/people.png)

## Karty dashboardu

Podstaw własną encję statusu. Moduł JS ładuje się automatycznie. Pomiń list, aby wyświetlić wszystkie listy, albo wybierz queue, history lub favorites.

```yaml
type: custom:brewhub-card
entity: sensor.jura_status
```

```yaml
type: custom:brewhub-list
entity: sensor.jura_status
list: favorites
```

## Ustawienia

Panel boczny jest dla administratorów. Listy, zdjęcia i kubki są wspólne dla danego ekspresu. Możesz ograniczyć karty do administratorów lub korzystać z uprawnień HA. W ustawieniach pobierzesz kopię JSON. Przeciągnięcie jej tam i potwierdzenie zastąpi listy i kubki tego ekspresu.

## Zasady parzenia

- Przepis ekspresu korzysta z `button.press`. Zmiana mocy lub objętości wymaga profilu `jura/machines` oraz akcji `jura.brew`. Dla przepisów fabrycznych punktem wyjścia są wartości profilu, które mogą się różnić od ustawień zapisanych w ekspresie.
- BrewHub skaluje składniki proporcjonalnie do 90% pojemności, uwzględniając kroki i limity ekspresu. Ilość mleka i pianki jest szacowana. Opcje karty `milk_ml_per_s` i `foam_ml_per_s` domyślnie wynoszą 6 i 8.
- Historia potwierdza przyjęcie polecenia przez HA. Pozycja z kolejki znika po przyjęciu polecenia. Każda lista mieści 100 wpisów. Klienci sprawdzają zmiany co 3 sekundy.
- Dane są zapisywane w pamięci HA Core. BrewHub nie importuje automatycznie prywatnych wpisów z ManyWidgets. Osoba to etykieta widoczna dla użytkowników danego napoju.
