# Checkout-formulier

## Waarom
Het formulier in de checkout moet eigen validatie hebben: verplichte velden, invoer na `trim()`, eigen foutmeldingen, niet versturen bij fouten en focus op het eerste foute veld.

## Wat verandert
- `CheckoutForm` met velden voor naam, e-mail, adres, postcode, stad en land.
- `FormField` als herbruikbaar veld met label, foutmelding en toegankelijkheid.
- Validatielogica in een eigen bestand, los van de UI.
- Bevestigingsscherm na een geldige bestelling, mandje wordt geleegd.

## Impact
- Nieuw: `CheckoutForm.vue`, `FormField.vue`, `src/utils/validatie.js`.
- Aangepast: `WinkelmandjeView.vue`.
