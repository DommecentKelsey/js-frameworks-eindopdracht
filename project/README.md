# js-frameworks-eindopdracht

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```

## Kritische reflectie op mijn AI-gebruik

Ik heb Claude grotendeels gebruikt om het design in het begin op te zetten en om het design om te zetten naar code. Eerst liet ik variabelen, text styles, color styles en een eerste versie van het design bouwen. Daarna liet ik er mobile- en tabletversies van maken, zodat ik makkelijker kon bouwen. Ik gaf ook de slides van de lessen mee, zodat we volgens de lessen werkten. Twee prompts die ik gebruikte: "Bouw deze component: (Link van figma), hergebruik de variabelen en werk volgens de lessen" en "zorg dat wat in Figma te zien is, lijkt op wat je in de browser ziet".

Wat goed werkte: het scheelt veel tijd, bijvoorbeeld bij het responsive maken en bij het controleren en verbeteren van onderdelen. Maar het liep niet altijd goed. Claude begreep soms niet wat ik bedoelde: ik vroeg om het logo links uit te lijnen en het deed dat bij alle titels. Er bleef ook een ongebruikt component staan, dat ik pas zag toen ik de code liet nakijken op dode code.

Ik heb zelf alles getest in de browser: mobile, tablet en desktop, het formulier en de checkout, de animaties en de dark mode, die overal gelijk moest zijn aan de light versie. Ik kan zonder AI uitleggen hoe de filters de url gebruiken, hoe de validatie van het formulier werkt, het verschil tussen props en emits en hoe routing met parameters werkt. De extra producten, productfoto's en herkomstteksten heb ik met AI laten genereren en zelf gecontroleerd.

Ik heb geleerd dat je met AI best kleine, duidelijke prompts gebruikt en dat je het resultaat altijd zelf moet nakijken. Een volgende keer maak ik sneller kleinere commits en omschrijf ik de opdracht meteen duidelijker, zodat er minder moet worden teruggedraaid.

## Figma File

https://www.figma.com/design/MRHFU1OLjCbeftUrYxC6nR/js-frameworks-eindopdracht?node-id=0-1&t=BEoApVxZb00sZsE3-1
