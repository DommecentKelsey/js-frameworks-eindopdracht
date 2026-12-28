## ADDED Requirements

### Requirement: Responsive range
The layout SHALL work from 360 px wide up to wide screens without horizontal scrolling.

#### Scenario: Smallest screen
- **WHEN** the viewport is 360 px wide
- **THEN** no content is cut off and nothing needs horizontal scrolling

#### Scenario: Wide screen
- **WHEN** the viewport is wider than 1440 px
- **THEN** the content stays at most 1280 px wide and is centered

### Requirement: Breakpoints
The layout SHALL use one column below 600 px, two columns from 600 px and the desktop layout from 1024 px.

#### Scenario: Tablet
- **WHEN** the viewport is 768 px wide
- **THEN** product cards are shown in two columns

### Requirement: Readable and tappable
Text SHALL be at least 12 px and interactive elements SHALL be at least 40 px high.

#### Scenario: Touch targets
- **WHEN** a button or filter chip is shown on mobile
- **THEN** its tappable area is at least 40 px high
