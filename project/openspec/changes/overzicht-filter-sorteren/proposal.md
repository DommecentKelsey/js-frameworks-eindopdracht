# Overzicht, filteren en sorteren

## Waarom
Het overzicht toont de data duidelijk en laat de bezoeker filteren en sorteren, met een teller van het aantal getoonde items. Dit dekt de eisen over datatoon, filteren en sorteren, `computed` en niet muteren van brondata.

## Wat verandert
- Data uit `src/data/dommecent_kelsey.json` inlezen en omzetten naar een lijst met producten (3 abonnementen en 3 extra's).
- Overzichtspagina met hero, productraster, looptijd en korting, unboxing, vertrouwen en reviews.
- Filteren op categorie en maximumprijs, sorteren, resultaatteller en een "wis filters"-knop.
- Filters in de query van de url.

## Impact
- Nieuw: `src/composables/useProducts.js`, `src/utils/format.js`, `ProductCard.vue`, `FilterBar.vue`, `SortSelect.vue`, `ResultCount.vue`, `RatingStars.vue`, `PriceTag.vue`.
- Aangepast: `OverzichtView.vue`.
