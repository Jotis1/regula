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

## Capabilities

### Modified Capabilities

- `component-library`: `PageHeader`, `SectionHeader`, `CardHeader`, `InlineCTA` y `ContentDivider`.

## Impact

- `@jotis-me/react`: changeset `minor`, por `headingLevel`. No se quita ni se renombra ninguna prop.
- Donde ya cabía todo, se ve igual que hoy.
- `apps/docs`: fichas, capturas aprobadas y tests de navegador.

## Fuera de este cambio

- `Container`, `SectionLabel`, `Disclosure`, `SectionFooter`, `LinkCard`, `RegulaMessages` y los demás tipos de `InlineCTA`: no se ha visto nada que cambiar.
- Cambiar el nombre de `as` en `SectionLabel` por `headingLevel`: rompería a quien ya la usa. Se mira en el repaso de nombres antes de la beta.
