# Detailpagina en opties

## Waarom
De detailpagina toont alle gegevens van een product en laat de bezoeker opties kiezen (abonnement, looptijd, maling, roostergraad en extra's). De prijs past zich aan. Dit dekt de eis over het bekijken en selecteren van opties uit de data.

## Wat verandert
- Detailpagina met galerij, informatie, specificaties, highlights en reviews.
- Optiekiezers met `v-model` en een berekende prijs.
- Toevoegen aan het mandje met de gekozen opties.

## Impact
- Nieuw: `OptionPicker.vue`, `SpecCard.vue`, `useOptions`-logica in `DetailView.vue` of een composable.
- Aangepast: `DetailView.vue`.
