# Proposal

## Why

Un agente que trabaja en una app con una versión antigua de Regula no puede saber por el MCP qué ha cambiado desde entonces. El historial está solo en `/changelog/`, y mientras Regula esté en 0.x una versión menor puede romper algo.

## What Changes

- **`list_changes`:** una herramienta nueva del MCP. Recibe la versión que usa la app (`from`) y devuelve lo que ha cambiado en cada versión posterior. Dice en cuáles algo rompe. Se puede filtrar por componente.
- **`/changes.json`:** el historial completo en JSON, de donde lee la herramienta.
- **Instrucciones del servidor:** antes de actualizar Regula en una app, el agente mira la versión instalada y llama a `list_changes`.
- **Historial marcado:** se repasan las versiones publicadas y se marca con «Cambio que rompe» lo que rompió algo. Hoy solo lo llevan dos entradas, y hay más.
- **Contrato del MCP:** sube a la `0.7.0`.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `mcp-server`: herramienta y JSON de cambios, e instrucciones para actualizar.

## Impact

- **`apps/docs`:** `features/mcp/`, `lib/changelog.ts`, la ruta `/changes.json`, `/start/mcp/` y sus tests.
- **`packages/*/CHANGELOG.md`:** solo la marca en entradas antiguas. Se verá en `/changelog/`. En npm, a partir de la siguiente versión.
- **Dependencias y paquetes publicados:** nada nuevo. No necesita versión de los paquetes: sale al desplegar la web.
