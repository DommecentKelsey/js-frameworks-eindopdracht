# Ontwerp: detail en opties

## Prijsberekening
- `maandprijs = plan.pricePerMonth * (1 - commitment.discountPercent / 100)`, afgerond op twee decimalen.
- `extraKosten` = som van de gekozen extra's (eenmalig).
- `totaalVoorBestelling = maandprijs + extraKosten + shipping.cost`.
- Alles is `computed`; er wordt niets opgeslagen behalve de gekozen opties.

## Opties
- Abonnement (`subscriptionPlans`), looptijd (`commitments`), maling (`grindOptions`), roostergraad (`roastProfiles`) en extra's (`extras`, meerdere mogelijk).
- Standaardwaarden: eerste abonnement, "Maand tot maand", "Hele boon", "Medium".
- Roostergraad met stock 0 is niet kiesbaar. Een lage voorraad (minder dan 100) krijgt een melding.
- Voor een extra als product (bijvoorbeeld de Pour-over houder) zijn alleen aantal en toevoegen zichtbaar.

## Beslissingen
- De kiezer is één herbruikbare `OptionPicker` (props `label`, `opties`, `modelValue`, emit `update:modelValue`).
- Selectie leeft in de view als `ref`. De unieke regel in het mandje wordt gebouwd uit het product-id en de gekozen opties (`lijnId`).
