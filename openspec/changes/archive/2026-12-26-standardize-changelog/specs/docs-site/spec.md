## ADDED Requirements

### Requirement: El historial enlaza lo que nombra
En `/changelog/`, el nombre de un componente del catálogo SHALL ser un enlace a su página, y cada versión SHALL enseñar los paquetes que se actualizan con un enlace a esa versión en npm.

#### Scenario: Componente nombrado
- **WHEN** una entrada dice «`Select`: ...»
- **THEN** `Select` lleva a `/components/select/`

#### Scenario: Código que no es un componente
- **WHEN** una entrada nombra `formData.getAll("x")`
- **THEN** se pinta como código, sin enlace

#### Scenario: Paquetes de la versión
- **WHEN** se mira la versión 0.19.0
- **THEN** están `react`, `tokens` y `assets`, y cada uno lleva a su 0.19.0 en npm

### Requirement: El historial está en Empezar
El historial de cambios SHALL ser una página de la sección Empezar, en la cabecera y en la navegación lateral.

#### Scenario: Abrir el historial
- **WHEN** se abre `/changelog/`
- **THEN** la cabecera marca Empezar y el lateral marca «Historial de cambios»
