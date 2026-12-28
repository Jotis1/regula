---
"@jotis-me/react": minor
---

Las gráficas aguantan datos reales, caben en un móvil y tienen barras horizontales.

- `BarChart`: `orientation="horizontal"`, para categorías con nombres largos.
- `BarChart`, `LineChart` y `RadarChart`: `data` admite `null`. Un dato que falta es un hueco y se lee «Sin datos»; antes se pintaba como un cero.
- `BarChart`: con `stacked={false}`, el resumen de lo seleccionado da cada serie por separado en lugar de sumarlas.
- `BarChart`: en vertical, los nombres largos ocupan dos líneas en lugar de desaparecer.
- `PieChart`: con más de seis porciones, las menores se juntan en «Otros», que se abre al pulsarlo. `onSelect` sigue dando la posición en `data`.
- `PieChart` y `ActivityGauge`: encogen si no caben, la cifra del centro no pisa el anillo, y las filas de la lista son más bajas.
- `BarChart`, `LineChart` y `RadarChart`: la leyenda de la derecha pasa debajo si no hay sitio.
- `RadarChart`: los nombres largos de los ejes van en varias líneas y ya no ensanchan la página.
- `BarChart`, `LineChart`, `PieChart` y `RadarChart`: sin datos se lee «Sin datos», o lo que pases en `empty`.
- Seleccionar y soltar se anima en todas, y el fondo y la burbuja se deslizan de un dato a otro.
- Al desarrollar, un aviso si `ActivityGauge` recibe más de tres anillos, o las demás más de cinco series.
