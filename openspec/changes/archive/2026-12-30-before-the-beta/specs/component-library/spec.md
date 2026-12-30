## ADDED Requirements

### Requirement: Un solo aspecto por componente
Añadir una opción a `MetricCard`, `Table`, `ColorPicker`, `FilterBar`, `Message`, `InlineCTA`, `SectionHeader` o `PageHeader` SHALL cambiar solo lo que esa opción pinta. No SHALL cambiar el tamaño del texto ni los márgenes del resto, ni perder lo escrito dentro.

#### Scenario: Pie en una métrica
- **WHEN** dos `MetricCard` van en la misma fila y solo una lleva `footer`
- **THEN** la cifra, la etiqueta y los márgenes miden lo mismo en las dos

#### Scenario: Un campo a medio escribir
- **WHEN** una celda de `Table` tiene un campo con texto y la app activa `selection`
- **THEN** el texto sigue ahí

#### Scenario: Primera reacción
- **WHEN** un `Message` con un campo escrito dentro recibe su primera reacción
- **THEN** el texto sigue ahí

### Requirement: ColorPicker sin tipo
`ColorPicker` sin `type` SHALL ser el panel de color sólido, sin pestañas ni opacidad.

#### Scenario: Una app que guarda el hex
- **WHEN** se pinta `ColorPicker` sin `type`
- **THEN** no hay barra de opacidad, y el hex que recibe la app es el color que se ve

### Requirement: Un campo de color sin cifras
Mientras un campo numérico de `ColorPicker` no tenga ninguna cifra, el color no SHALL cambiar.

#### Scenario: Escribir otra opacidad
- **WHEN** se borran las cifras de «100%» en la opacidad
- **THEN** el color sigue opaco

### Requirement: Guardar el primer color
Con `onAddSwatch`, `ColorPicker` SHALL enseñar «Añadir» aunque no haya colores guardados.

#### Scenario: Lista vacía
- **WHEN** se pinta con `type="solid"`, `swatches={[]}` y `onAddSwatch`
- **THEN** sale «Añadir», y al pulsarlo la app recibe el color

### Requirement: Mandos de imagen que se ven
Cada mando de la imagen de `ColorPicker` SHALL cambiar la vista previa en todo su recorrido.

#### Scenario: Temperatura fría
- **WHEN** se baja la temperatura por debajo de cero
- **THEN** la imagen se ve más fría

### Requirement: NumberInput entrega lo que enseña
El número que `NumberInput` da a la app SHALL estar entre `min` y `max` y SHALL ser el que se ve en el campo.

#### Scenario: Por encima del máximo
- **WHEN** con `min={1}`, `max={100}`, `step={5}` y valor 8 se escribe 900 y se sale del campo
- **THEN** el campo enseña 100 y la app recibe 100

#### Scenario: Importe con céntimos
- **WHEN** con `min={0}`, `max={150000}`, `step={0.01}` y valor 113791,93 se escribe 200000
- **THEN** el campo y la app tienen 150000

### Requirement: Escape no cambia las casillas de TreeView
En `TreeView` con casillas, Escape no SHALL marcar ni desmarcar nada.

#### Scenario: Tres marcadas
- **WHEN** hay tres casillas marcadas y se pulsa Escape
- **THEN** siguen las tres

### Requirement: Enter no elige lo desactivado
En `Select` con búsqueda, Enter SHALL elegir la primera opción que se pueda elegir. Si no hay ninguna, no SHALL elegir nada.

#### Scenario: Única coincidencia desactivada
- **WHEN** se escribe «mad», solo coincide «Madrid» y está desactivada
- **THEN** Enter no cambia el valor

### Requirement: MultiSelect conserva lo que no está en la lista
`MultiSelect` SHALL conservar los valores elegidos que no están en `options` al marcar o desmarcar otros.

#### Scenario: Opción que ya no existe
- **WHEN** el valor es `["Lugo"]`, «Lugo» no está en la lista y se marca «Madrid»
- **THEN** la app recibe «Lugo» y «Madrid»

### Requirement: Elegir todo con una búsqueda
Con una búsqueda escrita, «Elegir todo» de `MultiSelect` SHALL sumar a lo elegido solo las opciones que se ven y se pueden elegir.

#### Scenario: Buscar y elegir todo
- **WHEN** se escribe «mad», solo se ve «Madrid» y se elige todo
- **THEN** se añade «Madrid» y nada más

