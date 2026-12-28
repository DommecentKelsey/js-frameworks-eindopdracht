## ADDED Requirements

### Requirement: Design tokens
The app SHALL define all colors, spacing, radii and fonts as CSS variables and components SHALL NOT use hard-coded color values.

#### Scenario: Token usage
- **WHEN** a component needs a color
- **THEN** it uses a CSS variable from the token file

### Requirement: Light and dark theme
The app SHALL provide a light and a dark theme and a switch in the header to change between them.

#### Scenario: Toggle theme
- **WHEN** the user clicks the theme switch
- **THEN** the whole app changes theme immediately without a page reload

#### Scenario: Remember choice
- **WHEN** the user reloads the page after choosing a theme
- **THEN** the same theme is applied

#### Scenario: First visit
- **WHEN** no theme has been saved and the system prefers dark
- **THEN** the dark theme is used

#### Scenario: Storage unavailable
- **WHEN** localStorage cannot be read or written
- **THEN** the app still works with the system preferred theme and shows no error

### Requirement: Accessible switch
The theme switch SHALL be reachable by keyboard and SHALL have an accessible name.

#### Scenario: Keyboard use
- **WHEN** the user focuses the switch and presses Enter or Space
- **THEN** the theme changes
