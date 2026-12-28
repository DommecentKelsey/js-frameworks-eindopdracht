## ADDED Requirements

### Requirement: Header
The app SHALL show a header on every page with the logo, links to the overview and the cart, the theme switch and a cart button showing the number of items.

#### Scenario: Cart count
- **WHEN** the cart contains items
- **THEN** the cart button shows the total quantity

#### Scenario: Empty cart
- **WHEN** the cart is empty
- **THEN** the cart button shows no count badge

#### Scenario: Active link
- **WHEN** the user is on the overview page
- **THEN** the overview link is marked as active

### Requirement: Footer
The app SHALL show a footer on every page with social links, customer service links and contact details.

#### Scenario: Footer visible
- **WHEN** any page is shown, including the 404 page
- **THEN** the footer is shown below the content

### Requirement: Logo links home
The logo SHALL link to the overview page.

#### Scenario: Click logo
- **WHEN** the user clicks the logo
- **THEN** the overview page opens without a full page reload
