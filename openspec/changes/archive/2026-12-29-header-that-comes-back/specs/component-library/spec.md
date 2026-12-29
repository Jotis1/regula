## ADDED Requirements

### Requirement: Cabecera que vuelve al subir
Con `revealOnScrollUp`, `HeaderNav` SHALL esconderse al bajar por la página y volver al subir, sin mover el contenido. SHALL quedarse a la vista arriba del todo, con el foco dentro o con un menú abierto. Con movimiento reducido SHALL aparecer sin animación. Sin la prop, SHALL seguir la página como hasta ahora.

#### Scenario: Subir un poco
- **WHEN** se baja 2000 px y se sube 40
- **THEN** la cabecera está a la vista, arriba

#### Scenario: Seguir bajando
- **WHEN** se vuelve a bajar 40 px
- **THEN** la cabecera se esconde

#### Scenario: Con el teclado
- **WHEN** está escondida y el foco llega a uno de sus enlaces
- **THEN** la cabecera vuelve y el enlace se ve
