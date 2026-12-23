# Design

## Context

El lienzo es una caja flexible que centra, y dentro hay un envoltorio con `max-w-full`. Ese envoltorio mide lo que su contenido, y un componente con `w-full` mide lo que su envoltorio: ninguno pone el ancho. En una app no pasa, porque el contenedor sí lo tiene.

Hoy se evita con `wide: true` en 32 puntos de partida. El arreglo de `Slider` en `fix-component-review` fue otra marca más.

## Goals / Non-Goals

**Goals:**
- Arreglar la causa en `Playground` y quitar las marcas.

**Non-Goals:**
- Las gráficas: irán en otro cambio.
- El desplegable de filas por página de `Pagination`: es nativo a propósito, por peso.

## Decisions

### D1. El envoltorio siempre a todo el ancho
`w-full` en el envoltorio. Lo que se ajusta a su contenido se centra con `text-align: center`, que el componente no hereda, y márgenes automáticos. Probado con estilos inyectados en los 134 ejemplos: se arreglan los nueve y no se rompe ninguno. Los que ocupan su fila, como `Tabs`, `RadioGroup` o `ChartLegend`, pasan a empezar a la izquierda, como en una app.

Alternativa descartada: marcar los nueve. El siguiente componente volvería a fallar.

### D2. Un test que recorre los 134
Mide cada ejemplo y falla si se queda sin ancho o se sale del lienzo. Tarda unos 25 segundos. Lo que se desplaza por dentro a propósito, como `ChannelBanner`, va en una lista con su motivo.

### D3. Los filtros y las celdas, con `OptionSelect`
La pieza interna de `Select` que ya usa `DatePicker`. Si nadie más usa `NativeSelect`, se borra.

### D4. El icono de archivo, en el ejemplo
`Message` recibe el icono por `file.icon`; sin él pinta uno genérico. El paquete no trae `@untitledui/file-icons` para no sumar sus 52 dibujos, así que lo pone el ejemplo.

### D5. Laptop: pantalla de 820 px sobre 1024
El cuerpo va de 88 a 936. Con 14 px a cada lado, la pantalla va de 102 a 922.

## Risks / Trade-offs

- [`FilterMenu`, `FilterPanel`, `FilterBar` y `Table` pueden pesar más] → Los tres primeros ya cargan `MultiSelect`, que comparte piezas. Se mide y se dice en la PR.
- [La lista de una celda podría cortarse en la tabla] → Se pinta fuera de ella, como en `Select`. Se prueba.
- [Cambia el aspecto de muchos ejemplos] → Es solo la guía. Las capturas aprobadas no usan el ejemplo interactivo.
