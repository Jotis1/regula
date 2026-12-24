# Proposal

## Why

La auditoría general del 2026-12-24 encontró siete detalles en lo último que ha entrado. Dos confunden a quien mira una gráfica y ya están publicados en la 0.17.0: al pasar a un periodo más corto, todas las barras pueden quedar apagadas, y al cambiar las series se puede ocultar una que nadie ocultó.

## What Changes

- `BarChart` y `LineChart`: una selección que apunta a una posición que ya no existe deja de contar.
- `BarChart`, `LineChart` y `RadarChart`: lo que se oculta en la leyenda se recuerda por el nombre de la serie, no por su posición.
- `ActivityGauge`: con `format`, un dato que no es un número se escribe como cero.
- `RadarChart`: con `max={0}` usa la misma escala que sin `max`.
- `AnimatedNumber`: desde algo que no es un número, la cifra sale al momento.
- Por dentro: una sola función para las teclas de las gráficas redondas y otra para contar decimales, y un comentario corregido en `ToastProvider`.

Fuera de este cambio: juntar la curva de animación, que está escrita en ocho archivos. Tailwind necesita las clases enteras.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `component-library`: selección, leyenda y escala de las gráficas, y `AnimatedNumber`.

## Impact

- Código: nueve archivos de `packages/react/src`, con sus tests.
- API: no cambia.
- Versión: un parche, que sale junto con las animaciones en la 0.18.0.
