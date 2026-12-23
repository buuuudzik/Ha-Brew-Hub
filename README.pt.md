# ☕ BrewHub

[English](README.md) · [Polski](README.pl.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md)

Receitas Jura partilhadas no Home Assistant

[Adicionar repositório](https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=https%3A%2F%2Fgithub.com%2Fbuuuudzik%2FHa-Brew-Hub)

Instale e inicie o BrewHub. Reinicie o Home Assistant Core, abra o BrewHub como administrador e atualize a página após a configuração automática. A Jura deve disponibilizar um sensor de estado e botões de preparação.

![BrewHub](screenshots/panel.png)

Em **As minhas chávenas**, ative **Ocultar** para excluir uma chávena das sugestões em todos os dispositivos. Desative para a recuperar. Reinicie o HA Core após atualizar para 0.1.8.

![80–400 ml](screenshots/cups.png)

## As minhas receitas

Escolha uma bebida, personalize e guarde com nome, ícone ou foto. Pode pesquisar e copiar receitas. O BrewHub reduz a dose se possível e pede confirmação antes de aumentar.

![BrewHub](screenshots/recipes.png)

## Pessoas

Guarde um nome em **Nova pessoa**. Adicione bebidas Jura ou receitas aos favoritos da pessoa. O perfil mantém-se mesmo sem bebidas.

![Pessoas](screenshots/favorite-picker.png)

Escolha ou crie uma pessoa no editor de bebidas. O histórico mostra a foto da bebida pronta ou a chávena escolhida.

## Demo

A demonstração não prepara bebidas. Introduza o nome antes de guardar um favorito e procure-o nas listas. Toque na câmara para adicionar uma foto. Guarde chávenas com nome, ml e foto. Escolha chávena ou ml e intensidade na linha sem alterar o favorito.

<img src="screenshots/demo.png" width="300" alt="Jura"> <img src="screenshots/quick.png" width="300" alt="Cappuccino">

## Cartões do painel

Use o seu sensor de estado. O módulo carrega automaticamente. Omita list para ver tudo ou escolha queue, history ou favorites.

```yaml
type: custom:brewhub-card
entity: sensor.jura_status
```

```yaml
type: custom:brewhub-list
entity: sensor.jura_status
list: favorites
```

## Definições

Painel lateral para administradores. Listas, fotos e chávenas partilhadas por máquina. Restrinja os cartões aos administradores ou use as permissões do HA. Transfira uma cópia JSON. Arraste e confirme para substituir listas e chávenas.
