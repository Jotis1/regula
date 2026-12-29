## ADDED Requirements

### Requirement: Ejemplos enteros en la ficha de Terminal
La ficha de `Terminal` SHALL enseñar una instalación y una sesión con un agente con su código entero, con las líneas en una constante con su tipo. Cada pieza SHALL tener al lado qué es.

#### Scenario: Copiar la sesión con un agente
- **WHEN** se copia el código de la sesión con un agente en un proyecto con Regula
- **THEN** compila y se ve como en la página

### Requirement: Logo del agente en la portada
La terminal de la portada SHALL llevar el logo de Claude en las líneas del agente.

#### Scenario: Abrir la portada
- **WHEN** la sesión llega a lo que dice el agente
- **THEN** su línea empieza con el logo de Claude
