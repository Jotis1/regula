# Los tipos de las props, explicados

## Why

La tabla de props de `Terminal` dice que `lines` es `(TerminalItem | TerminalPart)[]`, y en ninguna parte se dice qué es un `TerminalItem`. Pasa en unos 54 componentes, con unos 86 tipos: `TableColumn`, `SidebarNavItem`, `CalendarEvent`. El servidor MCP tampoco los da, así que un agente solo puede adivinar los campos. Y los ejemplos meten listas largas dentro del componente, cuando en una app irían en una constante con su tipo.

## What Changes

- Cada ficha lleva bajo las props un apartado «Tipos», con los campos de cada tipo del paquete que usan sus props: nombre, tipo, si es obligatorio, valor por defecto y qué es.
- En la tabla de props, el nombre de un tipo enlaza a su explicación.
- `get_component` y `/components.json` traen esos tipos en `types`.
- En los fragmentos de código, una lista o un objeto largo va en una constante con su tipo, fuera del componente. El código del ejemplo interactivo hace lo mismo.

## Capabilities

### Modified Capabilities

- `docs-site`: tabla de props y fragmentos.
- `mcp-server`: `get_component` y `/components.json`.

## Impact

- `apps/docs`: lector de props, página de componente, fragmentos, ejemplo interactivo y contrato del MCP (0.9.0, solo añade).
- `@jotis-me/react`: se exporta el tipo que una prop use y hoy no se pueda importar. Ningún componente cambia.

## Fuera de este cambio

- Los textos de `labels`: la tabla ya enseña sus claves.
- Los tipos de React y de otros paquetes.
- Pasar las descripciones al español: es una decisión aparte, para todas las props a la vez.
