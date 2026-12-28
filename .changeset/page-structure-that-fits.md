---
"@jotis-me/react": minor
---

**Cambio que rompe:** en `SectionLabel`, `as="h2"` pasa a ser `headingLevel={2}`, como en las demás cabeceras. Las cabeceras y las tarjetas de una página caben en un móvil.

- `SectionHeader`, `CardHeader` e `InlineCTA`: `headingLevel`, de 1 a 6, para poner el nivel de encabezado que toca en tu página sin cambiar el aspecto.
- `SectionHeader` y `CardHeader`: si el título y los botones no caben en una fila, los botones bajan a la suya. El menú se queda junto al título.
- `InlineCTA`: con `image` y sin `type`, la imagen va arriba cuando la tarjeta es estrecha.
- `ContentDivider`: un texto largo pasa de línea, centrado, en lugar de salirse.
- `PageHeader`, `SectionHeader`, `CardHeader` e `InlineCTA`: una palabra del título o de la descripción más larga que la caja se parte.
