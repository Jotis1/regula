## Why

En el repaso de la web con sus propias normas de composición (2026-12-30, 21 páginas en ordenador y en móvil) salieron cinco cosas que no las cumplen:

- Las diez recetas explican una pantalla sin enseñarla (`CPS-005`).
- El índice de cada área de normas es una lista de códigos, como `CPS-001`, que no dice de qué va cada una (`CPS-003`).
- Los nombres largos de los iconos se cortan, y varios seguidos se leen igual (`CPS-008`).
- En un móvil, el historial mide unas 80 pantallas y la lista de componentes, 32 (`CPS-001`).
- La categoría sale dos veces en cada ficha, y el total de iconos, cuatro en la misma pantalla (`CPS-007`).

## What Changes

- Cada receta abre con su pantalla, hecha con componentes de Regula, en claro y en oscuro, en ordenador y en móvil.
- El índice de un área de normas dice el título de cada una.
- Los iconos de línea van sin nombre debajo: se eligen por su dibujo. El nombre sale al pasar el ratón y en el panel.
- El historial enseña las últimas versiones y las demás se abren. En un móvil, la lista de componentes enseña los grupos y cada uno se abre.
- Fuera la etiqueta de categoría de las fichas, que ya está en las migas, y los totales repetidos de los iconos.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `docs-site`: recetas, índice de las normas, galería de iconos, historial, lista de componentes y fichas.

## Impact

- Solo `apps/docs`. El paquete no cambia y no hace falta publicar en npm.
- El MCP sigue dando las recetas en texto, sin la pantalla.
- Fuera: recetas nuevas y la web en inglés, que va después de la beta.
