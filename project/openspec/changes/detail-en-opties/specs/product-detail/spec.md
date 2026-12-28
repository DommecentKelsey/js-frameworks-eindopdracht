## ADDED Requirements

### Requirement: Detail content
The detail page SHALL show the name, tagline, description, rating with review count, price, tags, specifications, highlights and reviews of the selected product.

#### Scenario: Show specifications
- **WHEN** the detail of a subscription is open
- **THEN** bag size, roast freshness, origin, packaging, certification, caffeine and next ship date are shown

#### Scenario: Show highlights
- **WHEN** the detail is open
- **THEN** all four highlights are shown

### Requirement: Gallery
The detail page SHALL show a main image with thumbnails and SHALL switch the main image when a thumbnail is chosen.

#### Scenario: Choose thumbnail
- **WHEN** the user clicks the second thumbnail
- **THEN** the main image changes to that image

#### Scenario: Image text
- **WHEN** the gallery is shown
- **THEN** every image has a descriptive Dutch `alt` text and comes from `public/afbeeldingen/`

#### Scenario: Missing image
- **WHEN** an image fails to load
- **THEN** a neutral placeholder is shown and the layout does not jump

### Requirement: Format of dates
The next ship date SHALL be shown in a readable Dutch format.

#### Scenario: Ship date
- **WHEN** the value `2026-12-20` is shown
- **THEN** it reads as a Dutch date such as "20 december 2026"

### Requirement: Back navigation
The detail page SHALL offer a link back to the overview.

#### Scenario: Back link
- **WHEN** the user clicks the back link
- **THEN** the overview opens with the previous filters still applied
