---

name: BarChart
description: "Gráfica de barras, apiladas por defecto, para comparar cantidades por periodo o categoría. Se recorre y se selecciona."
interactive: true
---

**Props.** `labels`, `series` [{`name`, `data`, `color`?}], `stacked` (`true` por defecto; `false` para agrupadas), `format`, `legend` (`true`/`"top"` encima, `"right"` en columna a la derecha, `false` ninguna), `axisLabels` {`x`, `y`}, `selected`/`defaultSelected`/`onSelect`, `marker`, `interactive`, `width`/`height` y `aria-label`.

**Uso.** Gasto por categoría y mes. Cinco series como mucho: agrupa el resto en "Otros". Mismos colores de serie que `LineChart`.

**Interacción.** Al pasar por una columna, una burbuja enseña todas las series y el total. Al pulsar una o varias, debajo aparece la suma, la media y la diferencia con la anterior. `onSelect` recibe las posiciones seleccionadas, para filtrar otra parte de la página con ellas: mira la composición de abajo. Los nombres de la leyenda muestran y ocultan su serie, y la escala se ajusta a lo que queda.

**Formato.** `format` acepta las opciones de `Intl.NumberFormat` (`{ style: "currency", currency: "EUR" }`) o una función. Desde una página de servidor de Next.js o en una isla de Astro usa el objeto: una función no llega al navegador. Sin `format`, los números salen con los separadores del idioma del catálogo.

**Marcador.** `marker` {`index`, `type`?, `value`?, `label`?} deja fijo un `ChartMarker` sobre una barra: la línea desde lo alto de la pila y la burbuja con el total. Mientras se recorre la gráfica, se ve la burbuja de lo que se mira.

**Solo el dibujo.** `interactive={false}` quita el recorrido, la selección y el foco: para maquetas, papel o una miniatura.

**Accesibilidad.** Se entra con el tabulador y se recorre con las flechas, Inicio y Fin; Intro o Espacio seleccionan y Escape quita la selección. Cada valor se anuncia, y todos van también en una tabla solo para lectores. Pasa en `aria-label` qué cuenta la gráfica; por defecto dice "Gráfica de barras".

**Detalles.** La escala incluye el cero y baja de él si hay negativos. Sin JavaScript se ve el dibujo completo, sin botones que no harían nada. La gráfica reserva su alto: la página no salta al activarse. Los cambios de datos se animan en 260 ms, o son inmediatos con movimiento reducido.
