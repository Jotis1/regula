# Proposal

## Why

En la navegación lateral, los iconos de 24 px pesan más que los nombres de 16 px que acompañan. Lo pide la propia norma `ICN-002`, que además solo da tamaños por control y no dice por qué. Quien monta algo que no está en la lista tiene que adivinar.

## What Changes

- `ICN-002` pasa a dar el tamaño por el texto de al lado: 20 px con texto de 14 o 16 px, 16 px con texto de 12 px y en lo compacto (botones `xs` y menús), y 24 px solo con texto de 18 px o más, o cuando el icono va sin texto.
- `SidebarNav` y el panel móvil de `HeaderNav` pintan sus iconos a 20 px. Cada fila mide lo mismo de alto, y las subsecciones siguen alineadas con el nombre de su sección.
- `SidebarNav` de tipo `slim` se queda en 24 px: ahí el icono va solo.
- El resto de iconos de 24 px del paquete no cambia: ya cumplen la norma nueva.

No rompe nada: no cambia ninguna prop.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `engineering-standards`: el área de iconografía fija el tamaño del icono según su texto.
- `component-library`: tamaño de los iconos en la navegación.

## Impact

- `packages/react`: `SidebarNav.tsx`, `HeaderNav.tsx` y sus tests, con un changeset `patch`.
- `apps/docs`: `iconography.yaml`, las fichas `sidebar-nav.md` y `header-nav.md`, y el lateral de la web, que usa `SidebarNav`.
- Las capturas aprobadas donde salga una navegación con iconos.
- Las apps ven el icono más pequeño al actualizar.
