# Islas ligeras en Astro, y los logos en el buscador

## Why

Los dos agentes de la prueba a ciegas del 2027-01-01 encontraron, cada uno por su lado, el mismo fallo: en una página `.astro`, un componente interactivo importado de `@jotis-me/react` lleva al navegador casi todo el paquete. Comprobado con la 1.0.0-beta.2 en un proyecto mínimo, comprimido y sin contar React: unos 400 kB con `Terminal` y lo mismo con `CopyValue`. Nuestros fragmentos de Astro enseñan justo esa forma.

Además, `search_icons` no encuentra los logos de GitHub y LinkedIn, aunque están en `@jotis-me/assets/logos`. Y no se explica que la banda de marca pasa a gris en oscuro a propósito, ni que cambiar el gris puede dejar textos por debajo del contraste.

## What Changes

- **Una entrada por componente**: `@jotis-me/react/components/Terminal`. Con ella, el mismo `Terminal` manda 24 kB. La entrada de siempre sigue igual.
- **Los fragmentos de Astro** de los componentes interactivos usan esa entrada, en la web y en el MCP. La guía de instalación dice cuándo usarla y por qué.
- **`search_icons`, `search` y `/icons.json`** traen también los logos.
- **La guía de marca** explica que `bg-brand-section` es gris en oscuro, cómo conservar el color con `light-mode` y qué texto mirar al cambiar el gris.

## Capabilities

### Modified Capabilities

- `package-distribution`: una entrada por componente.
- `mcp-server`: los logos en la herramienta de iconos.
- `docs-site`: los fragmentos de Astro y la guía de marca.

## Impact

- `@jotis-me/react`: entradas nuevas en `exports`. Nada rompe, es una menor.
- Contrato del MCP: una galería más, sin cambiar las que hay.
- `examples/astro`: sus islas usan la entrada nueva.
- Web: el generador de fragmentos, la guía de instalación y la de marca, en los dos idiomas.

## Out of scope

- **Next.js**: no se ha visto el problema allí. Se mide al aplicar, y si pasa se trae aparte.
- **Cambiar el color de la banda en oscuro**: es así a propósito.
- **Fichas más cortas en el MCP** y una ayuda para la primera pantalla.
