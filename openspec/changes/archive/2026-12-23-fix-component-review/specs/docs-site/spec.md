# Spec Delta

## ADDED Requirements

### Requirement: Ejemplos que responden como el componente
El ejemplo interactivo de cada componente SHALL verse entero y responder como el componente real: lo que se abre con un clic SHALL abrirse y cerrarse, y un botón cuyo fin es abrir otra pieza SHALL abrirla. Las props que controlan si algo está abierto MUST NOT tener control.

#### Scenario: Color picker dropdown
- **WHEN** el usuario pulsa el selector de color del ejemplo
- **THEN** se abre su panel, y Escape lo cierra

#### Scenario: Filter bar
- **WHEN** el usuario pulsa el botón de filtros del ejemplo
- **THEN** se abre un panel de filtros

#### Scenario: Slider
- **WHEN** se abre la página de `Slider`
- **THEN** se ven la barra, su parte rellena y el tirador
