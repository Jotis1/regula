## ADDED Requirements

### Requirement: Un archivo se enseña igual en todas partes
El paquete SHALL tener `FileAttachment`, con `name`, `detail`, `icon` y `href`. Sin `icon`, SHALL llevar un icono genérico en un recuadro. Con `href`, toda la fila SHALL ser un enlace. `Message`, `ActivityFeed`, `InlineCTA`, `Table` y `FileUpload` SHALL enseñar el archivo con las mismas medidas y los mismos colores.

#### Scenario: El mismo archivo en dos sitios
- **WHEN** una app enseña un archivo sin icono propio en un chat y en una lista de actividad
- **THEN** los dos llevan el mismo recuadro, el nombre y el peso

#### Scenario: Un nombre largo
- **WHEN** el nombre no cabe en su sitio
- **THEN** se corta con puntos suspensivos y la fila no se sale

### Requirement: La fila señalada de un menú se ve en los dos temas
En `CommandMenu`, `Dropdown` y `ContextMenu`, la fila señalada con el ratón o el teclado SHALL tener un fondo distinto del de su panel, en claro y en oscuro.

#### Scenario: Moverse con las flechas en oscuro
- **WHEN** alguien abre un menú en el tema oscuro y pulsa la flecha abajo
- **THEN** ve en qué fila está

### Requirement: El paso actual se distingue en los dos temas
En `ProgressSteps`, el texto del paso actual SHALL tener un color distinto del de los pasos hechos, en claro y en oscuro.

#### Scenario: Pasos sin marcador, en oscuro
- **WHEN** los pasos son solo texto con una línea y el tema es el oscuro
- **THEN** el título del actual destaca sobre el de los hechos

### Requirement: Los botones de un modal horizontal van a la derecha
En `Modal` con `layout="horizontal"`, las acciones SHALL ir a la derecha, también con `dividers` y sin `footerStart`.

#### Scenario: Con líneas
- **WHEN** un modal horizontal lleva `dividers`
- **THEN** sus botones acaban en el borde derecho del contenido

### Requirement: El título de un evento usa el alto que tiene
En las vistas de semana y de día, el título de un evento SHALL ocupar las líneas que quepan en su bloque antes de cortarse, y la hora SHALL seguir viéndose si cabe.

#### Scenario: Una hora y media en una columna estrecha
- **WHEN** el título no cabe en una línea y el bloque tiene sitio debajo
- **THEN** sigue en la línea siguiente

### Requirement: El buscador del menú lateral abre el de la app
`SidebarNav` SHALL admitir `onOpenSearch` y `searchShortcut`. Con `onOpenSearch`, el buscador SHALL ser un botón con aspecto de campo: lupa y texto a la izquierda, y el atajo a la derecha si se da. En `slim` SHALL ser una lupa con nombre. En el menú del móvil, pulsarlo SHALL cerrar el menú antes de abrir el buscador.

#### Scenario: Pulsarlo
- **WHEN** alguien pulsa el buscador de un menú con `onOpenSearch`
- **THEN** la app recibe el aviso y puede abrir `CommandMenu`

#### Scenario: Con un lector de pantalla
- **WHEN** el foco llega al buscador
- **THEN** oye un botón, y no un campo donde escribir
