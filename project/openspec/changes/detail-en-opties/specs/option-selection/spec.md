## ADDED Requirements

### Requirement: Selectable options
The user SHALL be able to choose a subscription, a commitment, a grind, a roast profile and optional extras from the data.

#### Scenario: Defaults
- **WHEN** the detail of a subscription opens
- **THEN** the first plan, month to month, whole bean and medium roast are preselected

#### Scenario: Change grind
- **WHEN** the user selects "Espresso"
- **THEN** only that grind is marked as selected

### Requirement: Price follows the choice
The shown price SHALL be calculated from the chosen plan, the commitment discount and the selected extras.

#### Scenario: Commitment discount
- **WHEN** "Two bags" is chosen with a commitment of 12 months
- **THEN** the monthly price is 25 minus 15 percent, which is 21,25 euro

#### Scenario: Extras
- **WHEN** the user selects "Pour-over dripper" and "Tasting card set"
- **THEN** 24 euro is added once to the total

#### Scenario: Rounding
- **WHEN** a discount gives a price with more than two decimals
- **THEN** the price is rounded to two decimals

### Requirement: Roast stock
Roast profiles SHALL show their stock and SHALL not be selectable at zero stock.

#### Scenario: Out of stock roast
- **WHEN** a roast profile has stock 0
- **THEN** it is disabled and labelled as sold out

#### Scenario: Low stock
- **WHEN** a roast profile has fewer than 100 in stock
- **THEN** a low stock notice is shown

### Requirement: Selected state is clear
The currently selected option SHALL be visually distinct and exposed to assistive technology.

#### Scenario: Selected chip
- **WHEN** an option is selected
- **THEN** it has the selected style and `aria-pressed` or `aria-checked` is true

### Requirement: Add to cart with options
The add button SHALL add the product with the chosen options to the cart.

#### Scenario: Add configured box
- **WHEN** the user adds a box with Filter grind and Light roast
- **THEN** the cart line shows those choices

#### Scenario: Same configuration twice
- **WHEN** the same configuration is added again
- **THEN** the quantity of the existing line increases instead of creating a new line

#### Scenario: Different configuration
- **WHEN** the same plan is added with a different grind
- **THEN** a separate cart line is created
