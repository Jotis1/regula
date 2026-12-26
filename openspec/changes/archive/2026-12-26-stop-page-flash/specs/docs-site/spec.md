## ADDED Requirements

### Requirement: Cambio de página sin saltos
Al abrir una página, la navegación lateral MUST NOT moverse después del primer pintado, y su filtro SHALL verse desde ese momento si el navegador tiene JavaScript. En los navegadores que permiten esperar, el primer pintado SHALL incluir ya el contenido y el índice «En esta página».

#### Scenario: De un componente a otro
- **WHEN** se pulsa un componente en la navegación lateral
- **THEN** el filtro no desaparece y el menú no sube ni baja

#### Scenario: Página que llega a trozos
- **WHEN** el HTML llega despacio en Chrome
- **THEN** la página anterior sigue a la vista hasta que la nueva puede pintarse con su contenido y su índice

#### Scenario: Sin JavaScript
- **WHEN** se abre la web sin JavaScript
- **THEN** el filtro no se ve, porque no funcionaría

### Requirement: Grupos del lateral en una línea
En la navegación lateral de escritorio, el nombre de cada grupo SHALL caber en una línea, también cuando la barra de desplazamiento ocupa sitio.

#### Scenario: Grupo de nombre largo
- **WHEN** se abre una página de componente en Windows
- **THEN** «Etiquetas e identidad» ocupa una línea, con su icono, su cifra y su flecha
