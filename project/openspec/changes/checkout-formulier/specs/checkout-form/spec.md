## ADDED Requirements

### Requirement: Checkout fields
The checkout SHALL contain fields for full name, e-mail, address, postal code, city and country.

#### Scenario: Fields present
- **WHEN** the cart contains items and the checkout is shown
- **THEN** all six fields and a submit button are shown

### Requirement: Required fields
Every field SHALL be required and an empty field SHALL show its own error message.

#### Scenario: Empty form
- **WHEN** the user submits the empty form
- **THEN** an error message is shown under each field

### Requirement: Trim input
The input SHALL be trimmed before it is validated and used.

#### Scenario: Only spaces
- **WHEN** a required field contains only spaces
- **THEN** it counts as empty and shows the required message

#### Scenario: Surrounding spaces
- **WHEN** the name is entered as "  Jan Peeters  "
- **THEN** the validated and stored value is "Jan Peeters"

### Requirement: Own validation rules
The form SHALL validate without browser validation or an external library and SHALL use custom Dutch messages.

#### Scenario: Invalid e-mail
- **WHEN** the e-mail is "jan@"
- **THEN** the message "Vul een geldig e-mailadres in." is shown

#### Scenario: Short name
- **WHEN** the name has one character
- **THEN** a message about the name is shown

#### Scenario: Invalid postal code
- **WHEN** the postal code contains symbols such as "@@"
- **THEN** the message "Vul een geldige postcode in." is shown

### Requirement: No submit on errors
The form SHALL NOT submit while any field is invalid.

#### Scenario: Blocked submit
- **WHEN** one field is invalid and the user submits
- **THEN** the order is not placed, the cart stays unchanged and the page does not reload

### Requirement: Focus first invalid field
After a failed submit the focus SHALL move to the first invalid field in form order.

#### Scenario: Focus
- **WHEN** the name is valid and the e-mail and address are invalid
- **THEN** the e-mail field receives focus

### Requirement: Errors clear when fixed
An error message SHALL disappear when the field becomes valid.

#### Scenario: Fix the error
- **WHEN** the user corrects an invalid e-mail after a failed submit
- **THEN** its message disappears while other messages stay

### Requirement: Accessible errors
Error messages SHALL be linked to their field with `aria-describedby` and invalid fields SHALL set `aria-invalid`.

#### Scenario: Screen reader
- **WHEN** a field is invalid
- **THEN** it exposes its error message to assistive technology

### Requirement: Successful order
A valid submit SHALL show a confirmation with the order summary and SHALL empty the cart.

#### Scenario: Order placed
- **WHEN** all fields are valid and the user submits
- **THEN** a confirmation page is shown, the cart count in the header is gone and the stored cart is empty

#### Scenario: Double submit
- **WHEN** the user presses the submit button twice quickly
- **THEN** only one order is placed

#### Scenario: Reload after order
- **WHEN** the user reloads after the confirmation
- **THEN** the cart is empty and no form is shown
