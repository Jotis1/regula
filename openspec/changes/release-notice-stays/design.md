# Diseño

## D1. Por qué `BadgeGroup` y no otra pieza

Consultado en Regula: las fichas de `BadgeGroup`, `Banner` y `Notification`, y `CMP-003`.

| Pieza | Por qué sí o por qué no |
| --- | --- |
| `BadgeGroup` | Su ficha dice que va encima de un título para anunciar algo nuevo, con un enlace a verlo. No interrumpe |
| `Banner` | Ocupa el ancho de la página y tiene que poder cerrarse. Con una versión cada pocos días, cansaría |
| `Notification` | Sale encima de lo que se está leyendo. Es para algo que acaba de pasar, no para una novedad de hace un mes |

No se construye ninguna pieza propia.

## D2. Sin fecha no hay aviso

Se decide al compilar y no en el navegador. Si la última versión con novedades no tiene fecha, no se pinta: la fecha se pone al publicarla, y sin ella el aviso anunciaría algo que aún no existe.

## Riesgos

- **Si Regula se queda quieta mucho tiempo, el aviso lo enseña.** Es verdad y no hace falta esconderlo.
