# Roast Roulette: Vue 3 + Vite webshop

Kleine webshop voor de "Roast Roulette Coffee Box" (Nordhaven Roasters). Eindopdracht JS Frameworks. Alles wat de gebruiker ziet is in het Nederlands.

## Stack
- Vue 3.5 (`<script setup>`, Composition API) met gewone JavaScript, geen TypeScript.
- Vite, Vue Router (`vue-router`), geen Pinia, geen UI-library, geen Tailwind.
- Eigen CSS met CSS-variabelen. Stijl per component in `<style scoped>`, gedeelde tokens in `src/styles/`.
- Geen extra libraries zonder eerst te vragen.
- Iconen (kopje, ster, zon en maan, mandje, ...) zijn eigen inline SVG-componenten in `src/components/icons/`. Geen icon-library, ook niet `lucide-vue-next`.

## Commando's
- `npm run dev`: dev-server
- `npm run build`: productiebuild
- `npm run lint`: oxlint en eslint
- `npm run format`: prettier

## Mappenstructuur
- `src/components/`: herbruikbare componenten, één component per bestand
- `src/views/`: één view per route (overzicht, detail, winkelmandje en checkout, 404)
- `src/composables/`: `useCart.js`, `useTheme.js`, ...
- `src/router/index.js`: alle routes
- `src/data/`: `dommecent_kelsey.json`, het JSON-bestand van de opdracht
- `src/styles/`: tokens (kleuren, ruimte, afronding) en basisstijl

## Code conventies (zoals in de les)
- Altijd `<script setup>` en de Composition API. Geen Options API, geen `this`, geen Vue 2-syntax.
- Componentbestanden in PascalCase (`ProductCard.vue`, gebruikt als `<ProductCard />`).
- Props altijd definiëren met type via `defineProps`. Props zijn read-only. Emits via `defineEmits`.
- Reactieve data met `ref`, afgeleide data met `computed`. Brondata nooit muteren; filteren en sorteren geeft een nieuwe array.
- Directives zinvol gebruiken: `v-for` altijd met `:key`, `v-if` / `v-else`, `v-model`, `:` en `@`. `@submit.prevent` op het formulier.
- Houd componenten klein. Geen HTML nabootsen die al bestaat. Geen reuzenbestanden.
- Duidelijke Nederlandse of Engelse namen, consequent. Geen dode code, geen `console.log`, geen uitgecommentarieerde code.
- Prettier: geen puntkomma's, enkele quotes, breedte 100.

## Routing
- Routes in `src/router/index.js`, elke route met `name` en lazy geladen (`() => import(...)`).
- Routes: `/` (overzicht), `/product/:id` (detail), `/winkelmandje` (mandje en checkout), `/:pathMatch(.*)*` (404, altijd laatste).
- Interne links alleen met `<RouterLink>`, nooit `<a href>`.
- Params lezen met `useRoute()` en `watch(() => route.params.id, ...)`. Nooit `const { params } = useRoute()`. Navigeren met `useRouter()`.
- Filters en sortering in de query (`?categorie=...&sorteer=...`), zodat links deelbaar zijn.
- Zet een `document.title` per route. Voeg `public/_redirects` toe met `/* /index.html 200`.

## Composable: useCart
- `src/composables/useCart.js`, default export `useCart()`.
- State (mandje) staat buiten de functie, zodat alle componenten dezelfde data delen.
- Functies: toevoegen, verwijderen, aantal aanpassen, totaalprijs (computed). Bewaren in `localStorage`.
- Gebruik in minstens twee componenten, en haal de waarden op door te destructureren.

## Formulier (checkout)
- Eigen validatie, geen `required` van de browser en geen library.
- Verplichte velden, invoer eerst `trim()`, eigen Nederlandse foutmeldingen per veld.
- Bij fouten niet versturen en de focus op het eerste foute veld zetten.

## Data
- `src/data/dommecent_kelsey.json` is de bron en mag NOOIT aangepast worden. Alleen lezen. Alles zit onder de sleutel `coffeeSubscriptionBox` (importeer het bestand en lees die sleutel uit).
- Toon alle relevante velden: abonnementen, looptijden met korting, maling, roostergraad met voorraad, extra's, specificaties, highlights, verzending en reviews.
- Keuzes (abonnement, looptijd, maling, roostergraad, extra's) zijn selecteerbaar en bepalen de prijs.

## Design (uit Figma)
Figma-bestand: `MRHFU1OLjCbeftUrYxC6nR`. Volg dit design; verzin geen eigen stijl.
- Lettertypes: DM Serif Display voor koppen, DM Sans voor interface en lopende tekst. Logo: kopje met woordmerk in DM Serif Display.
- Kleuren (licht): pagina `#FBF6EE`, vlak `#FFFFFF`, zacht zand `#F3EADB`, tekst `#2B1A12`, gedempte tekst `#7A5238`, merk bruin `#4A2E20`, accent karamel `#C27C3E`, karamel zacht `#F6E3CC`, fair-trade groen `#3F6B4F`.
- Footer: middenbruin `#7A5238` in licht, donker espresso in donker.
- Donkere modus met een schakelaar in de navigatie. Gebruik CSS-variabelen voor alle kleuren, zodat het thema wisselt via één attribuut op de root.
- Responsive van 360 px tot breed. Breekpunten: mobiel 360 tot 599 (1 kolom), tablet 600 tot 1023 (2 kolommen), desktop vanaf 1024. Boven 1440 px blijft de inhoud max 1280 px breed en gecentreerd.
- Minimale tekstgrootte 12 px, tikdoelen minstens 40 px, geen horizontaal scrollen.
- Foto's van de koffiezakken in `public/`.

## Componenten (plan, minstens 9)
AppHeader, ThemeToggle, AppFooter, ProductCard, FilterBar, SortSelect, ResultCount, OptionPicker, RatingStars, PriceTag, QuantityStepper, CartRow, CartSummary, FormField, CheckoutForm, SpecCard. Minstens 3 met props en 2 met emits.

## Werkwijze
- Spec-driven met OpenSpec: eerst de spec in `openspec/`, dan pas de code. Specs leven in de repo, niet in de chat. Volg de specs.
- Specs en code komen niet samen in één commit en worden niet achteraf bijgewerkt. Commit eerst `AGENTS.md` en de spec, daarna de code per taak.
- Zinvolle commits: klein, één doel, duidelijke boodschap.
- Doe alleen wat gevraagd wordt en begin niet zelf aan extra dingen. Bij twijfel eerst vragen.
- Review na elke run: klopt de URL-structuur, elke route met `name` en lazy, geen `<a href>` voor interne links, params reactief, werken refresh en back-knop en 404, geen Vue 2-syntax, kan ik elke regel uitleggen.

## Wat de agent NIET mag doen
- Het JSON-bestand wijzigen.
- Extra libraries installeren, TypeScript of Pinia toevoegen.
- `console.log` of dode code achterlaten.
- Code schrijven die niet uitgelegd kan worden.
- Vue 2-syntax gebruiken (`this.$router`, `new VueRouter`, `path: '*'`, `tag` op `RouterLink`).

## README
De README moet een kritische reflectie op AI-gebruik bevatten (zonder = -3): wat deed de AI, wat controleerde ik, minstens één echte fout van de agent, en wat deed ik zelf.
