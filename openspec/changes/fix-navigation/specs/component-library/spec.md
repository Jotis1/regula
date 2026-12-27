## ADDED Requirements

### Requirement: Un menú alto cabe en la pantalla
Los paneles de `Dropdown` y `ContextMenu`, con sus submenús, SHALL caber en el alto de la pantalla y desplazarse por dentro. La cabecera, el buscador y el pie de `Dropdown` SHALL seguir a la vista.

#### Scenario: Sesenta opciones
- **WHEN** se abre un `Dropdown` de 60 opciones en una pantalla de 600 px de alto y se pulsa Fin
- **THEN** la última opción se ve entera dentro de la pantalla

### Requirement: Grupos con los mismos valores
Dos grupos con elección de un `ContextMenu` SHALL poder usar los mismos valores. Elegir en uno SHALL avisar solo a ese grupo, con su valor.

#### Scenario: Sí y no en dos grupos
- **WHEN** los grupos «Rejilla» y «Guías» tienen las opciones `si` y `no`, y se elige `no` en «Guías»
- **THEN** solo «Guías» recibe `no`, y «Rejilla» no cambia

### Requirement: El buscador de la navegación lateral avisa
`SidebarNav` con `search` SHALL llamar a `onSearch` con el texto cada vez que cambia. En `sections-subheadings`, la lupa SHALL enseñar el campo y darle el foco.

#### Scenario: Escribir
- **WHEN** se escribe «inf» en el buscador
- **THEN** `onSearch` recibe «inf»

#### Scenario: Lupa
- **WHEN** se pulsa la lupa de `sections-subheadings`
- **THEN** sale el campo de búsqueda, con el foco dentro

### Requirement: Navegación lateral más larga que la pantalla
Cuando sus elementos no caben a lo alto, `SidebarNav` SHALL desplazar la lista por dentro. La marca y la ficha del usuario o de la cuenta SHALL seguir a la vista.

#### Scenario: Dieciocho elementos
- **WHEN** hay 18 elementos en una pantalla de 700 px de alto
- **THEN** se ven la marca y la ficha del usuario, y se llega al último elemento desplazando la lista

### Requirement: La navegación lateral sigue a la página
Con `responsive`, elegir un enlace SHALL cerrar el menú móvil. Cuando la página actual pasa a estar en un grupo cerrado, el grupo SHALL abrirse, y los demás no SHALL cambiar.

#### Scenario: Elegir en móvil
- **WHEN** a 390 px se abre el menú y se pulsa un enlace
- **THEN** el menú se cierra

#### Scenario: Página de un grupo cerrado
- **WHEN** «Proyectos» está cerrado y uno de sus elementos pasa a ser el activo
- **THEN** «Proyectos» se abre y se ve el elemento marcado

### Requirement: Cabecera con muchas secciones
En escritorio, las secciones de `HeaderNav` que no caben SHALL desplazarse dentro de su fila, en una sola línea. La marca, las acciones y la cuenta SHALL seguir a la vista.

#### Scenario: Nueve secciones
- **WHEN** hay nueve secciones en una pantalla de 1040 px
- **THEN** la página no se desplaza hacia los lados, y se llega a la última sección

### Requirement: Secciones completas en el menú móvil
En el menú móvil de `HeaderNav`, una sección con subsecciones SHALL tener su enlace y, aparte, un botón que las despliega. Las subsecciones SHALL llevar su contador.

#### Scenario: Ir a la sección
- **WHEN** a 390 px se abre el menú y se pulsa «Proyectos», que tiene subsecciones
- **THEN** se va a la página de Proyectos

#### Scenario: Desplegar
- **WHEN** se pulsa el botón de la flecha de «Proyectos»
- **THEN** salen sus subsecciones, y «Activos» lleva su contador

### Requirement: Pestañas que no caben
En horizontal, `Tabs` SHALL caber en su contenedor y desplazar por dentro las pestañas que no caben, con botones o con enlaces. La pestaña elegida SHALL quedar a la vista sin mover la página.

#### Scenario: Seis pestañas en un móvil
- **WHEN** se pintan seis pestañas a 320 px y se pulsa Fin
- **THEN** la página no se desplaza hacia los lados, y la última pestaña se ve entera

### Requirement: Pasos en horizontal con poco ancho
Cuando los textos no caben, `ProgressSteps` en horizontal SHALL enseñar solo el texto del paso actual. Los demás SHALL seguir para lectores de pantalla. Ningún texto SHALL montarse sobre otro.

#### Scenario: Cinco pasos en un móvil
- **WHEN** se pintan cinco pasos a 320 px con el segundo como actual
- **THEN** se ven los cinco marcadores y solo el texto del segundo, y la página no se desplaza hacia los lados

### Requirement: Nombres largos sin espacios
`Breadcrumbs` y `Pager` SHALL partir un nombre que no cabe en su contenedor.

#### Scenario: Nombre de archivo
- **WHEN** un elemento se llama con 70 letras sin espacios en una pantalla de 320 px
- **THEN** el nombre ocupa varias líneas, y la página no se desplaza hacia los lados

### Requirement: Menú de comandos en una pantalla baja
`CommandMenu` SHALL caber entero en la parte visible de la pantalla, descontando el teclado del móvil. Su lista SHALL desplazarse por dentro.

#### Scenario: Pantalla de 400 px de alto
- **WHEN** se abre con 30 comandos en una pantalla de 390 por 400 px
- **THEN** el panel se ve entero, con el buscador arriba y el pie abajo

### Requirement: El ratón quieto no elige
En `CommandMenu`, la opción activa SHALL cambiar con el ratón solo cuando el ratón se mueve.

#### Scenario: Flechas con el ratón encima
- **WHEN** el ratón está quieto sobre la lista y se pulsa ↓ ocho veces
- **THEN** la opción activa avanza ocho puestos, sin volver atrás

### Requirement: Paginar con el teclado
Al llegar a la primera o a la última página, el botón de `Pagination` que se ha pulsado SHALL conservar el foco y anunciarse como desactivado.

#### Scenario: Última página
- **WHEN** se pulsa Enter sobre «Siguiente» en la penúltima página
- **THEN** se ve la última, el foco sigue en «Siguiente», y volver a pulsarlo no hace nada

### Requirement: Área de los puntos de paginación
Con `onChange`, cada marca de `PaginationDots` SHALL poder pulsarse en un área de al menos 24 por 24 px, sin pisar la de sus vecinas.

#### Scenario: Puntos pequeños
- **WHEN** se pinta en `dot` y `md` con `onChange`
- **THEN** el área de cada punto mide al menos 24 px de lado, y ninguna se cruza con otra

### Requirement: Botón para abrir una carpeta
En `TreeView`, cada carpeta con elementos SHALL llevar un botón que la abre y la cierra sin elegirla, al alcance de un lector de pantalla. Pulsar el resto de la fila SHALL hacer lo de siempre.

#### Scenario: Pulsar la flecha
- **WHEN** se pulsa la flecha de una carpeta cerrada
- **THEN** la carpeta se abre, y `onSelect` no se llama
