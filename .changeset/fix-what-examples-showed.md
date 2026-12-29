---
"@jotis-me/react": minor
---

Varios componentes hacen ya lo que dicen sus props, y `MetricCard` sabe cuándo bajar es bueno.

- `MetricCard`: prop nueva `goodWhen`. Con `goodWhen="down"`, un gasto que baja sale en verde y uno que sube, en rojo.
- `MetricCard` y `CardHeader`: con `onMenu` sale el botón de tres puntos, sin pasar además `menu`. Con `menu={false}` se esconde.
- `AvatarGroup`: un avatar ya no tapa las iniciales del anterior. Se solapan menos cuanto más pequeños son; si todos llevan foto, igual que antes.
- `LineChart` y `BarChart`: la burbuja de `marker` no tapa la leyenda de arriba.
- `Textarea`: `rows` manda siempre, también con 1, 2 o 3 filas. Con las 4 de siempre mide 8 px menos (6 en `sm`), que era espacio de sobra.
- `PageHeader`: con unas `Tabs` de tipo `underline` dentro se ve una sola línea.
- `SidebarNav`: la tarjeta de la cuenta ocupa todo el ancho, como el buscador.
- `BackgroundPattern`: `sm`, `md` y `lg` se distinguen en todos los dibujos. Cambian `lg` en las rejillas y en `tech-grid`, y `sm` y `lg` en `grid-dot`.
