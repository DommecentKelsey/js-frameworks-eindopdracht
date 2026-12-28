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

### Requirement: Mobile menu
Below 1024 px the header navigation SHALL collapse into a menu button that opens and closes a menu with the same links.

#### Scenario: Open menu
- **WHEN** the user taps the menu button on a 360 px wide screen
- **THEN** the links to the overview and the cart appear and the button reports that the menu is expanded

#### Scenario: Close after navigating
- **WHEN** the user taps a link in the open menu
- **THEN** the page changes and the menu closes

#### Scenario: Close with Escape
- **WHEN** the menu is open and the user presses Escape
- **THEN** the menu closes and the focus returns to the menu button

#### Scenario: Wider screens
- **WHEN** the viewport becomes 1024 px or wider
- **THEN** the links are shown in the header and no menu button is visible

#### Scenario: Keyboard
- **WHEN** the menu button has focus and the user presses Enter or Space
- **THEN** the menu toggles

### Requirement: Footer links
Footer links SHALL lead to the matching pages on `https://nordhavncoffee.com`, SHALL open in a new tab with `rel="noopener noreferrer"`, and the e-mail and phone number SHALL be `mailto:` and `tel:` links.

#### Scenario: External link
- **WHEN** the user clicks "Retourbeleid" in the footer
- **THEN** the page on nordhavncoffee.com opens in a new tab and the app stays open

#### Scenario: Contact links
- **WHEN** the user clicks the e-mail address or the phone number
- **THEN** the mail app or the dialer opens

#### Scenario: No dead links
- **WHEN** a footer link is rendered
- **THEN** it has a real `href` and never `#` or an empty value
