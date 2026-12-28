---

name: LineChart
description: "Gráfica de líneas para la evolución de una o varias series en el tiempo. Se recorre, se mide un tramo y se amplía."
interactive: true
---

**Props.** `labels`, `series` [{`name`, `data`, `color`?}], `area` (relleno suave bajo la primera serie), `format`, `legend` (`true`/`"top"` encima, `"right"` en columna a la derecha, `false` ninguna), `axisLabels` {`x`, `y`}, `selected`/`defaultSelected`/`onSelect`, `marker`, `empty`, `interactive`, `width`/`height` y `aria-label`.

**Uso.** Cuatro series como mucho: con más, las líneas se tapan. Si hay que comparar valores exactos, una `Table`.

**Interacción.** Al pasar, una guía y una burbuja enseñan el valor de todas las series en ese punto. Al arrastrar se mide un tramo: debajo sale cuánto cambia cada serie, y se puede ampliar para verlo de cerca. `onSelect` recibe el principio y el final del tramo, o `null`. Los nombres de la leyenda muestran y ocultan su serie, y la escala se ajusta a lo que queda.

**Leyenda y títulos.** La leyenda va encima (por defecto con dos series o más) o a la derecha, en columna; ahí pasa debajo si al dibujo le quedan menos de 320 px. `axisLabels` pinta el título del eje vertical girado a la izquierda y el del horizontal bajo las etiquetas.

**Datos que faltan.** Pasa `null` donde no haya dato: queda un hueco y se lee «Sin datos». Un cero es un cero. Sin ningún dato se lee «Sin datos», o lo que pases en `empty`.

**Colores.** Por orden: `utility-brand-600`, `utility-pink-500`, `utility-sky-500`, `utility-orange-500` y `utility-purple-400`. Los vecinos se distinguen en claro, en oscuro y con las formas más comunes de daltonismo.

**Formato.** `format` acepta las opciones de `Intl.NumberFormat` (`{ style: "currency", currency: "EUR" }`) o una función. Desde una página de servidor de Next.js o en una isla de Astro usa el objeto: una función no llega al navegador. Sin `format`, los números salen con los separadores del idioma del catálogo.

**Marcador.** `marker` {`index`, `series`?, `type`?, `value`?, `label`?} deja fijo un `ChartMarker` sobre un punto. Mientras se recorre la gráfica, se ve la burbuja de lo que se mira.

**Solo el dibujo.** `interactive={false}` quita el recorrido, la selección y el foco: para maquetas, papel o una miniatura.

**Accesibilidad.** Se entra con el tabulador y se recorre con las flechas, Inicio y Fin; con Mayús se mide un tramo y Escape lo quita. Cada valor se anuncia, y todos van también en una tabla solo para lectores. Pasa en `aria-label` qué cuenta la gráfica ("Gastos de noviembre a octubre"); por defecto dice "Gráfica de líneas".

**Detalles.** La escala incluye el cero y baja de él si hay negativos. Sin JavaScript se ve el dibujo completo, sin botones que no harían nada. La gráfica reserva su alto: la página no salta al activarse. Los cambios de datos y lo que se selecciona se animan en 260 ms, o son inmediatos con movimiento reducido.
