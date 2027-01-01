## REMOVED Requirements

### Requirement: Recetas por tipo de página
**Reason**: Una receta por tipo de página lleva a que todas salgan iguales.
**Migration**: Las normas de composición, y la ficha de cada componente para el código.

### Requirement: Recetas de pantallas de trabajo
**Reason**: Una receta por tipo de página lleva a que todas salgan iguales.
**Migration**: Las normas de composición, y la ficha de cada componente para el código.

### Requirement: La receta del tablero usa Card
**Reason**: Ya no hay receta del tablero.
**Migration**: El código está en la ficha de `Card`.

### Requirement: Cada receta enseña su pantalla
**Reason**: Una receta por tipo de página lleva a que todas salgan iguales.
**Migration**: Las normas de composición, y la ficha de cada componente para el código.

## MODIFIED Requirements

### Requirement: Buscar con las palabras de quien hace la app
El buscador del MCP SHALL devolver el componente útil entre los cinco primeros para lo que las apps de prueba buscaron sin encontrarlo.

#### Scenario: Palabras de una app
- **WHEN** se busca «importe dinero euros», «deshacer borrar», «arrastrar», «cambios sin guardar» u «OBS»
- **THEN** salen `NumberInput`, `ToastProvider`, `TreeView`, `Modal` y `StreamScene`

### Requirement: Ejemplos y receta del detalle de un evento
La ficha de `EventDetail` SHALL enseñar una reunión, un vuelo, un plan con foto y una entrega con tareas, con su código copiable. La ficha de `CalendarView` SHALL explicar cómo abrir, crear y borrar un evento, también en un móvil.

#### Scenario: Copiar el vuelo
- **WHEN** alguien copia el ejemplo del vuelo en su app
- **THEN** ve las dos horas con sus ciudades y la duración, hechas solo con piezas de Regula

## ADDED Requirements

### Requirement: El código difícil está en la ficha de su componente
Las fichas SHALL traer el código que cuesta acertar: salir de un formulario sin guardar, en `Modal`; mover una tarjeta con ratón, dedo y teclado, en `Card`; moderar un chat rápido, en `ChatBox`; y la página del overlay y el corte de conexión, en `StreamScene`. No SHALL decir cómo componer la página entera.

#### Scenario: Cambios sin guardar
- **WHEN** alguien abre la ficha de `Modal`
- **THEN** encuentra cómo preguntar antes de perder lo escrito, también al cerrar la pestaña y al pulsar un enlace

#### Scenario: Página del overlay
- **WHEN** alguien abre la ficha de `StreamScene`
- **THEN** encuentra cómo dejar el fondo transparente y quitar la cabecera de la app solo en esa página

### Requirement: Las direcciones de las recetas siguen llevando a algo
La dirección de cada receta retirada SHALL redirigir, en los dos idiomas, a la ficha que tiene su código o a las normas de composición.

#### Scenario: Enlace guardado
- **WHEN** alguien abre `/recipes/form/`
- **THEN** llega a la ficha de `Modal`

### Requirement: Obligatoria o recomendación
Cada norma SHALL decir si es obligatoria o una recomendación, y la web SHALL explicar que de una recomendación uno se puede apartar con un motivo. `/standards.json` SHALL conservar sus valores `must`, `should` y `may`.

#### Scenario: Leer una recomendación
- **WHEN** alguien abre `BKG-001`
- **THEN** ve que es una recomendación, su motivo y qué cuidar si hace otra cosa
