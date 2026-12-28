# Routing

## Waarom
De opdracht vraagt drie pagina's met navigatie via Vue Router: overzicht, detail en winkelmandje met checkout. Daarnaast moeten links deelbaar zijn en moet een onbekende URL netjes opgevangen worden.

## Wat verandert
- Routes voor overzicht, detail (met parameter), winkelmandje en een 404.
- Lazy loading, named routes en een `document.title` per route.
- Filters en sortering komen later in de query van het overzicht.
- Server-fallback voor hosting (`public/_redirects`).

## Impact
- Nieuw: `src/router/index.js`, `src/views/OverzichtView.vue`, `DetailView.vue`, `WinkelmandjeView.vue`, `NietGevondenView.vue`, `public/_redirects`.
- Aangepast: `src/main.js` (`app.use(router)`), `src/App.vue` (`RouterView`).
