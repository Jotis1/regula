# Iconos en la navegación lateral

## Why

La navegación lateral es una lista de textos iguales. En Normas son 28 enlaces seguidos sin nada que ayude a encontrar uno de un vistazo.

## What Changes

- Un icono en cada opción del primer nivel: las páginas de Empezar y de Iconos, los grupos de Componentes y las áreas de Normas. En el menú del móvil, en las cuatro secciones.
- Los componentes de dentro de cada grupo no llevan icono.
- Cada icono es distinto de los demás de su lista. Una prueba falla si falta uno o se repite.

`SidebarNav` ya admite iconos: solo hay que dárselos.

## Capabilities

### Modified Capabilities

- `docs-site`: el primer nivel de la navegación lateral lleva iconos.

## Impact

- `apps/docs/src/lib/catalog.ts` y `src/nav.ts`. Se pintan en el servidor, así que no añaden JavaScript; sí algo de HTML, que se mide con el límite de peso.
