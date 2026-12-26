# El ejemplo interactivo no ofrece «Ninguno» en una prop obligatoria

## Why

El panel del ejemplo interactivo ofrece «Ninguno» en todos los controles de icono y de contenido, también en los de una prop obligatoria. Al elegirlo, el componente se queda sin un dato que necesita: nueve ejemplos dan un error y desaparecen de la página, y otros dos se quedan vacíos.

- Desaparecen: `ButtonGroup.items`, `Carousel.slides`, `CommandMenu.groups`, `ContextMenu.items`, `MarketingNav.items`, `RadioGroup.options`, `RegulaMessages.messages`, `Select.options` y `Tabs.items`.
- Se quedan vacíos: `ButtonUtility.icon` y `SocialButtonGroup.children`.

## What Changes

- «Ninguno» solo sale en las props opcionales. La tabla de props ya dice cuáles son obligatorias, así que no hace falta una lista a mano y vale para los componentes que vengan.
- En una prop opcional no cambia nada: quitar un icono o unas acciones sigue siendo útil.

## Capabilities

### Modified Capabilities

- `docs-site`: el control de una prop obligatoria no deja quitarla.

## Impact

- `apps/docs/src/lib/playground.ts` y `apps/docs/src/components/Playground.tsx`, con sus pruebas. Solo cambia la web: los paquetes no se tocan y no hay versión nueva.
