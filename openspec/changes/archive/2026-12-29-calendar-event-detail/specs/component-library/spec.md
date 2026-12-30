## ADDED Requirements

### Requirement: Detalle de un evento dentro del calendario
`CalendarView` SHALL admitir `detail` en las vistas de mes, semana y día. Con él, el calendario SHALL encogerse y enseñar el detalle a su derecha, dentro del mismo borde y sin tapar ningún día. Si el calendario mide menos de 896 px, el detalle SHALL abrirse en un `Modal`. Mientras está abierto SHALL ocupar el sitio de `aside`.

#### Scenario: Abrir un evento en el mes
- **WHEN** la app pasa `detail` a un `CalendarView` de 1200 px en la vista de mes
- **THEN** se ven los siete días de cada semana y, a su derecha, el detalle

#### Scenario: En un móvil
- **WHEN** la app pasa `detail` a un `CalendarView` de 358 px
- **THEN** el detalle se abre en una ventana con su botón de cerrar

### Requirement: Cerrar el detalle y volver al evento
Al abrirse `detail`, el foco SHALL ir a él. Escape SHALL llamar a `onCloseDetail`, y al cerrarse el foco SHALL volver al evento que lo abrió. En ancho SHALL NOT atrapar el foco. El evento cuyo `id` coincide con `selectedEvent` SHALL verse marcado y decirlo a un lector de pantalla.

#### Scenario: Escape
- **WHEN** alguien abre un evento con el teclado y pulsa Escape
- **THEN** se llama a `onCloseDetail` y el foco vuelve a ese evento

#### Scenario: Pasar a otro evento
- **WHEN** el detalle está abierto en ancho y se pulsa otro evento del mes
- **THEN** se llama a `onSelectEvent` con él, sin cerrar antes el primero

### Requirement: Añadir desde un día del calendario
Con `onAddEvent`, pulsar un día en la vista de mes SHALL abrir la lista de ese día en una tarjeta de 272 px, con un botón «Añadir» que llama a `onAddEvent` con la fecha. Las filas SHALL medir 28 px con ratón y 36 px con el dedo. En estrecho, el botón SHALL salir junto a la lista de debajo del mes.

#### Scenario: Un día con cuatro eventos
- **WHEN** se pulsa con ratón un día que tiene cuatro eventos
- **THEN** la tarjeta enseña los cuatro y mide menos de 200 px de alto

#### Scenario: Un día vacío
- **WHEN** se pulsa un día sin eventos y después «Añadir»
- **THEN** se llama a `onAddEvent` con esa fecha

### Requirement: La hora de un evento no se pierde
En las listas de un día de `CalendarView`, la hora SHALL ir delante del título. En la vista de mes, si el calendario se encoge por `detail`, la hora de cada evento SHALL bajar a una segunda línea y SHALL NOT desaparecer.

#### Scenario: Mes encogido
- **WHEN** se abre `detail` en un mes con un evento a las 10:00
- **THEN** «10:00» se sigue viendo dentro del evento

### Requirement: Detalle de un evento por piezas
`EventDetail` SHALL pintar un evento con las piezas que reciba: icono, título, hora, día, sitio, imagen, acciones y grupos. La hora SHALL ser el texto más grande y el día SHALL ir debajo; sin hora, el día SHALL ser el más grande. Una pieza que falta SHALL NOT dejar hueco. SHALL NOT tener una lista cerrada de tipos de evento.

#### Scenario: Una reunión
- **WHEN** se pinta con título, hora de 09:30 a 10:30 y día
- **THEN** la hora tiene la letra más grande del detalle

#### Scenario: Un cumpleaños
- **WHEN** se pinta solo con icono, título y día
- **THEN** no queda ningún hueco de más

### Requirement: Grupos del detalle de un evento
Los grupos de `EventDetail` SHALL separarse con espacio, mayor que el que hay dentro de cada grupo, y SHALL NOT llevar líneas. Cada uno SHALL tener un nombre para el lector de pantalla y SHALL admitir una etiqueta visible, que es opcional.

#### Scenario: Grupo sin etiqueta
- **WHEN** el grupo de archivos no lleva etiqueta
- **THEN** no se ve ningún título, y un lector de pantalla anuncia «Archivos»
