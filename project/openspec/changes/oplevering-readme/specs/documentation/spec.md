## ADDED Requirements

### Requirement: README with AI reflection
The README SHALL contain a critical reflection on the use of AI, including what the AI did, what was checked, at least one real mistake made by the AI and what the student did personally.

#### Scenario: Reflection present
- **WHEN** a reader opens the README
- **THEN** a section about AI use with these points is found

#### Scenario: Real example
- **WHEN** the reflection names a mistake
- **THEN** it describes what went wrong, how it was noticed and how it was fixed

### Requirement: Run instructions
The README SHALL explain how to install, run and build the project.

#### Scenario: Fresh clone
- **WHEN** someone clones the repository
- **THEN** the README steps `npm install` and `npm run dev` start the app

### Requirement: Requirements overview
The README SHALL show where each assignment requirement is implemented.

#### Scenario: Find the composable
- **WHEN** a reader looks for the cart logic
- **THEN** the README points to `src/composables/useCart.js`
