# Un historial por versión mayor

## Why

El historial enseña todas las versiones en una página. Hoy, solo con la 0.x, son 404 kB de HTML (42 kB comprimidos), y crece con cada versión. Con dos o tres versiones mayores tardaría más en cargar y sería difícil encontrar algo.

## What Changes

- `/changelog/` enseña solo la versión mayor más reciente. Cada una de las anteriores tiene su página, como `/changelog/0.x/`.
- Junto al título, un desplegable para cambiar de versión mayor. Con una sola no sale.
- A la derecha, un índice con las versiones de la página, como el de las normas.
- Los enlaces a una versión siguen valiendo: `/changelog/#v0.21.0` lleva a su página.

## Capabilities

### Modified Capabilities

- `docs-site`: el historial se reparte por versión mayor.

## Impact

- Solo `apps/docs`. No hay changeset.
- `/changes.json` da en cada versión la dirección de su página. El formato no cambia.
- Conviene hacerlo antes de la beta: `1.0.0-beta.1` es la primera de la 1.x.

## Fuera de este cambio

- Buscar dentro del historial. El buscador de la web ya encuentra las páginas, y para un agente está `list_changes`.
