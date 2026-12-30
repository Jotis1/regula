## Why

Las descripciones de las props están mezcladas: de unas 1.930, más de la mitad en español y el resto en inglés, a veces en el mismo componente. Quien lee la web, quien mira el editor y una IA reciben las dos cosas. Jotis decidió el 2026-12-29 que se ofrecen en español e inglés, y en ningún idioma más, y el 2026-12-30 pidió hacerlo con subagentes, en la misma PR que los arreglos de `RadioGroup` y `SidebarNav`.

## What Changes

- El JSDoc de las props y de los campos de los tipos pasa entero a inglés. Es lo que enseñan el editor, `components.json` y el MCP.
- La web, que está en español, enseña esas mismas descripciones en español.
- Un test falla si una descripción no tiene su versión en español, o si cambia el inglés y no se revisa la otra.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `component-library`: el JSDoc de las props, en inglés.
- `docs-site`: la tabla de props, en español.

## Impact

- `packages/react/src`: solo comentarios. No cambia ni el código ni el aspecto.
- `apps/docs`: las tablas de props y de tipos, y los textos en español.
- Fuera: los demás comentarios del código, las fichas y la web en inglés.
