## ADDED Requirements

### Requirement: Rayas que se llenan
Con `variant="line"`, `onChange` y `fillMs`, `PaginationDots` SHALL llenar la raya actual en ese tiempo y SHALL avisar con `onFilled` al completarse, sin cambiar de página por su cuenta. `paused` SHALL detener el llenado donde está. Sin `fillMs`, SHALL verse como antes.

#### Scenario: Se completa
- **WHEN** la raya actual termina de llenarse
- **THEN** se llama a `onFilled` una vez y la página actual no cambia sola

#### Scenario: En pausa
- **WHEN** se activa `paused` con la raya a medias
- **THEN** se queda a medias, y sigue desde ahí al quitarlo
