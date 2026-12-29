## MODIFIED Requirements

### Requirement: Avisos por encima de las capas
Un aviso de `ToastProvider` SHALL verse por encima de un `Modal` o un `Slideout` abierto, y los lectores de pantalla SHALL poder encontrarlo. No SHALL tapar el pie de la capa ni su botón de cerrar. Pulsar en el aviso no SHALL cerrar la capa.

#### Scenario: Guardar desde un modal
- **WHEN** hay un `Modal` abierto y se lanza un aviso
- **THEN** el aviso se ve delante del fondo, y su X lo cierra sin cerrar el modal

#### Scenario: Aviso antes de abrir un panel
- **WHEN** hay un aviso con «Deshacer» en pantalla y se abre un `Slideout` con «Guardar», a 390 y a 1280 px
- **THEN** el aviso queda encima del pie, y se puede pulsar «Guardar», «Deshacer» y la X del panel

### Requirement: Qué hace el clic en el chat
Cada mensaje seleccionable de un `ChatBox` SHALL decir qué hace: con ratón, al pasar por encima o con el foco, una marca con la chincheta y «Destacar»; en táctil, la chincheta siempre; y el elegido, siempre, con «Destacado». Su nombre accesible SHALL empezar por la acción y decir de quién es el mensaje. Los textos SHALL poder cambiarse con `labels`, y el icono con `selectIcon`.

#### Scenario: Qué hace el clic
- **WHEN** con ratón se pasa por encima de un mensaje seleccionable
- **THEN** sale a su derecha la chincheta con «Destacar», y el texto del mensaje no se mueve

#### Scenario: En táctil
- **WHEN** se pinta un `ChatBox` con `onSelect` en una pantalla sin hover
- **THEN** cada mensaje seleccionable enseña la chincheta sin texto, y el elegido la chincheta con «Destacado»

#### Scenario: Nombre del botón
- **WHEN** un lector de pantalla llega al mensaje de «lucia_88» «¿Has mirado detrás del cuadro?»
- **THEN** lo lee como «Destacar el mensaje de lucia_88: ¿Has mirado detrás del cuadro?»

#### Scenario: Otros textos
- **WHEN** se pasa `labels={{ select: "Responder", selected: "Respondiendo" }}`
- **THEN** la marca y el nombre accesible usan esos textos

#### Scenario: Marca en la primera línea
- **WHEN** un mensaje seleccionable ocupa varias líneas
- **THEN** solo su primera línea deja sitio a la marca, y las demás ocupan todo el ancho

#### Scenario: Nombre muy largo
- **WHEN** a 320 px el nombre de quien escribe no cabe junto a la marca
- **THEN** el nombre se recorta y no queda una línea vacía encima

## ADDED Requirements

### Requirement: Un aviso con botón también se va
Un aviso con `actions` SHALL cerrarse solo a los 10 s. `autoClose` SHALL cambiar ese tiempo, y con `false` el aviso SHALL quedarse. El tiempo SHALL pararse con el ratón encima o el foco dentro.

#### Scenario: Deshacer
- **WHEN** sale un aviso con «Deshacer» y nadie lo toca
- **THEN** a los 6 s sigue en pantalla y a los 10 s se va

#### Scenario: A punto de pulsar
- **WHEN** el foco entra en «Deshacer» a los 9 s
- **THEN** el aviso no se va mientras el foco siga dentro

#### Scenario: No se puede perder
- **WHEN** el aviso lleva «Reintentar» y `autoClose={false}`
- **THEN** se queda hasta que alguien lo cierra

### Requirement: Escape sale de la capa desde cualquier campo
Con un `Modal` o un `Slideout` abierto, Escape SHALL cerrarlo con el foco en cualquier campo de la librería que esté cerrado. Si el campo tiene su lista o su panel abierto, el primer Escape SHALL cerrar solo eso.

#### Scenario: Selector múltiple cerrado
- **WHEN** el foco está en un `MultiSelect` cerrado dentro de un `Modal` y se pulsa Escape
- **THEN** se cierra el modal

#### Scenario: Selector múltiple abierto
- **WHEN** la lista de ese `MultiSelect` está abierta y se pulsa Escape
- **THEN** se cierra la lista y el modal sigue abierto

### Requirement: NumberInput enseña el valor que recibe
`NumberInput` SHALL enseñar el `value` que recibe aunque no caiga en un paso contado desde `min`, y SHALL enviar ese mismo número. SHALL caber en una columna de 280 px sin ensancharla.

#### Scenario: Fuera del paso
- **WHEN** se pinta con `value={2000}`, `min={1}` y `step={50}`
- **THEN** se lee 2000 y eso es lo que se envía

#### Scenario: En un móvil
- **WHEN** está en una rejilla de una columna a 320 px
- **THEN** la página no se desplaza a lo ancho

### Requirement: Columnas de Table en estrecho
Cada columna de `Table` SHALL admitir `narrow`: con `hide` desaparece cuando la tabla es estrecha, y con `below` su valor SHALL salir bajo el de la primera columna. Sin ella, la tabla se desplaza. Con `wrap`, el texto de la columna SHALL poder partir en líneas.

#### Scenario: Lista de gastos en un móvil
- **WHEN** a 320 px una tabla tiene concepto, categoría con `below`, fecha con `hide`, importe y un botón
- **THEN** se ven el concepto con su categoría debajo, el importe y el botón entero, sin desplazar

#### Scenario: Lector de pantalla
- **WHEN** una columna tiene `below` y la tabla es estrecha
- **THEN** su valor se lee una sola vez, con el nombre de la columna

### Requirement: La casilla dice qué fila es
La casilla de cada fila de `Table` SHALL llamarse con el texto de su primera columna. Si no tiene texto, SHALL decir el número de fila.

