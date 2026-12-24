---
"@jotis-me/tokens": minor
"@jotis-me/react": minor
---

Las gráficas son nuevas y se pueden usar: al pasar, al tocar o con las flechas enseñan el valor de todas las series, y la leyenda muestra y oculta cada una. `BarChart` selecciona barras y las suma, `LineChart` mide un tramo y lo amplía, y `PieChart` y `ActivityGauge` fijan una parte. `onSelect`, `selected` y `defaultSelected` conectan una gráfica con el resto de la página. Admiten números negativos y los cambios de datos se animan.

Cambios que pueden afectarte:

- Los colores de las series son otros (`seriesColors` pasa de seis a cinco) y se distinguen con daltonismo. Para conservar uno, pásalo en `color`.
- `LineChart`, `BarChart`, `PieChart`, `RadarChart` y `ActivityGauge` son componentes de cliente. Desde una página de servidor de Next.js o en una isla de Astro, `format` tiene que ser un objeto: `format={{ style: "currency", currency: "EUR" }}`. En Astro, añade `client:load` o `client:visible` para que respondan; sin él se ve solo el dibujo.
- `LineChart` y `BarChart` ocupan el ancho de su contenedor con el alto fijo de `height` (240), en lugar de escalarse, y debajo llevan una línea para el resumen. Con `interactive={false}` son solo el dibujo.
- La leyenda de `PieChart` y `ActivityGauge` enseña también los valores y los porcentajes.
- Sin `format`, los números llevan los separadores del idioma del catálogo.
- `RadarChart` elige cuántos niveles pinta para que sean números redondos; con `levels` los fijas tú.
