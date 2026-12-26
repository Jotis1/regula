## ADDED Requirements

### Requirement: Popover
La librería SHALL exportar `Popover`, un panel con contenido libre que se abre al pulsar su botón. SHALL cerrarse con Escape y al pulsar fuera, devolver el foco al botón y tener nombre accesible.

#### Scenario: Abrir y cerrar con el teclado
- **WHEN** se pulsa Intro sobre el botón y después Escape
- **THEN** el panel se abre con el foco dentro, se cierra y el foco vuelve al botón

#### Scenario: Sin sitio debajo
- **WHEN** el botón está al final de la ventana
- **THEN** el panel sale por el otro lado y no se corta

### Requirement: HoverCard
La librería SHALL exportar `HoverCard`, una tarjeta que se abre al pasar por encima de su elemento o al enfocarlo. SHALL seguir abierta mientras el ratón esté en el elemento o en la tarjeta, y SHALL cerrarse con Escape.

#### Scenario: Llevar el ratón a la tarjeta
- **WHEN** la tarjeta está abierta y el ratón pasa del elemento a ella
- **THEN** no se cierra, y lo de dentro se puede pulsar

#### Scenario: Pasar de largo
- **WHEN** el ratón cruza el elemento sin pararse
- **THEN** la tarjeta no se abre

#### Scenario: Pantalla táctil
- **WHEN** se toca un enlace con `HoverCard`
- **THEN** se sigue el enlace y no se abre ninguna tarjeta
