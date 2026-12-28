## ADDED Requirements

### Requirement: Filter by category
The user SHALL be able to filter products by category: all, subscriptions or extras.

#### Scenario: Choose extras
- **WHEN** the user selects "Extra's"
- **THEN** only the three extras are shown

### Requirement: Filter by maximum price
The user SHALL be able to filter products by a maximum price.

#### Scenario: Low maximum
- **WHEN** the maximum price is set to 10
- **THEN** only products costing 10 or less are shown

### Requirement: Sorting
The user SHALL be able to sort by price ascending, price descending and name.

#### Scenario: Price descending
- **WHEN** the user selects "Prijs aflopend"
- **THEN** the most expensive product is shown first

### Requirement: Result counter
The overview SHALL show how many products are currently shown.

#### Scenario: Counter updates
- **WHEN** the user applies a filter that leaves two products
- **THEN** the counter reads two items

#### Scenario: Singular
- **WHEN** exactly one product is shown
- **THEN** the counter uses the singular form

### Requirement: Empty result
The overview SHALL show an empty state with a reset button when no product matches.

#### Scenario: Nothing matches
- **WHEN** the filters leave no products
- **THEN** a message "Geen resultaten" and a button to clear the filters are shown and the counter reads zero

#### Scenario: Clear filters
- **WHEN** the user clicks the clear button
- **THEN** all products are shown again and the query is cleared

### Requirement: Filters in the url
The filters and sorting SHALL be stored in the url query so they can be shared and survive a refresh.

#### Scenario: Reload
- **WHEN** the user reloads `/?categorie=extra&sorteer=prijs-aflopend`
- **THEN** the same filter and sorting are applied

#### Scenario: Invalid query
- **WHEN** the url contains `?maxprijs=abc`
- **THEN** the invalid value is ignored and the default is used without an error

### Requirement: Source data untouched
Filtering and sorting SHALL use computed values and SHALL NOT mutate the source data.

#### Scenario: Sort copy
- **WHEN** the products are sorted
- **THEN** a copy of the list is sorted and the original order is unchanged
