---

name: ChartLegend
description: "Leyenda de series con un punto de color y el nombre, que también puede mostrarlas y ocultarlas."
interactive: false
---

**Props.** `series` [{`name`, `color`?}], `vertical`, `onToggle(index)`, `hidden` (posiciones ocultas), `onHighlight(index)` y `aria-label`. Las gráficas la incluyen solas cuando hay más de una serie.

**Cuándo usarla sola.** Cuando una leyenda sirve a varias gráficas o va en otro sitio de la tarjeta. Pasa las series en el mismo orden que la gráfica para que los colores coincidan.

**Con botones.** Con `onToggle`, cada nombre es un botón que muestra u oculta su serie: guarda tú las ocultas y pásalas en `hidden`. `onHighlight` avisa al pasar por un nombre o darle el foco, y con `null` al salir. Una función no cruza desde el servidor: úsala dentro de un componente de cliente.

**Detalles.** Sin `onToggle` funciona sin JavaScript. Es una lista: los lectores de pantalla dicen cuántas series hay. Los puntos son decorativos; una serie oculta se ve con el punto hueco y el nombre tachado, y se anuncia como botón sin pulsar.
