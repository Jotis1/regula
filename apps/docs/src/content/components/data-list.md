---

name: DataList
description: "Pares de nombre y valor: los datos de un plan, un pedido o una persona."
interactive: true
---

**Props.** `items` [{`label`, `value`}], `layout` (`row` por defecto, el valor al lado - `stacked`, debajo), `align` (`start` por defecto - `end`, el valor al otro lado, para importes), `labels` ({`empty`}) y `className`.

**Cuándo.** Para los datos de una sola cosa. Para comparar varias, `Table`; para una cifra que destaca, `MetricCard`.

**Hueco estrecho.** Con `row`, por debajo de 384 px de hueco (el del componente, no el de la ventana), el valor pasa debajo de su nombre. Con `align="end"` siguen en la misma línea mientras quepan. Un valor largo se parte: no se corta.

**Sin valor.** `null`, `undefined` y un texto vacío se leen «Sin dato», para que el hueco no parezca un fallo. Un cero es un valor.

**Accesibilidad.** Es una `<dl>`: un lector de pantalla une cada nombre con su valor.
