## 1. Fallos graves

- [x] 1.1 Test que abre un `Slideout` con un aviso en pantalla, a 390 y 1280 px, y falla hoy; avisos encima del pie de `Modal` y `Slideout`
- [x] 1.2 Aviso con botón: 10 s, y `autoClose` manda
- [x] 1.3 Escape desde un `MultiSelect` cerrado, y repaso de los demás `onKeyDown` sobre React Aria

## 2. Fallos medios y leves, cada uno con su test

- [x] 2.1 `NumberInput`: valor y ancho
- [x] 2.2 `ProgressBar` en una fila flexible y `color`
- [x] 2.3 `FilterBar`: nombre de los campos, un solo «Limpiar todo» y alturas
- [x] 2.4 `ChatBox`: hueco del nombre largo y `selectIcon`; `StreamPinnedMessage` en `sm`
- [x] 2.5 Anchos de `StreamStatus`, `ButtonGroup` y `TreeView`

## 3. Table y CalendarView

- [x] 3.1 `Table`: `narrow`, `wrap`, `headingLevel` y nombre de las casillas
- [x] 3.2 `CalendarView`: `headingLevel`, eventos como botones, `id` y toque en un día

## 4. Guías y normas

- [x] 4.1 Cuatro recetas, en la web y en el MCP
- [x] 4.2 Ficha de `Table` y `CMP-007`
- [x] 4.3 Palabras del buscador, con un test de las búsquedas que fallaron

## 5. Cierre

- [x] 5.0 Repetir las tres apps desde cero, leyendo las guías, con esta versión sin publicar
- [x] 5.1 Capturas nuevas vistas una a una, changeset y archivo de `calmer-ci`
- [x] 5.2 Corregir lo que encontró la segunda vuelta: `Table`, `SidebarNav`, `CommandMenu`, `TreeView`, `DatePicker` y las recetas
- [x] 5.3 Lo que quedaba suelto en los informes: `ChatBox` en pausa, `ProgressBar` a cero, burbuja de `marker`, `SectionHeader`, `AppIcon`
