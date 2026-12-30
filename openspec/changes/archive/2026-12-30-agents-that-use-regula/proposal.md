# Que los agentes usen Regula

## Why

Los agentes tienen el MCP conectado y aun así se hacen sus propias piezas. Se ha comprobado por qué el 2026-12-30:

- No hay una tarjeta genérica. Hay 11 componentes con «Card» en el nombre, `CardHeader` entre ellos, y ninguno es la caja. La receta del tablero la hace a mano con clases.
- De 38 búsquedas normales en el `search` publicado, 10 no devuelven ningún componente: `cards`, `drawers`, `switches`, `notifications`, `kpi`, `search bar`, `delete confirmation`, `surface`, `layout` y `stack`.
- Claude Code no enseña las herramientas del servidor al empezar, solo sus nombres y las instrucciones. Hay que ir a buscarlas.
- `AGT-013` pide decir qué se buscó en la PR, cuando el código ya está escrito.

## What Changes

- **`Card`:** la caja genérica, con una cabecera opcional y dos tamaños.
- **`search`:** entiende los plurales, los alias pesan más que la descripción y se añaden los que faltan. Las 38 búsquedas quedan como test.
- **`alwaysLoad`:** el `.mcp.json` de este repo, el de la guía y el de `AGT-003` lo llevan.
- **Un hook de Claude Code:** impide crear un archivo de interfaz si en la sesión no se ha consultado Regula. Se usa aquí y se da para copiar en `/start/mcp/`.
- **OpenSpec:** la propuesta de un cambio de interfaz dice qué se ha consultado y qué piezas se usan. Va en `AGT-013`, en el `openspec/config.yaml` de este repo y en la guía.

## Capabilities

### Modified Capabilities

- `component-library`, `mcp-server`, `docs-site` y `engineering-standards`.

## Impact

- `@jotis-me/react` gana un componente y no rompe nada: versión menor.
- Las herramientas de Regula ocupan contexto desde el principio en cada sesión de Claude Code. Se mide antes de recomendarlo.
- Se programa cuando esté publicada la 0.28.0, porque las dos propuestas tocan el buscador, las fichas y las recetas.

## Out of scope

- Comprobar en el CI que se ha consultado Regula. Jotis lo descartó el 2026-12-30: el CI solo ve síntomas y daría falsas alarmas.
- Las normas nuevas (densidad, no perder el sitio, lo deshabilitado, no perder lo escrito, borrar, el foco y arrastrar) y el recorte de las recetas. Van en otra propuesta, después de que Jotis repase el texto.
- Pasar a `Card` los componentes que ya pintan su propia caja. No cambia nada para quien los usa.
