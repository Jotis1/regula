# Los componentes de Stream, en un solo grupo

## Why

Las piezas del directo están repartidas en cuatro grupos: «Stream: Alertas» (1 componente), «Stream: Escenas» (2), «Stream: Overlay» (11) y «Stream: Canal» (2). Son 16 componentes, uno menos que «Formularios», que va en un solo grupo. Hay que saber de antemano en cuál de los cuatro está cada pieza, y uno de los grupos tiene una sola.

## What Changes

- Un solo grupo, «Stream», al final de la lista. Dentro van primero las alertas, luego las escenas, lo que va encima del juego y la página del canal.
- El índice de componentes pasa de 16 grupos a 13, y el desplegable, la navegación y la búsqueda dejan de llevar «Stream:» delante.
- Siguen pintándose siempre en oscuro.

## Capabilities

### Modified Capabilities

- `docs-site`: las piezas del directo forman un grupo, como cualquier otro tipo.

## Impact

- `apps/docs/src/lib/catalog.ts` y lo que lo lee: navegación, índice, búsqueda, `components.json` y sus pruebas. Los paquetes no cambian.
- Los cuatro enlaces antiguos (`/components/#stream-alertas` y los demás) llevan al grupo nuevo.
- En `components.json` y en el MCP desaparecen cuatro identificadores de grupo y entra `stream`. Se anota en el historial del contrato.
