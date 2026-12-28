# Basis, thema en layout

## Waarom
Alle pagina's delen dezelfde look, navigatie en footer. Eerst de basis neerzetten voorkomt dat elke pagina eigen stijlen krijgt en maakt de donkere modus en het responsive gedrag consistent.

## Wat verandert
- Ontwerptokens (kleuren, lettertypes, ruimte, afronding) als CSS-variabelen uit het Figma-ontwerp.
- Licht en donker thema met een schakelaar, de keuze wordt onthouden.
- App-shell: `AppHeader` met logo, navigatie, thema-schakelaar en mandje-knop, `AppFooter`, en een `RouterView` ertussen.
- Responsive layout van 360 px tot brede schermen.
- Eigen SVG-iconen (kopje, ster, zon, maan, mandje).

## Impact
- Nieuw: `src/styles/`, `src/components/AppHeader.vue`, `AppFooter.vue`, `ThemeToggle.vue`, `src/components/icons/`, `src/composables/useTheme.js`.
- Aangepast: `src/App.vue`, `src/main.js`.
