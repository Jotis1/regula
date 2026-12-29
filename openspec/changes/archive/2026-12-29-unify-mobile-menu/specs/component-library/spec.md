# Biblioteca de componentes

## ADDED Requirements

### Requirement: Un solo menú móvil
`HeaderNav` por debajo de su ancho de escritorio y `SidebarNav` con `responsive` SHALL enseñar la misma barra de 56 px y, al abrirla, el mismo menú: mismas filas, márgenes, letra y marca de la página actual. La marca y el botón no SHALL moverse al abrir, y la página de detrás no SHALL desplazarse.

#### Scenario: Mismas medidas
- **WHEN** a 390 px se abren un `HeaderNav` y un `SidebarNav` con los mismos elementos
- **THEN** cada fila mide lo mismo y está en el mismo sitio en los dos

#### Scenario: La barra no se mueve
- **WHEN** se abre el menú
- **THEN** la marca y el botón siguen en el mismo punto, y el botón pasa a ser una X

#### Scenario: Elegir un enlace
- **WHEN** se elige un enlace del menú
- **THEN** la página cambia y el menú se cierra

### Requirement: Filas del menú móvil
Una fila con contenido dentro SHALL abrirse y cerrarse al pulsarla en cualquier punto. Una fila sin contenido SHALL ser un enlace a su página. Las dos SHALL poder ir en la misma lista, con tres niveles como máximo. Si la página de una sección no está entre las de dentro, el menú SHALL añadirla como primer enlace.

#### Scenario: Enlaces y grupos mezclados
- **WHEN** se abre «Componentes», que lleva «Todos los componentes» y el grupo «Acciones»
- **THEN** «Todos los componentes» es un enlace y «Acciones» se despliega con sus páginas

#### Scenario: Página de la sección
- **WHEN** se abre «Cursos», con `href` propio y sin ningún hijo que lleve a él
- **THEN** su primer enlace es «Ir a Cursos»

### Requirement: Página actual en el menú móvil
Al abrir el menú, SHALL estar desplegados la sección y el grupo de la página actual, y los demás cerrados. La fila de la página actual SHALL quedar a la vista.

#### Scenario: Página en el tercer nivel
- **WHEN** se abre el menú en la página de `Button`
- **THEN** salen abiertos «Componentes» y «Acciones», con `Button` marcado y a la vista

### Requirement: Sección fuera de la cabecera
`HeaderNav` SHALL admitir en `mobile.section` una sección que no está en la cabecera. El menú SHALL pintarla debajo de las demás, separada y abierta. En el escritorio no SHALL salir.

#### Scenario: Ajustes de la cuenta
- **WHEN** a 390 px se abre el menú con `mobile.section` de «Ajustes» y tres páginas
- **THEN** «Ajustes» sale abajo con sus tres páginas a la vista, y las secciones de la cabecera conservan su orden

## MODIFIED Requirements

### Requirement: Menú móvil de la cabecera
Por debajo del ancho de escritorio, `HeaderNav` SHALL sustituir las secciones por un botón de menú que abre un panel a pantalla completa con buscador opcional, la navegación (las secciones con subsecciones se despliegan), los enlaces de pie y la cuenta. El panel SHALL atrapar el foco y cerrarse con Escape, devolviendo el foco al botón. Las acciones con `mobileActions` SHALL seguir en la barra con el menú abierto.

#### Scenario: Abrir y cerrar
- **WHEN** a 390px se pulsa el botón de menú y después Escape
- **THEN** el panel se abre con la navegación y el foco dentro, y al cerrarse el foco vuelve al botón

#### Scenario: Desplegar una sección
- **WHEN** en el panel se pulsa una sección con subsecciones
- **THEN** se despliegan sus subsecciones debajo y el botón de la sección pasa a `aria-expanded="true"`

### Requirement: Secciones completas en el menú móvil
En el menú móvil de `HeaderNav`, una sección con subsecciones SHALL ser una sola fila que las despliega, y su página SHALL poder alcanzarse desde la lista. Las subsecciones SHALL llevar su contador.

#### Scenario: Ir a la sección
- **WHEN** a 390 px se despliega «Proyectos» y se pulsa su primer enlace
- **THEN** se abre la página de Proyectos

#### Scenario: Desplegar
- **WHEN** se pulsa la fila de «Proyectos»
- **THEN** salen sus subsecciones, y «Activos» lleva su contador
