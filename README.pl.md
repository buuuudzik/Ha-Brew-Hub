# ☕ BrewHub

[English](README.md) · [Polski](README.pl.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md)

Wspólne przepisy na kawę z ekspresu Jura w Home Assistant

[Dodaj repozytorium](https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=https%3A%2F%2Fgithub.com%2Fbuuuudzik%2FHa-Brew-Hub)

Zainstaluj i uruchom BrewHub. Uruchom ponownie Home Assistant Core, a potem otwórz panel BrewHub jako administrator. Panel automatycznie doda dostępną integrację. Istniejący wpis pozostanie bez zmian. Odśwież stronę, aby wczytać karty. Integracja Jura musi udostępniać czujnik statusu i przyciski parzenia.

![BrewHub](screenshots/panel.png)

W zakładce **Moje szklanki** włącz **Ukryj**, aby wyłączyć podpowiadanie naczynia na wszystkich urządzeniach. Wyłącz przełącznik, aby je przywrócić. Własne kubki, zdjęcia i przepisy pozostają zapisane. Po aktualizacji do 0.1.8 uruchom ponownie HA Core i odśwież przeglądarkę.

![80–400 ml](screenshots/cups.png)

## Moje przepisy

Wybierz napój bazowy i kliknij **Dostosuj ten napój**. Ustaw parametry obsługiwane przez ekspres, a następnie wybierz **Zapisz jako przepis**. Dodaj nazwę, ikonę lub zdjęcie. Wspólne przepisy można wyszukiwać, edytować i kopiować. Za mała szklanka powoduje automatyczne zmniejszenie porcji w granicach możliwości ekspresu. Przy większej BrewHub zapyta o powiększenie. Gdy nie da się bezpiecznie zmniejszyć napoju, parzenie zostanie zablokowane.

![BrewHub](screenshots/recipes.png)

## Osoby

Wybierz **Nowa osoba**, wpisz imię i kliknij **Zapisz**. Profil może pozostać pusty. W profilu wybierz **Dodaj do ulubionych**, aby przypisać napój Jury lub własny przepis. Usunięcie ostatniej kawy nie usuwa osoby. Zmiana imienia aktualizuje powiązane wpisy. Usunięcie osoby pozostawia napoje bez przypisanego imienia.

![Osoby](screenshots/favorite-picker.png)

W edytorze napoju wybierz osobę z listy lub dodaj nową. W historii zobaczysz zdjęcie gotowego napoju. Jeśli go nie dodasz, zobaczysz kubek wybrany podczas parzenia.

![BrewHub](screenshots/history.png)

W **Ustawieniach** włącz **Pytaj o podstawienie kubka przed parzeniem z kolejki**. Opcja jest domyślnie wyłączona i działa na wszystkich urządzeniach dla danego ekspresu. Po wybraniu „Przygotuj” sprawdź kubek na zdjęciu lub ikonie i potwierdź przyciskiem „Tak, przygotuj”. Anulowanie pozostawia napój w kolejce.

![Potwierdzenie kubka](screenshots/queue-cup.png)

## Demo

Wybierz Demo, aby wypróbować panel bez parzenia. Wpisz imię przed dodaniem napoju do ulubionych. Wyszukiwarka filtruje listy po imieniu. Dotknij aparatu, aby dodać zdjęcie. W sekcji Moje szklanki zapisz kubek z nazwą, pojemnością w ml i zdjęciem. Przy napoju wybierz kubek lub wpisz ml i ustaw moc. Oryginał w ulubionych pozostanie bez zmian.

<img src="screenshots/demo.png" width="300" alt="Jura"> <img src="screenshots/quick.png" width="300" alt="Cappuccino">

## Karty dashboardu

Podstaw własną encję statusu. Moduł JS ładuje się automatycznie. Pomiń list, aby wyświetlić wszystkie listy, albo wybierz queue, history, recipes lub favorites.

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
- BrewHub skaluje składniki proporcjonalnie do pełnej pojemności, uwzględniając kroki i limity ekspresu. Gdy woda osiągnie maksimum, w napojach z mlekiem pojawi się opcja **Dopełnij mlekiem**. Zmienia ona proporcje po potwierdzeniu. Ilość mleka i pianki jest szacowana. Aby zostawić miejsce, wpisz mniejszą pojemność. Opcje karty `milk_ml_per_s` i `foam_ml_per_s` domyślnie wynoszą 6 i 8.
- Historia potwierdza przyjęcie polecenia przez HA. Pozycja z kolejki znika po przyjęciu polecenia. Każda lista mieści 100 wpisów. Klienci sprawdzają zmiany co 3 sekundy.
- Dane są zapisywane w pamięci HA Core. BrewHub nie importuje automatycznie prywatnych wpisów z ManyWidgets. Osoba to etykieta widoczna dla użytkowników danego napoju.
