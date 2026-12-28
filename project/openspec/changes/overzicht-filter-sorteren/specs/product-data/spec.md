## ADDED Requirements

### Requirement: Read-only source data
The app SHALL read all product information from `src/data/dommecent_kelsey.json` and SHALL NOT modify that file or mutate the imported data.

#### Scenario: Filtering does not mutate
- **WHEN** the user filters and sorts the products
- **THEN** the imported data keeps its original content and order

### Requirement: Derived product list
The app SHALL derive a product list from the data containing the three subscription plans and the three extras.

#### Scenario: Items available
- **WHEN** the overview loads
- **THEN** six products exist: One bag, Two bags, Four bags, Pour-over dripper, Tasting card set and Decaf swap

### Requirement: Dutch labels
The UI SHALL show Dutch labels for values from the data via a mapping, while the data file stays unchanged.

#### Scenario: Label mapping
- **WHEN** the roast profile `Light` is shown
- **THEN** the label reads "Licht"

#### Scenario: Unknown value
- **WHEN** a value has no Dutch mapping
- **THEN** the original text from the data is shown instead of an empty label

### Requirement: Price formatting
Prices SHALL be shown in euro with the Belgian Dutch format.

#### Scenario: Decimal price
- **WHEN** the price 13.5 is shown
- **THEN** it reads "€ 13,50"
