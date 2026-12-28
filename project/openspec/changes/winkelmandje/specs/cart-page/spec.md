## ADDED Requirements

### Requirement: Cart lines
The cart page SHALL list every cart line with name, chosen options, unit price, quantity control, line total and a remove button.

#### Scenario: Show options
- **WHEN** a configured box is in the cart
- **THEN** its plan, commitment, grind and roast are shown on the line

### Requirement: Summary
The cart page SHALL show a summary with subtotal, shipping and total next to or below the lines.

#### Scenario: Label of the total
- **WHEN** the summary is shown
- **THEN** the total is labelled as "Nu te betalen (eerste maand)"

#### Scenario: Summary updates
- **WHEN** the user changes a quantity
- **THEN** the line total and the summary update immediately

### Requirement: Empty cart
The cart page SHALL show an empty state with a link to the overview when the cart is empty and SHALL hide the checkout form.

#### Scenario: Empty state
- **WHEN** the user opens `/winkelmandje` with an empty cart
- **THEN** a message and a link to the overview are shown and no form is shown

### Requirement: Continue shopping
The cart page SHALL link back to the overview.

#### Scenario: Continue
- **WHEN** the user clicks "Verder winkelen"
- **THEN** the overview opens and the cart keeps its items
