## ADDED Requirements

### Requirement: Cart composable
The app SHALL provide a `useCart` composable with add, remove, change quantity and total price, and its state SHALL be shared by every component that uses it.

#### Scenario: Shared state
- **WHEN** an item is added on the detail page
- **THEN** the cart count in the header updates without a reload

### Requirement: Used in several components
`useCart` SHALL be used by at least two components.

#### Scenario: Header and cart page
- **WHEN** the cart changes
- **THEN** both the header count and the cart page reflect the change

### Requirement: Persistence
The cart SHALL be saved in localStorage and restored when the app starts.

#### Scenario: Reload
- **WHEN** the user reloads the page with items in the cart
- **THEN** the same items and quantities are shown

#### Scenario: Corrupt storage
- **WHEN** the stored value is not valid JSON
- **THEN** the cart starts empty and the app shows no error

#### Scenario: Storage unavailable
- **WHEN** localStorage cannot be written
- **THEN** the cart keeps working for the current visit

### Requirement: Quantity limits
A line quantity SHALL be at least 1 and at most 10.

#### Scenario: Decrease at one
- **WHEN** the user decreases a quantity of 1
- **THEN** it stays 1 and the decrease button is disabled

#### Scenario: Increase at ten
- **WHEN** the quantity is 10
- **THEN** the increase button is disabled

### Requirement: Remove and clear
The user SHALL be able to remove a line and the cart SHALL be emptied after a successful order.

#### Scenario: Remove last line
- **WHEN** the only line is removed
- **THEN** the cart is empty and the empty state is shown

### Requirement: Totals
The cart SHALL calculate subtotal, shipping and total as derived values.

#### Scenario: Total with free shipping
- **WHEN** the subtotal is 38,50 euro and shipping costs 0
- **THEN** the total is 38,50 euro

#### Scenario: Rounding
- **WHEN** several lines are summed
- **THEN** the total has no floating point artifacts such as 0.1 + 0.2 issues
