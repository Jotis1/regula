## ADDED Requirements

### Requirement: Los componentes se encuentran por sus otros nombres
`search` SHALL encontrar un componente por los nombres con que se le conoce en otros sistemas, en inglés y en español.

#### Scenario: Nombre de otro sistema
- **WHEN** se busca `switch`, `drawer`, `combobox`, `stepper` o `snackbar`
- **THEN** salen `Toggle`, `Slideout`, `Autocomplete`, `ProgressSteps` y `ToastProvider`

#### Scenario: En español
- **WHEN** se busca «contraseña», «cargando» o «estado vacío»
- **THEN** salen `Input`, `Spinner` y `EmptyState`
