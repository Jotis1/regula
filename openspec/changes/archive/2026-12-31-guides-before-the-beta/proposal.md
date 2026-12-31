## Why

A Regula le faltan dos guías antes de la 1.0.0-beta:

- **Actualizar de versión.** La web dice cómo se instala, pero no cómo se pasa de una versión a otra. El historial cuenta qué cambia en cada una, y nadie explica en qué orden mirarlo, qué comando usar ni cómo se prueba una beta sin que le llegue a todo el mundo. Hay además una trampa: con `^0.30.0`, `bun update` no pasa a la 0.31.0, porque antes de la 1.0 cada menor cuenta como un cambio grande.
- **Tu marca.** Cómo poner tu color ya está escrito, pero al final de la referencia de color, dentro de las normas, y habla solo de «un cliente». Quien instala Regula no lo busca ahí. Del nombre, el logo, el favicon y la letra no hay nada junto.

## What Changes

- Página nueva en Empezar: **Actualizar de versión** (`/start/update/`).
- Página nueva en Empezar: **Tu marca** (`/start/brand/`). El apartado «Con el color de un cliente» de la referencia de color se muda aquí entero, y en su sitio queda un enlace.
- Las dos, en español y en inglés, y también en el MCP, con `get_guide` y los nombres `update` y `brand`.
- Las instrucciones del MCP nombran la guía `update` donde ya piden mirar los cambios antes de actualizar.
- La guía de instalación enlaza las dos.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `docs-site`: las dos guías.
- `mcp-server`: las instrucciones para actualizar.

## Impact

- Solo `apps/docs` y un enlace del README de `@jotis-me/tokens`. Ningún componente cambia.
- El enlace a la referencia de color sigue funcionando, con un aviso de dónde está ahora lo de la marca.
- **Fuera:** una herramienta que cambie el código por ti al actualizar, una guía por cada versión (para eso está el historial) y normas nuevas.
