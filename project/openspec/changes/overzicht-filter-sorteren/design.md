# Ontwerp: overzicht, filteren en sorteren

## Dataflow
- `useProducts()` importeert het JSON-bestand en leest `coffeeSubscriptionBox`. Het bestand wordt nooit aangepast of gemuteerd.
- Er wordt een afgeleide, lees-alleen lijst `producten` gemaakt met `computed`: elk abonnement (`categorie: 'abonnement'`, prijs per maand) en elke extra (`categorie: 'extra'`, id als slug van de naam).
- Nederlandse labels (bijvoorbeeld "One bag" naar "1 zak", "Light" naar "Licht") komen uit een vertaaltabel in `src/utils/labels.js`. De JSON blijft Engels.

## Filteren en sorteren
- Bron van waarheid is `route.query` (`categorie`, `maxprijs`, `sorteer`). Wijzigen van een filter doet `router.replace({ query })`.
- `gefilterdeProducten` is een `computed`: `producten.filter(...)` gevolgd door `[...lijst].sort(...)`. Nooit `sort` op de bronlijst.
- `ResultCount` toont het aantal van `gefilterdeProducten`.

## Beslissingen
- Sorteeropties: prijs oplopend, prijs aflopend, naam A-Z. Standaard: prijs oplopend.
- Prijsfilter is een schuifbalk van 0 tot de hoogste prijs.
- Prijzen worden getoond met `Intl.NumberFormat('nl-BE', { style: 'currency', currency: 'EUR' })`.

## Risico's
- Ongeldige query-waarden in de url (`?maxprijs=abc`): negeren en terugvallen op de standaard.
