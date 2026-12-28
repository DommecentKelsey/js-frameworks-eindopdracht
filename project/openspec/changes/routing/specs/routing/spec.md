## ADDED Requirements

### Requirement: Three main pages
The app SHALL provide an overview page at `/`, a detail page at `/product/:id` and a cart and checkout page at `/winkelmandje`.

#### Scenario: Open overview
- **WHEN** the user opens `/`
- **THEN** the overview page is shown

#### Scenario: Open detail
- **WHEN** the user opens `/product/one`
- **THEN** the detail page for the product with id `one` is shown

#### Scenario: Open cart
- **WHEN** the user opens `/winkelmandje`
- **THEN** the cart and checkout page is shown

### Requirement: Client-side navigation
Internal links SHALL navigate without a full page reload.

#### Scenario: Click a product
- **WHEN** the user clicks a product card
- **THEN** the detail route opens and the header and footer stay in place

#### Scenario: Browser buttons
- **WHEN** the user presses back or forward
- **THEN** the previous or next page is shown with its previous state

### Requirement: Route parameter changes
The detail page SHALL update when only the route parameter changes.

#### Scenario: From one product to another
- **WHEN** the url changes from `/product/one` to `/product/two` while the detail page is open
- **THEN** the content shows the product with id `two`

### Requirement: Unknown pages
The app SHALL show a not-found page for unknown urls and unknown product ids.

#### Scenario: Unknown url
- **WHEN** the user opens `/bestaat-niet`
- **THEN** the not-found page is shown with a link to the overview

#### Scenario: Unknown product
- **WHEN** the user opens `/product/xyz`
- **THEN** the not-found page is shown and no error appears in the console

### Requirement: Page titles
Each route SHALL set a descriptive `document.title`.

#### Scenario: Title changes
- **WHEN** the user navigates to the cart
- **THEN** the browser tab title shows the cart page title

### Requirement: Lazy loading and names
Every route SHALL have a name and SHALL load its view lazily.

#### Scenario: Navigate by name
- **WHEN** code navigates with the route name `product` and params `{ id: 'one' }`
- **THEN** the url becomes `/product/one`

### Requirement: Refresh on deep links
Reloading on any route SHALL show that route and not a server error.

#### Scenario: Reload detail
- **WHEN** the user reloads on `/product/one` on the hosted site
- **THEN** the detail page is shown
