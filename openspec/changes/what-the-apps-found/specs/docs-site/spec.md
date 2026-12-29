## ADDED Requirements

### Requirement: Recetas de pantallas de trabajo
La web y el MCP SHALL tener una receta para una lista de gestión, un formulario con cambios sin guardar, un tablero por columnas y el panel de quien emite en directo. La del directo SHALL explicar la página del overlay y qué enseñar cuando se corta la conexión.

#### Scenario: Hacer un tablero
- **WHEN** alguien abre la receta del tablero
- **THEN** ve con qué componentes se hace y cómo mover una tarjeta con ratón, con el dedo y con teclado

#### Scenario: Página del overlay
- **WHEN** alguien lee la receta del directo
- **THEN** encuentra cómo dejar el fondo transparente y quitar la cabecera de la app solo en esa página

### Requirement: Buscar con las palabras de quien hace la app
El buscador del MCP SHALL devolver el componente o la receta útil entre los cinco primeros para lo que las apps de prueba buscaron sin encontrarlo.

#### Scenario: Palabras de una app
- **WHEN** se busca «importe dinero euros», «deshacer borrar», «arrastrar», «cambios sin guardar» u «OBS»
- **THEN** salen `NumberInput`, `ToastProvider`, `TreeView` y las recetas del formulario y del directo

### Requirement: La ficha de Table dice qué ordena
La ficha de `Table` SHALL decir que ordena solo las filas que recibe, y enseñar cómo ordenar antes de paginar y qué columnas esconder en un móvil.

#### Scenario: Tabla con páginas
- **WHEN** alguien busca en la ficha cómo ordenar una tabla con `Pagination`
- **THEN** encuentra un ejemplo que ordena todo y después corta la página
