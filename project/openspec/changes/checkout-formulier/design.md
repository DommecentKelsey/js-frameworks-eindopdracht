# Ontwerp: checkout-formulier

## Validatie
- `valideer(waarden)` in `src/utils/validatie.js` krijgt de ruwe waarden, trimt ze en geeft een object `{ veldnaam: 'foutmelding' }` terug. Geen fouten betekent leeg object.
- Geen `required`-attributen of browservalidatie: het formulier krijgt `novalidate`.
- `@submit.prevent` roept `valideer` aan. Bij fouten gebeurt er niets behalve de meldingen tonen en de focus op het eerste foute veld zetten (`nextTick` en `focus()` op de ref van dat veld, in de volgorde van de velden).
- Na een geldige submit worden de getrimde waarden gebruikt.

## Regels
| Veld | Regel | Melding |
|---|---|---|
| Volledige naam | verplicht, minstens 2 tekens | "Vul je volledige naam in." |
| E-mail | verplicht, geldig formaat | "Vul een geldig e-mailadres in." |
| Adres | verplicht | "Vul je adres in." |
| Postcode | verplicht, 4 tot 10 letters, cijfers of spaties | "Vul een geldige postcode in." |
| Stad | verplicht | "Vul je stad in." |
| Land | verplicht, een keuze uit de lijst | "Kies een land." |

Controleer deze tabel tegen de validatiekaart in Figma.

## Beslissingen
- Velden worden live opnieuw gevalideerd na de eerste mislukte submit, zodat een fout verdwijnt zodra hij is opgelost.
- Foutmeldingen staan onder het veld met `aria-describedby` en `aria-invalid`. Bovenaan staat een banner met het aantal fouten.
- Er is geen server. Een geldige bestelling toont een bevestiging en leegt het mandje.
