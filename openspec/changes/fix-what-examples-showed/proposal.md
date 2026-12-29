# Lo que enseñaron los ejemplos

## Why

Al repasar los 145 ejemplos interactivos salieron fallos que no eran del ejemplo, sino del componente. Un gasto que baja sale en rojo, como si fuera malo. En `AvatarGroup`, con el tamaño que viene por defecto, cada avatar tapa la segunda inicial del anterior. Y varias props no hacen lo que dicen.

## What Changes

- `MetricCard`: prop nueva `goodWhen`, `"up"` o `"down"`. Con `"down"`, bajar sale en verde y subir en rojo. La flecha y el texto para el lector de pantalla no cambian.
- `AvatarGroup`: las iniciales se leen enteras en todos los tamaños.
- `LineChart` y `BarChart`: la burbuja de `marker` no tapa la leyenda de arriba.
- `Textarea`: `rows` manda siempre, también con 1, 2 o 3 filas.
- `PageHeader`: con unas pestañas `underline` debajo se ve una sola línea, no dos.
- `SidebarNav`: la tarjeta de la cuenta ocupa el mismo ancho que el buscador.
- `CardHeader` y `MetricCard`: con `onMenu` sale el botón de tres puntos, sin tener que pasar además `menu`.
- `BackgroundPattern`: `sm`, `md` y `lg` se distinguen en todos los dibujos. Ahora `md` y `lg` son iguales en las rejillas y en `tech-grid`, y `grid-dot` no hace caso a `size`.
- Web: el código de ejemplo de `ToastProvider` funciona al copiarlo, con su `useToast()`, y el de `CodeSnippet` sale en varias líneas.

## Capabilities

### Modified Capabilities

- `component-library`: los nueve componentes de la lista.
- `docs-site`: el código para copiar de esos dos ejemplos.

## Impact

- `@jotis-me/react`: changeset `minor`, por `goodWhen`. No se quita ninguna prop.
- Cambia lo que se ve sin tocar la app: el solape de `AvatarGroup`, la línea de `PageHeader`, la tarjeta de `SidebarNav`, los fondos con `size="lg"`, los puntos de `grid-dot` con `sm` y `lg`, y el alto de `Textarea`: 8 px menos con 4 filas, y lo que toque con menos.
- `apps/docs`: fichas, ejemplos, capturas y tests de navegador.

## Fuera de este cambio

- Que `MetricCard` adivine si bajar es bueno por el nombre de la métrica: lo dice la app.
- Mover sola la leyenda a la derecha cuando hay un marcador.
- Un color propio en `BackgroundPattern`.
