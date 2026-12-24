---
"@jotis-me/react": patch
---

Arreglos en las gráficas y en `AnimatedNumber`:

- `BarChart` y `LineChart`: al pasar a menos datos, una selección que ya no existe deja de atenuar las demás barras y de salir en `onSelect`.
- `BarChart`, `LineChart` y `RadarChart`: una serie oculta en la leyenda sigue oculta por su nombre cuando cambian las series. Antes se ocultaba la que ocupara su sitio.
- `ActivityGauge`: con `format`, un dato que no es un número se escribe como cero y no como «NaN».
- `RadarChart`: `max={0}` ya no repite la misma marca.
- `AnimatedNumber`: el primer dato que llega tras un `NaN` sale al momento.