### Requirement: MultiSelect en cualquier formulario
`MultiSelect` SHALL admitir `form`, `aria-label` y opciones con `disabled`, que no se pueden elegir.

#### Scenario: Fuera de su formulario
- **WHEN** un `MultiSelect` con `form="alta"` y `name="equipo"` está fuera del formulario `alta` y se envía
- **THEN** el envío lleva lo elegido en `equipo`

#### Scenario: Opción desactivada
- **WHEN** se pulsa una opción con `disabled`
- **THEN** no se elige

### Requirement: La pausa acaba cuando desaparece lo que tenía el foco
Un aviso o un chat que se paran con el foco dentro SHALL seguir cuando el elemento con el foco desaparece.

#### Scenario: Reintentar
- **WHEN** se pulsa «Reintentar» en un aviso y este pasa a «Guardado» sin botones
- **THEN** el aviso se va solo a su tiempo

#### Scenario: Mensaje borrado
- **WHEN** en un `ChatBox` con `onSelect` se borra el mensaje que tenía el foco
- **THEN** el chat sigue enseñando los mensajes nuevos

### Requirement: La hora actual de CalendarView avanza
Sin `today`, la línea de la hora de `CalendarView` SHALL seguir al reloj y no SHALL dar errores de hidratación.

#### Scenario: Abierto toda la mañana
- **WHEN** se abre en vista de semana a las 10:00 y pasan tres horas
- **THEN** la línea dice las 13:00

#### Scenario: Cambia el minuto al cargar
- **WHEN** el servidor lo pinta a las 10:00:59 y el navegador lo activa a las 10:01:01
- **THEN** no hay errores de hidratación

### Requirement: Eventos fuera de las horas visibles
`CalendarView` no SHALL pintar ni dejar alcanzar con el teclado los eventos que quedan enteros fuera de `hours`.

#### Scenario: Cena fuera de horario
- **WHEN** se pinta con `hours={[8, 18]}` y un evento a las 20:00
- **THEN** Tab no llega a él y las horas no se mueven

### Requirement: Tanto por ciento de StreamGoal
`StreamGoal` SHALL enseñar el tanto por ciento exacto, redondeado hacia abajo.

#### Scenario: 29 de 100
- **WHEN** se pinta con 29 de 100
- **THEN** dice 29 %

### Requirement: Un chat largo no se frena
`ChatBox` sin `onSelect` SHALL pintar como mucho los 100 últimos mensajes.

#### Scenario: Directo de varias horas
- **WHEN** la app le pasa 5.000 mensajes
- **THEN** pinta los 100 últimos

### Requirement: Terminal escribe aunque la página se repinte
Con `typing`, `Terminal` SHALL avanzar al mismo ritmo aunque su padre se repinte.

#### Scenario: Un reloj al lado
- **WHEN** su padre se repinta cada 100 ms con las mismas líneas
- **THEN** acaba de escribir en el mismo tiempo que sin repintados

### Requirement: Una foto que falló se reintenta
Una foto o carátula que no cargó SHALL intentarse otra vez cuando la app cambia de imagen y vuelve a ella.

#### Scenario: Corte de red
- **WHEN** una carátula falla, pasa otra canción y vuelve la primera con la red bien
- **THEN** se ve la carátula

### Requirement: Repetir letra o tamaño en el editor
En `TextEditor`, elegir una letra o un tamaño SHALL aplicarlo a lo seleccionado, aunque sea el último que se eligió.

#### Scenario: Dos palabras a 24
- **WHEN** se pone 24 a una palabra, se selecciona otra y se elige 24
- **THEN** las dos miden 24

### Requirement: VideoPlayer al cambiar de vídeo
Al cambiar `src`, los mandos de `VideoPlayer` SHALL decir el estado del vídeo nuevo. Activar el sonido SHALL oírse aunque el volumen estuviera a cero.

#### Scenario: Siguiente vídeo
- **WHEN** suena un vídeo a 1,5x y la app cambia `src`
- **THEN** el botón dice «Reproducir», el tiempo es cero y la velocidad es 1x

#### Scenario: Volumen a cero
- **WHEN** se baja el volumen a cero y se pulsa «Activar sonido»
- **THEN** el vídeo se oye

### Requirement: Soltar fuera corta el arrastre
`Carousel` no SHALL mover la diapositiva si no hay un botón pulsado.

