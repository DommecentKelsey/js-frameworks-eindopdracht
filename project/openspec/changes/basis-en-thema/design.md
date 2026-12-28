# Ontwerp: basis, thema en layout

## Beslissingen
- **Tokens als CSS-variabelen** op `:root`. Het donkere thema overschrijft ze via `[data-theme='dark']` op het `html`-element. Geen kleur hard-coded in een component.
- **`useTheme()`** is een composable met gedeelde state buiten de functie. Starttheme: opgeslagen keuze, anders `prefers-color-scheme`.
- **Footerkleur:** middenbruin in licht, donker espresso in donker (eigen tokens `--footer-*`).
- **Lettertypes:** DM Serif Display (koppen) en DM Sans (rest), lokaal of via een `<link>` in `index.html`.
- **Breekpunten:** 600 px en 1024 px. Mobile-first CSS met `min-width` media queries. Inhoud max 1280 px breed en gecentreerd.
- **Iconen:** inline SVG-componenten die `currentColor` gebruiken, zodat ze meekleuren met het thema.

- **Hamburgermenu:** een knop met `aria-expanded` en `aria-controls`. De open-staat is een `ref` in `AppHeader`. De route-wijziging en Escape sluiten het menu.
- **Footerlinks:** statische lijst met externe urls naar nordhavncoffee.com. Geen eigen pagina's voor retourbeleid en dergelijke.

## Risico's
- Flits van het verkeerde thema bij het laden. Oplossing: het thema zo vroeg mogelijk op `html` zetten in `main.js`.
