# Gráficas que aguantan datos reales

## Why

En el repaso del grupo Gráficas han salido fallos con datos reales. Un mes sin datos se pinta como un cero, y unas barras agrupadas de ingresos y gastos suman los dos. En un móvil de 320 px, una leyenda a la derecha deja la gráfica en 50 px y de cinco categorías solo se leen dos. Además, faltan las barras horizontales, que son la forma de comparar categorías con nombres largos.

## What Changes

- `BarChart`: `orientation="horizontal"`, con los nombres a la izquierda y las barras hacia la derecha.
- `LineChart`, `BarChart` y `RadarChart`: un dato que falta es un hueco, y se lee «Sin datos». `data` admite `null`.
- `BarChart` agrupado: al seleccionar se lee cada serie por separado, sin sumarlas.
- `PieChart`: seis colores como mucho, los cinco de la paleta y un gris. Con más porciones, las menores se juntan en «Otros», que al pulsarla se abre y enseña las suyas.
- Todas: el cambio al seleccionar, soltar o abrir «Otros» se anima.
- `ActivityGauge`, `LineChart`, `BarChart` y `RadarChart`: un aviso al desarrollar si llegan más anillos o series de los que caben.
- `LineChart`, `BarChart` y `RadarChart`: la leyenda de la derecha pasa abajo si no hay sitio.
- `BarChart` vertical: los nombres ocupan dos líneas y se cortan con puntos suspensivos antes que desaparecer.
- `LineChart` y `BarChart`: la última etiqueta no se sale por la derecha.
- `RadarChart`: los nombres largos caben, y el dibujo no deja hueco de más en un móvil.
- `PieChart` y `ActivityGauge`: encogen si su hueco es más estrecho, y el texto del centro no pisa el anillo.
- `PieChart` y `ActivityGauge`: las filas de la lista bajan a 28 px, también en el móvil, y un nombre largo pasa de línea.
- Todas menos `ActivityGauge`: sin datos se lee «Sin datos», o lo que se pase en `empty`. En `PieChart` queda además un anillo gris.

## Capabilities

### Modified Capabilities

- `component-library`: `LineChart`, `BarChart`, `PieChart`, `RadarChart` y `ActivityGauge`.

## Impact

- `@jotis-me/react`: changeset `minor`, por `orientation`, `empty` y `null` en `data`. No se quita ninguna prop.
- Cambia lo que se ve sin tocar la app: los huecos, el resumen de las barras agrupadas, «Otros» y la leyenda en estrecho.
- `apps/docs`: fichas, ejemplos, capturas y tests de navegador.

## Fuera de este cambio

- Escribir el valor en la punta de cada barra.
- Que las barras pasen solas de verticales a horizontales según el ancho.
- `ChartLegend` y `ChartMarker` sueltos: no se ha visto nada que cambiar.
