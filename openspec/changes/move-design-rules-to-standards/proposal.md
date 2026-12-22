# Proposal

## Why

Regula es un solo conjunto de normas para los proyectos de la suite, pero las de diseño viven aparte, en Fundamentos, como párrafos sin ID ni nivel. En el MCP tienen herramientas propias que solo listan títulos: para conocerlas todas, un agente hace once llamadas. No se pueden citar en una revisión ni se sabe cuáles obligan.

## What Changes

- **Las normas de diseño pasan a Normas**, con el formato de las demás (ID, nivel, porqué, ejemplos y verificación). Son 56 normas en once áreas nuevas: Contenido, Color, Tipografía, Espaciado, Sombras y estados, Iconografía, Fondos, Marca, Stream, Documentos y PDF, y Componentes. La lista está en `design.md`.
- **Ejemplos dibujados:** el ejemplo de una norma puede ser código o un dibujo hecho con componentes reales. El JSON y el MCP llevan solo su frase.
- **Referencia de un área:** lo que no es una norma (explorador de tokens, tabla de iconos de app, código para generar un PDF) va al final de su área.
- **`list_standards` admite `detail`:** con un área, devuelve también el enunciado de cada norma y la referencia. Una llamada en vez de una por norma.
- **BREAKING (MCP y JSON):** desaparecen `list_foundations`, `get_foundation`, `/foundations.json` y el grupo `foundations` de `search`. Se quitan sin aviso previo, porque Regula está en 0.x.
- **El contrato del MCP y de los JSON pasa a `0.4.0`.** Numerarlo desde `1.0.0` fue un error: prometía una estabilidad que no hay ni en los paquetes, que van por la 0.14. Las versiones `1.0.0` a `1.2.0` pasan a ser `0.1.0` a `0.3.0` en el historial.
- **BREAKING (web):** desaparecen la sección Fundamentos y `/foundations/*`, sin redirecciones.
- **Las normas cuentan con los proyectos en 0.x.** Antes de su primera beta, un proyecto quita y mueve cosas sin depreciarlas ni redirigir. Lo dicen `VER-005`, `VER-012`, `VER-013` y `SEO-006`, que desde la beta se aplican como hasta ahora.

## Capabilities

### New Capabilities

(ninguna)

### Modified Capabilities

- `engineering-standards`: áreas de diseño, ejemplos dibujados, referencia de área y proyectos en 0.x.
- `mcp-server`: `detail` en `list_standards`, sin herramientas de fundamentos y contrato en `0.4.0`.
- `docs-site`: sin sección Fundamentos; los dibujos y la referencia, en las páginas de Normas.

## Impact

- **Web:** `src/content/foundations/` y `src/content/standards/`, el catálogo, la navegación, la portada, la búsqueda, el pie, `weight-budget.json`, `lighthouserc.json` y los tests que abren `/foundations/`.
- **MCP:** `src/features/mcp/` y `/start/mcp/`.
- **Artefacto:** `scripts/artifact` lee los fundamentos para su guía.
- **Paquetes publicados:** solo cambia un enlace en el README de `@jotis-me/tokens`.
- **Fuera de alcance:** las normas nuevas sacadas del archivo de Figma, que van en el cambio siguiente; las de páginas de marketing; y el JSDoc en inglés.
