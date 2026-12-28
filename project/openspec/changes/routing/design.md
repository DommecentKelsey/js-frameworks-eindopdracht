# Ontwerp: routing

## Routes
| Pad | Naam | View |
|---|---|---|
| `/` | `overzicht` | OverzichtView |
| `/product/:id` | `product` | DetailView |
| `/winkelmandje` | `winkelmandje` | WinkelmandjeView (mandje en checkout) |
| `/:pathMatch(.*)*` | `niet-gevonden` | NietGevondenView (altijd laatste) |

## Beslissingen
- Elke route heeft een `name` en wordt lazy geladen met `() => import(...)`.
- `meta.title` per route, gezet in een `afterEach` guard als `document.title`.
- In `DetailView` wordt `route.params.id` gelezen met `useRoute()` en een `watch`, nooit gedestructureerd. Een onbekende id leidt naar `niet-gevonden`.
- Interne links alleen met `<RouterLink>`. Navigeren in code met `useRouter()`.
- Mandje en checkout zijn één pagina, zoals in het ontwerp.
- Query-parameters voor filters: `categorie`, `maxprijs`, `sorteer` (zie wijziging `overzicht-filter-sorteren`).
- `createWebHistory` met `public/_redirects` (`/* /index.html 200`).
