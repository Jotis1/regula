---

name: RadarChart
description: "Gráfica de radar: una serie por polígono sobre ejes que salen del centro. Se recorre eje a eje."
interactive: true
---

**Props.** `axes` (los ejes, desde arriba en el sentido de las agujas del reloj), `series` [{`name`, `data` (un valor por eje), `color`?}], `max` (por defecto, un techo redondo), `levels` (por defecto, los que dan números redondos), `legend` (`"bottom"`, por defecto con dos series o más - `"right"` - `false`), `empty`, `format`, `interactive`, `labels` (`axis` y `series(n)`, las cabeceras de la tabla para lectores) y `aria-label`.

**Uso.** Para comparar pocas series en varios ejes de la misma escala: actividad por día, puntuaciones por área. Con muchos ejes o valores exactos, una `Table` o una `BarChart`.

**Interacción.** Al pasar cerca de un eje, una burbuja compara todas las series en él. Los nombres de la leyenda muestran y ocultan su serie, y la escala se ajusta a lo que queda.

**Visual.** La forma es la del Figma (`Radar chart`, `1084:7362`): rejilla de polígonos y rayos en `border-secondary`, y cada serie con el borde de 2 px y un relleno muy suave. La escala va por encima de los polígonos, para que siempre se lea.

**Datos que faltan.** Pasa `null` donde no haya dato: queda un hueco y se lee «Sin datos». Un cero es un cero. Sin ningún dato se lee «Sin datos», o lo que pases en `empty`.

**Nombres largos.** Van en varias líneas, y el dibujo encoge lo justo para que se lean enteros.

**Formato.** `format` acepta las opciones de `Intl.NumberFormat` (`{ style: "currency", currency: "EUR" }`) o una función. Desde una página de servidor de Next.js o en una isla de Astro usa el objeto: una función no llega al navegador. Sin `format`, los números salen con los separadores del idioma del catálogo.

**Solo el dibujo.** `interactive={false}` quita el recorrido, la selección y el foco: para maquetas, papel o una miniatura.

**Accesibilidad.** Se entra con el tabulador y se recorre con las flechas. Los valores de cada eje se anuncian, y todos van en una tabla solo para lectores: un eje por fila y una serie por columna. Sin JavaScript se ve el dibujo completo, sin botones que no harían nada. La gráfica reserva su alto: la página no salta al activarse.
