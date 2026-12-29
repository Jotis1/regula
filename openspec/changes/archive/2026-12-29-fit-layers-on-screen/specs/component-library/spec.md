## ADDED Requirements

### Requirement: Un modal cabe en la ventana
`Modal` no SHALL ser más alto que la ventana. Si su contenido no cabe, SHALL desplazarse solo el contenido, con la cabecera, la X y los botones a la vista. La zona que se desplaza SHALL poder usarse con el teclado.

#### Scenario: Contenido largo
- **WHEN** se abre un `Modal` con más contenido del que cabe
- **THEN** la X y los botones están dentro de la ventana, y se llega al final del contenido desplazándolo

#### Scenario: Título largo
- **WHEN** el título ocupa todo el ancho y hay `onClose`
- **THEN** ninguna línea del título queda debajo de la X

### Requirement: Botones que caben en el pie
En `Modal` y `Slideout`, los botones que no quepan en una fila SHALL ir uno encima de otro, a todo el ancho y con el último arriba. Ninguno SHALL salirse del panel. Si caben, SHALL verse como hasta ahora.

#### Scenario: Móvil
- **WHEN** un `Modal` con dos botones de texto largo se abre en una pantalla de 320 px
- **THEN** los dos se ven enteros, con el principal arriba

#### Scenario: Pie con algo a la izquierda
- **WHEN** un `Slideout` de 400 px lleva `footerStart` y dos botones que no caben juntos
- **THEN** todo se ve entero dentro del panel

### Requirement: Paneles flotantes dentro de la ventana
`HoverCard` SHALL desplazarse por dentro si es más alta que el hueco que tiene, y `Tooltip` no SHALL ser más ancho que la ventana.

#### Scenario: Tarjeta alta
- **WHEN** el contenido de una `HoverCard` es más alto que la ventana
- **THEN** la tarjeta queda dentro de la ventana y se llega a su final desplazándola

#### Scenario: Pantalla estrecha
- **WHEN** sale un `Tooltip` de texto largo en una pantalla de 320 px
- **THEN** se ve entero

### Requirement: Ayuda al tocar
Tocar un `HelpIcon` en una pantalla táctil SHALL abrir su ayuda. Tocar otra vez, tocar fuera o pulsar Escape SHALL cerrarla. Su zona para tocar SHALL medir al menos 24 px de lado.

#### Scenario: Tocar
- **WHEN** se toca el icono en un móvil
- **THEN** sale la ayuda, y se queda abierta al levantar el dedo

#### Scenario: Tocar fuera
- **WHEN** la ayuda está abierta y se toca otra parte de la página
- **THEN** se cierra
