# Winkelmandje

## Waarom
Het mandje is de kern van de shop en moet bewaard blijven na verversen. De opdracht vraagt een `useCart`-composable (toevoegen, verwijderen, aantal aanpassen, totaal) met `localStorage`, gebruikt in minstens twee componenten.

## Wat verandert
- `useCart()` met gedeelde state, opslag in `localStorage` en afgeleide totalen.
- Mandje-overzicht met regels, aantalkiezer, verwijderen, subtotaal, verzending en totaal.
- De header toont het aantal items uit hetzelfde mandje.

## Impact
- Nieuw: `src/composables/useCart.js`, `CartRow.vue`, `QuantityStepper.vue`, `CartSummary.vue`.
- Aangepast: `AppHeader.vue` (aantal), `ProductCard.vue` en `DetailView.vue` (toevoegen), `WinkelmandjeView.vue`.