#### Scenario: Soltar por debajo
- **WHEN** se pulsa la diapositiva, se sale por abajo, se suelta y se vuelve
- **THEN** la diapositiva no se mueve

### Requirement: CodeSnippet siempre tiene una pestaña elegida
Si desaparece la pestaña elegida de `CodeSnippet`, SHALL quedar elegida la última y SHALL poder enfocarse. Inicio y Fin SHALL ir a la primera y a la última.

#### Scenario: De tres a dos
- **WHEN** está elegida la tercera y la app pasa dos
- **THEN** la segunda está elegida y Tab llega a ella

### Requirement: Enter de una composición de teclado
En `CommandMenu` y `TagInput`, el Enter que confirma una palabra en un teclado de composición no SHALL ejecutar la orden ni crear la etiqueta.

#### Scenario: Escribir en japonés
- **WHEN** se compone una palabra en el buscador de `CommandMenu` y se confirma con Enter
- **THEN** no se ejecuta nada y el menú sigue abierto

### Requirement: FieldGroup obligatorio
`FieldGroup` con `required` SHALL decir a un lector de pantalla que es obligatorio.

#### Scenario: Entrar en el grupo
- **WHEN** un lector de pantalla llega a un `FieldGroup` «Avisos» con `required`
- **THEN** lee «Avisos» y que es obligatorio

### Requirement: Textos de FilterBar
`labels` de `FilterBar` SHALL admitir todos los textos que trae, también los de `advanced`.

#### Scenario: App en inglés
- **WHEN** se pinta `type="advanced"` con todos sus `labels` en inglés
- **THEN** no queda ningún texto en español

### Requirement: Buscador de FilterBar solo si se pide
`FilterBar` SHALL pintar el buscador solo con `search`, `searchValue` u `onSearch`, en todos sus tipos.

#### Scenario: Barra simple sin búsqueda
- **WHEN** se pinta `type="simple"` sin ninguna de las tres
- **THEN** no hay buscador

### Requirement: Los mismos nombres para lo mismo
Una capa que se controla desde la app SHALL usar `open`; lo que se abre y se cierra en `Accordion`, `open`, `defaultOpen` y `onOpenChange`; el elemento de la página actual, `current`; las líneas, `divider`; y el cambio de valor en `Tag` e `ImageViewer`, `onChange`.

#### Scenario: Nombre antiguo
- **WHEN** una app escribe `isOpen` en `ColorPickerDropdown`
- **THEN** la compilación falla con un error de tipo

## MODIFIED Requirements

### Requirement: Variantes de selección
`Select` SHALL ofrecer el tipo con búsqueda (el campo filtra mientras se escribe). Elegir varias con etiquetas SHALL ser `MultiSelect` con `display="tags"`. `RadioGroup` SHALL ofrecer los tipos con icono simple, avatar e icono de pago, además de los que ya tiene.

#### Scenario: Select con búsqueda
- **WHEN** el usuario escribe «mad» en un `Select` con `searchable`
- **THEN** la lista solo enseña las opciones que contienen «mad» y Enter elige la marcada

### Requirement: Variantes de feed y notificación
`ActivityFeed` SHALL ofrecer los divisores línea, conector y ninguno, el tipo de mensajes y los elementos de apoyo de etiquetas, archivo y texto. `Notification` SHALL ofrecer los tipos con imagen, con avatar y con indicador de progreso, además de los de icono.

#### Scenario: Notificación con progreso
- **WHEN** se pinta `Notification` con `progress={40}`
- **THEN** lleva debajo del texto una barra de progreso al 40 % anunciada como tal

### Requirement: Variantes de cabecera de sección y árbol
`SectionHeader` SHALL ofrecer pestañas debajo, y a la derecha acciones (también un grupo de botones), búsqueda y menú. `TreeView` SHALL ofrecer los tamaños `sm` y `md` y el tipo avanzado con conectores.

#### Scenario: Cabecera con pestañas
- **WHEN** se pinta `SectionHeader` con `tabs` de tres pestañas
- **THEN** las pestañas van debajo del título como `Tabs` de tipo `button-border` (las del Figma) y se manejan con las flechas

### Requirement: Los botones de un modal horizontal van a la derecha
En `Modal` con `layout="horizontal"`, las acciones SHALL ir a la derecha, también con `divider` y sin `footerStart`.

#### Scenario: Con líneas
- **WHEN** un modal horizontal lleva `divider`
- **THEN** sus botones acaban en el borde derecho del contenido
