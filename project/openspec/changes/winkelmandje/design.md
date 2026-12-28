# Ontwerp: winkelmandje

## Composable
- `src/composables/useCart.js`, default export `useCart()`.
- State staat buiten de functie: `const regels = ref(lees())`. Alle componenten delen zo hetzelfde mandje.
- Returns: `regels`, `aantalItems` (computed), `subtotaal` (computed), `verzendkosten`, `totaal` (computed), `voegToe`, `verwijder`, `zetAantal`, `leegMandje`.
- Een `watch(regels, schrijf, { deep: true })` bewaart onder de sleutel `roast-roulette-mandje`.
- Lezen vangt een kapotte of verouderde opslag op met `try/catch` en valt terug op een leeg mandje.

## Beslissingen
- Een regel: `{ lijnId, productId, naam, opties, prijsPerEenheid, aantal }`. `lijnId` combineert product en opties.
- Aantal: minimum 1, maximum 10 per regel. Verwijderen gaat via de knop.
- Prijs wordt bij het toevoegen vastgelegd in de regel, zodat latere wijzigingen van de berekening het mandje niet stilletjes veranderen.
- Gebruikt in minstens: `AppHeader` (aantal), `ProductCard` en `DetailView` (toevoegen), `CartRow` en `CartSummary`.

## Risico's
- Opslag in meerdere tabbladen: een `storage`-event houdt ze gelijk.
