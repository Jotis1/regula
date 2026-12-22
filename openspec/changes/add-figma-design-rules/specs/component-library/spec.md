# Spec Delta

## ADDED Requirements

### Requirement: Texto de los campos en pantallas táctiles
Todo campo de `@jotis-me/react` en el que se escribe o se elige con un control nativo SHALL pintar su texto a 16 px o más cuando el puntero principal es táctil, en todos sus tamaños. Con ratón SHALL conservar el tamaño de su `size`. La altura del campo SHALL NOT cambiar.

#### Scenario: Input pequeño en un móvil
- **WHEN** se pinta un `Input` con `size="sm"` en un dispositivo con puntero táctil
- **THEN** su texto mide 16 px y el campo sigue midiendo 36 px de alto

#### Scenario: Input pequeño con ratón
- **WHEN** se pinta el mismo `Input` en un ordenador con ratón
- **THEN** su texto mide 14 px

#### Scenario: Campo dentro de otro componente
- **WHEN** se abre en un móvil el buscador de un `Dropdown` o el campo de enlace o de color de un `TextEditor`
- **THEN** lo que se escribe mide 16 px
