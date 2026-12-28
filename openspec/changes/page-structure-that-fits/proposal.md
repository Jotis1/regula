# Cabeceras y tarjetas que caben

## Why

En el repaso del grupo Estructura de página, pintado en Firefox a 320 y 390 px con textos largos, cinco componentes fallan. En `CardHeader` los botones se ponen encima del título, `SectionHeader` deja el título en una columna de 27 px, y la imagen de `InlineCTA` se come la tarjeta. Además, tres componentes traen un nivel de encabezado fijo, que en muchas páginas no es el que toca.

## What Changes

- `CardHeader`: si el título y los botones no caben en una fila, los botones bajan a la suya. El menú se queda junto al título.
- `SectionHeader`: si no caben en una fila, los botones bajan a la suya.
- `InlineCTA` con `image` y sin `type`: en estrecho, la imagen va arriba, como con `type="image"`.
- `ContentDivider`: un texto largo pasa a otra línea, centrado.
- `PageHeader`, `SectionHeader` y `CardHeader`: una palabra del título más larga que la caja se parte.
- `SectionHeader`, `CardHeader` e `InlineCTA`: prop `headingLevel`, como la de `PageHeader`. Por defecto, el nivel de hoy.
- **Cambio que rompe:** `SectionLabel` cambia `as="h2"` por `headingLevel={2}`, para que las cinco se llamen igual.

## Capabilities

### Modified Capabilities

- `component-library`: `PageHeader`, `SectionHeader`, `CardHeader`, `InlineCTA`, `ContentDivider` y `SectionLabel`.

## Impact

- `@jotis-me/react`: changeset `minor`, que avisa de que `as` desaparece de `SectionLabel`. La persona dueña del repo lo pidió al aprobar la propuesta, el 2026-12-28: antes de la beta se admiten cambios que rompen, y el MCP avisa de ellos.
- Donde ya cabía todo, se ve igual que hoy.
- `apps/docs`: fichas, capturas aprobadas y tests de navegador.

## Fuera de este cambio

- `Container`, `Disclosure`, `SectionFooter`, `LinkCard`, `RegulaMessages` y los demás tipos de `InlineCTA`: no se ha visto nada que cambiar.
