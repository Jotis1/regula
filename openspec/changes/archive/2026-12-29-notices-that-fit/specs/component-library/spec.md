## ADDED Requirements

### Requirement: Avisos por encima de las capas
Un aviso de `ToastProvider` SHALL verse por encima de un `Modal` o un `Slideout` abierto, y los lectores de pantalla SHALL poder encontrarlo. Pulsar en el aviso no SHALL cerrar la capa.

#### Scenario: Guardar desde un modal
- **WHEN** hay un `Modal` abierto y se lanza un aviso
- **THEN** el aviso se ve delante del fondo, y su X lo cierra sin cerrar el modal

### Requirement: Cambiar un aviso en pantalla
`useToast` SHALL devolver `update(id, props)`, que cambia solo las props que recibe. Si el aviso ya no está, no SHALL hacer nada. Un aviso con `progress` menor que 100 no SHALL cerrarse solo, y al cambiar un aviso su tiempo SHALL empezar de nuevo.

#### Scenario: Una subida
- **WHEN** se lanza un aviso con `progress: 0`, se cambia a 60 y después a «Subido» con 100
- **THEN** es el mismo aviso todo el rato, y se cierra solo a los 6 s de acabar

#### Scenario: Ya cerrado
- **WHEN** se llama a `update` con el id de un aviso cerrado
- **THEN** no sale ningún aviso

### Requirement: El foco al cerrar un aviso
Si el foco está dentro de un aviso de `ToastProvider` y este se cierra, el foco SHALL pasar a otro aviso. Si no queda ninguno, SHALL volver al elemento que lo tenía antes.

#### Scenario: Con teclado
- **WHEN** se cierra con Enter el único aviso, y antes de entrar en él el foco estaba en «Guardar»
- **THEN** el foco vuelve a «Guardar»

### Requirement: Una pila de avisos que cabe
La región de avisos no SHALL ser más alta que la ventana. Si no cabe, SHALL desplazarse, con el aviso más nuevo a la vista.

#### Scenario: Pantalla baja
- **WHEN** hay cinco avisos largos en una ventana de 640 px de alto
- **THEN** se ve entero el último, y se llega al primero desplazando

### Requirement: Avisos con textos largos
En `Alert`, `Notification`, `Banner` y `EmptyState`, ningún texto ni botón SHALL salirse de su caja ni quedar debajo de la X. Los botones que no caben SHALL pasar de línea, y una palabra más larga que la caja SHALL partirse.

#### Scenario: Botones en el móvil
- **WHEN** un `Alert` con dos botones de texto largo se pinta a 320 px
- **THEN** los dos se ven enteros

#### Scenario: Nombre de archivo
- **WHEN** el título es un nombre de archivo de 70 letras sin espacios
- **THEN** se parte en varias líneas, ninguna debajo de la X

#### Scenario: Cabecera ancha
- **WHEN** un `EmptyState` con `media="users-row"` se pinta a 320 px
- **THEN** la página no se desplaza hacia los lados

### Requirement: Progreso que se lee bien
`ProgressBar` SHALL enseñar y anunciar el porcentaje sin decimales, y su burbuja no SHALL salirse de la barra por los lados. En `ProgressCircle`, una etiqueta larga SHALL quedar dentro del anillo.

#### Scenario: Un tercio
- **WHEN** `ProgressBar` recibe 33,333
- **THEN** se lee «33%»

#### Scenario: Al final
- **WHEN** `ProgressBar` con `label="top-floating"` llega a 100
- **THEN** la burbuja queda entera dentro del ancho de la barra
