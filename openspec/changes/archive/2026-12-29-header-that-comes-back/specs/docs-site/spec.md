## ADDED Requirements

### Requirement: Cabecera de la web al subir
La cabecera de la web SHALL volver al subir por la página, en el ordenador y en el móvil. A la vista, MUST NOT tapar el menú lateral, el índice de la página, la vista previa del ejemplo interactivo ni el título al que lleva un enlace.

#### Scenario: Ficha larga en el móvil
- **WHEN** se baja hasta el final de una ficha a 390 px y se sube un poco
- **THEN** la cabecera vuelve, con la búsqueda y el menú

#### Scenario: Enlace a un apartado de más arriba
- **WHEN** se pulsa en el índice un apartado que está más arriba
- **THEN** su título se ve entero
