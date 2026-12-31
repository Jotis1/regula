## Why

La web de Regula solo está en español, y casi todo el público de una librería de React busca y lee en inglés. Se había dejado para después de la beta. Jotis pidió adelantarla el 2026-12-30: así la beta sale ya en los dos idiomas, y antes del 2027-03-31, cuando caducan las excepciones de `LOC-003` y `LOC-004`.

## What Changes

- Cada página de la web tiene su versión en inglés en `/en/...`. El español sigue en la raíz, con las mismas direcciones.
- Un enlace en la cabecera lleva a la misma página en el otro idioma.
- Quien entra por la portada con el navegador en otro idioma ve la portada en inglés. Si ha elegido un idioma a mano, manda ese. Las demás páginas se abren en el idioma de su dirección, con un aviso si existe en el de quien la lee.
- `LOC-005` permite elegir el idioma por el navegador solo en la portada.
- El buscador de cada idioma busca en sus textos.
- `@jotis-me/react` trae sus textos también en inglés, en un catálogo `en` que puede usar cualquier app. Hoy solo trae `es`.
- Los componentes de directo admiten `locale`, para escribir sus cifras en el formato del idioma de la página.
- El MCP y los JSON públicos dan los textos en español, como ahora, o en inglés si se piden.
- El historial va en los dos idiomas desde la 0.30.0. Las versiones anteriores se quedan en español.
- Un test falla si cambia un texto en español y no se revisa el inglés.
- `LNG-002` dice que el español es el original y que lo publicado puede ir además en inglés.

No hay japonés ni otro idioma. Añadir uno después sería escribir sus textos, sin rehacer la web.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `docs-site`: páginas, cambio de idioma, buscador, metadatos e historial en dos idiomas.
- `mcp-server`: idioma de los textos en las herramientas y en los JSON.
- `component-library`: catálogo de textos en inglés e idioma de las cifras del directo.
- `engineering-standards`: en qué idioma va la guía, qué puede ir además en inglés y cuándo se puede elegir el idioma por el navegador.

## Impact

- `apps/docs`: todas las páginas, unas 92.000 palabras de contenido y otras 17.000 escritas dentro del código.
- `packages/react`: un catálogo nuevo y una prop nueva en los componentes de directo. Sin usarlos, todo sale como hasta ahora.
- MCP: contrato 0.15.0, sin romper lo anterior.
- CI: el doble de páginas que construir. Los tests de navegador no se duplican.
- Fuera: el README de npm, los commits, las PR y OpenSpec, que siguen como están.
