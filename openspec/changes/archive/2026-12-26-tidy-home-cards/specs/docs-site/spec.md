## ADDED Requirements

### Requirement: Las tarjetas de la portada no dejan huecos de sobra
En la portada, la tarjeta de los botones SHALL medir lo que mide su contenido y no cambiar de ancho mientras «Guardar» carga. La tarjeta del slider SHALL dejar el mismo margen por encima del mando que por debajo del número.

#### Scenario: Guardar cambia a cargando
- **WHEN** el puntero de muestra pulsa «Guardar»
- **THEN** el botón y su tarjeta miden lo mismo que antes de pulsarlo

#### Scenario: Slider en reposo
- **WHEN** se mira la tarjeta del slider en escritorio o en móvil
- **THEN** hay 20 px por encima del mando y 20 px por debajo del número
