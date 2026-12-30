# Recetas más ligeras y siete reglas que pasan a las normas

## Why

Las diez recetas mezclan tres cosas: lo propio de cada pantalla, reglas que valen para cualquiera y un orden numerado que una IA copia tal cual. Lo segundo no llega a quien hace otra pantalla, y lo tercero hace que las apps salgan iguales.

## What Changes

- **Cuatro normas nuevas de «Composición»:** cuánto aire lleva una pantalla, volver y encontrarlo todo como estaba, no perder lo escrito y poder deshacer lo que se borra.
- **Tres normas que crecen:** `STA-002` (lo deshabilitado dice por qué), `TYP-003` (el nivel de un encabezado no es su tamaño) y `ACC-002` (arrastrar no es la única forma, y el foco no se pierde).
- **Las recetas pierden «Un orden de partida».** Lo imprescindible de esa lista se queda en su apartado.
- **Las recetas pierden lo que ya dice una norma** y la enlazan. Conservan el código, los avisos técnicos, «Qué suele sobrar» y «Con qué se hace».

## Capabilities

### Modified Capabilities

- `engineering-standards`, `docs-site` y `mcp-server`.

## Impact

- Solo la web y el MCP. Los paquetes no cambian.
- `get_guide` da quince normas de composición con cada receta, en vez de once. Lo que se añade en normas se compensa con lo que se quita en recetas: ninguna respuesta crece más de un 10 %.
- Se programa después de `agents-that-use-regula`: las dos tocan la receta del tablero.

## Out of scope

- «Para destacar algo, baja lo de alrededor». Jotis la descartó: empuja a usar tokens para lo que no son.
- Recetas nuevas y cambios en los componentes.
- Comprobar estas normas en el CI: se miran en la pantalla.