#### Scenario: Elegir un gasto
- **WHEN** un lector de pantalla llega a la casilla de la fila «Alquiler»
- **THEN** lee «Seleccionar Alquiler»

### Requirement: Nivel del título en Table y CalendarView
`Table` y `CalendarView` SHALL admitir `headingLevel`, de 1 a 6 y 3 por defecto, que cambia la etiqueta del título y no su aspecto.

#### Scenario: Bajo el título de la página
- **WHEN** `CalendarView` va justo después del `h1` con `headingLevel={2}`
- **THEN** su título es un `h2` y axe no da `heading-order`

### Requirement: Eventos del mes que se pulsan
Con `onSelectEvent`, los eventos de la vista de mes de `CalendarView` SHALL ser botones. Un evento SHALL admitir `id`. En estrecho, tocar un día SHALL enseñar su lista y no SHALL llamar a `onSelectDate`.

#### Scenario: Abrir una tarea
- **WHEN** a 1280 px se pulsa un evento del mes
- **THEN** se llama a `onSelectEvent` con ese evento y no a `onSelectDate`

#### Scenario: Tocar un día en un móvil
- **WHEN** a 390 px se toca un día con eventos
- **THEN** sale su lista y no se llama a `onSelectDate`

### Requirement: Color de ProgressBar
`ProgressBar` SHALL admitir `color`: marca por defecto, `success`, `warning` y `error`. SHALL ocupar el ancho de su caja también dentro de una fila flexible, como el pie de `MetricCard`.

#### Scenario: Presupuesto superado
- **WHEN** se pinta con `color="error"` en el pie de una `MetricCard`
- **THEN** la barra ocupa el ancho del pie en el color de error, en claro y en oscuro

### Requirement: Campos de FilterBar con su nombre
Cada campo de `FilterBar` SHALL anunciarse con su etiqueta, también cuando ya tiene un valor. «Limpiar todo» SHALL salir una sola vez. Las vistas, el buscador y los botones de la barra SHALL medir lo mismo de alto.

#### Scenario: Filtro con un valor
- **WHEN** un lector de pantalla llega al campo «Categorías» con «Comida» elegida
- **THEN** lee «Categorías» y «Comida»

#### Scenario: Con filtros aplicados
- **WHEN** la barra tiene `fields`, `activeFilters` y `onClear`
- **THEN** hay un solo «Limpiar todo»

### Requirement: El ancho justo en una columna
En una columna flexible, `StreamStatus` y `ButtonGroup` SHALL medir lo que su contenido. `TreeView` SHALL ocupar el ancho de su caja.

#### Scenario: Grupo de botones en una columna
- **WHEN** un `ButtonGroup` de dos botones va en una columna flexible de 800 px
- **THEN** mide lo que sus dos botones

#### Scenario: Árbol con nombres largos
- **WHEN** un `TreeView` está en una caja de 700 px y un nombre mide 500
- **THEN** el nombre se lee entero

### Requirement: Mensaje fijado en un panel
`StreamPinnedMessage` SHALL admitir `size`, con `md` por defecto, y `sm` con las letras del `ChatBox` pequeño.

#### Scenario: Junto al chat del panel
- **WHEN** se pinta con `size="sm"` sobre un `ChatBox` con `size="sm"`
- **THEN** los dos textos miden lo mismo

### Requirement: Menú del móvil que la app puede cerrar
Con `responsive`, `SidebarNav` SHALL admitir `menuOpen` y `onMenuOpenChange`. Un `CommandMenu` abierto desde ese menú SHALL enfocar su buscador, también con ratón o dedo.

#### Scenario: Buscar desde el menú
- **WHEN** a 390 px se abre el menú, se pulsa un botón de `featured` que abre un `CommandMenu`, se escribe y se elige una opción que pone `menuOpen` a falso
- **THEN** lo escrito llega al buscador y se cierran las dos capas

### Requirement: El valor de una celda select lo lleva la app
Una celda `select` de `Table` con `onChange` SHALL enseñar siempre el valor que recibe. Sin `onChange`, SHALL guardar el suyo.

#### Scenario: La app no acepta el cambio
- **WHEN** se elige otra opción y la app no cambia la fila
- **THEN** la celda sigue enseñando la de antes

### Requirement: TreeView en el idioma de Regula
Los nombres que `TreeView` da a sus controles SHALL ir en el idioma de `RegulaMessages`, sea cual sea el del navegador.

#### Scenario: Navegador en inglés
- **WHEN** el navegador está en inglés y Regula en español
- **THEN** el botón de una carpeta abierta se llama «Contraer»

### Requirement: El chat se para mientras se elige
Con `onSelect`, `ChatBox` SHALL dejar de mover sus mensajes con el ratón encima o con el foco del teclado dentro, y SHALL decir que está en pausa si hay otros nuevos. Un mensaje borrado SHALL irse al momento. Sin `onSelect`, SHALL seguir sin necesitar JavaScript.

#### Scenario: Llega un mensaje antes del clic
- **WHEN** el ratón está sobre un mensaje y llegan tres
- **THEN** el mensaje sigue en su sitio, se lee «Chat en pausa», y al salir el ratón aparecen los tres

### Requirement: Barra vacía con cero
`ProgressBar` SHALL no pintar relleno con `value={0}`. Por encima de 0, SHALL pintar al menos un 3 %.

#### Scenario: Nada gastado
- **WHEN** `value` es 0
- **THEN** la barra está vacía

### Requirement: El marcador no se sale de la gráfica
La burbuja de `marker` SHALL ir bajo su punto cuando no quepa por encima dentro de la gráfica.

#### Scenario: Marcador en el pico
- **WHEN** `marker` señala el valor más alto de un `LineChart`
- **THEN** su burbuja no tapa lo que hay sobre la gráfica
