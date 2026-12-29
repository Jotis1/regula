# El buscador del MCP entiende una frase

## Why

Un agente pregunta con frases, y el buscador del MCP pide que todas las palabras estén en el texto. Probado el 2026-12-27:

- «elegir una fecha» no devuelve nada, aunque existe `DatePicker`. Con «fecha» sí sale.
- «tabla con filtros» no devuelve ningún componente.
- «botón» pone primero `Breadcrumbs`, porque su descripción nombra un botón, y no `Button`.

Un agente que no encuentra nada cree que no existe, y se lo hace a mano. Es justo lo que Regula quiere evitar.

## What Changes

- Si ningún resultado tiene todas las palabras, salen los que tienen más. Las palabras de menos de cuatro letras no cuentan.
- Entre los que coinciden por el texto, va antes el que empieza por lo buscado.
- Vale para `search`, `search_tokens` y `search_icons`, que comparten el buscador.

## Capabilities

### Modified Capabilities

- `mcp-server`: el orden y las coincidencias de la búsqueda.

## Impact

- `apps/docs/src/features/mcp/rank.ts` y sus tests. La versión del contrato sube y su historial lo cuenta.
- Las búsquedas que ya daban resultados dan los mismos; solo puede cambiar el orden.

## Fuera de este cambio

- Sinónimos y conjugaciones, como «elegir» y «elige». Pide una lista que mantener o una dependencia.
- El buscador de la web, que tiene su propia lista.
