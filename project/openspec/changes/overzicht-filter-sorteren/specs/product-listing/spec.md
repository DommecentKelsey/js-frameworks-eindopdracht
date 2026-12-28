## ADDED Requirements

### Requirement: Product grid
The overview SHALL show every product in a grid of cards with name, short description, price, rating and an action button.

#### Scenario: Card content
- **WHEN** the overview loads
- **THEN** each card shows a name, a price per month or a one-time price and a button to open the detail

#### Scenario: Open detail from card
- **WHEN** the user clicks a card
- **THEN** the detail page of that product opens

### Requirement: Overview sections
The overview SHALL show the hero with tagline and rating, the commitment discounts, the unboxing section, the trust highlights, the roast profiles with stock and the reviews from the data.

#### Scenario: Commitment strip
- **WHEN** the overview loads
- **THEN** four commitments are shown: month to month 0%, 3 months 5%, 6 months 10% and 12 months 15%

#### Scenario: Reviews
- **WHEN** the overview loads
- **THEN** both reviews are shown with their score and text

### Requirement: Stock and shipping information
The overview SHALL show shipping cost, delivery days, packaging and the next ship date.

#### Scenario: Free shipping
- **WHEN** the shipping cost is 0
- **THEN** the text "Gratis verzending" is shown

#### Scenario: Not in stock
- **WHEN** `inStock` is false
- **THEN** the add buttons are disabled and a notice says the box is currently unavailable

### Requirement: Add from overview
The overview SHALL let the user add an item to the cart with default options.

#### Scenario: Quick add
- **WHEN** the user clicks "In mandje" on a card
- **THEN** the item is added and the cart count in the header increases
