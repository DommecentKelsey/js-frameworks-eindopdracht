## ADDED Requirements

### Requirement: Clean code
The code SHALL NOT contain `console.log`, commented-out code or unused files and variables.

#### Scenario: Lint
- **WHEN** `npm run lint` is run
- **THEN** it reports no errors

### Requirement: Component structure
The app SHALL have at least nine useful components, at least three with props and at least two that emit events, each in its own file.

#### Scenario: Props and emits
- **WHEN** the components are reviewed
- **THEN** `ProductCard`, `OptionPicker`, `QuantityStepper` and `FormField` define props and `QuantityStepper`, `FormField` and `FilterBar` emit events

### Requirement: Meaningful directives
The templates SHALL use `v-for` with `:key`, `v-if`, `v-model`, `v-bind` and `v-on` where they fit.

#### Scenario: Keys
- **WHEN** a list is rendered with `v-for`
- **THEN** each item has a stable `:key`

### Requirement: No Vue 2 syntax
The code SHALL use Vue 3 `<script setup>` and Vue Router 5 syntax only.

#### Scenario: Router usage
- **WHEN** route data is needed
- **THEN** `useRoute()` and `useRouter()` are used and `useRoute()` is not destructured

### Requirement: Production build
The project SHALL build without errors.

#### Scenario: Build
- **WHEN** `npm run build` is run
- **THEN** it finishes successfully
