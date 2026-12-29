## ADDED Requirements

### Requirement: Límites del movimiento al usar un control
El movimiento de `Spotlight`, `TreeView`, `ProgressSteps`, `Slider` y `PaginationDots` SHALL acabar en 300 ms como mucho y SHALL NOT retrasar los avisos del componente ni lo que anuncia. Con movimiento reducido, cada cambio SHALL ser inmediato. Nada SHALL animarse al cargar la página.

#### Scenario: Movimiento reducido en los cinco
- **WHEN** el sistema pide movimiento reducido
- **THEN** los cinco componentes pasan a su estado final sin animarse

### Requirement: Marco de Spotlight que se dibuja
Al activarse, el marco de `Spotlight` SHALL dibujarse desde su esquina superior izquierda, y su nota SHALL aparecer después. Lo que hay alrededor SHALL NOT moverse.

#### Scenario: Activar un Spotlight con nota
- **WHEN** un `Spotlight` con nota pasa a activo
- **THEN** el marco crece desde la esquina hasta rodear el contenido, y la nota aparece cuando está casi completo

### Requirement: Carpetas de TreeView que se despliegan
En `TreeView`, abrir y cerrar una carpeta SHALL desplegar y plegar sus hijos y girar su flecha, sin cambiar el manejo con teclado ni el arrastre de filas.

#### Scenario: Cerrar una carpeta
- **WHEN** se cierra una carpeta con el teclado
- **THEN** sus hijos se pliegan, el foco sigue en la carpeta y la flecha abajo lleva a la fila visible siguiente

#### Scenario: Abrir y cerrar deprisa
- **WHEN** se cierra una carpeta que aún se está abriendo
- **THEN** se pliega desde donde estaba, sin saltar

### Requirement: Línea de ProgressSteps que se llena
En `ProgressSteps`, al avanzar, la línea SHALL llenarse antes de que cambie la marca del paso. Al volver, SHALL vaciarse. Un salto de varios pasos SHALL ir paso a paso, y SHALL durar lo mismo sean los que sean.

#### Scenario: Avanzar un paso
- **WHEN** `current` pasa del segundo paso al tercero
- **THEN** la línea entre ambos se llena y después el tercero se marca como actual

### Requirement: Mando de Slider que se desliza
En `Slider`, un clic en la pista o una tecla SHALL deslizar el mando hasta su valor. Al arrastrar, el mando SHALL seguir al puntero sin retraso.

#### Scenario: Clic en la pista
- **WHEN** se hace clic lejos del mando
- **THEN** `onChange` recibe el valor al instante y el mando se desliza hasta ese punto

#### Scenario: Arrastrar
- **WHEN** se arrastra el mando
- **THEN** su centro va siempre bajo el puntero

### Requirement: Marca de PaginationDots que viaja
En `PaginationDots`, al cambiar de página, la marca SHALL viajar hasta la actual. Con `fillMs`, las rayas anteriores a la actual SHALL quedarse llenas. Al saltar, las del camino SHALL llenarse o vaciarse una detrás de otra desde donde estaba la primera, y el salto entero SHALL durar lo mismo sean las que sean.

#### Scenario: Pulsar una raya más adelante
- **WHEN** con `fillMs` y la primera raya actual se pulsa la cuarta
- **THEN** se llena lo que falta de la primera, después la segunda y después la tercera, y entonces empieza la cuarta
