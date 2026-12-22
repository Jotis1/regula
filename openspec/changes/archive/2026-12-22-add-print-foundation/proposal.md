# Proposal

## Why

Regula no dice nada de los documentos que se imprimen o se envían en PDF. En una app real hubo que hacer la documentación y una licencia con `@react-pdf/renderer` sin referencia de tipografía, márgenes ni tamaños en puntos, y buscar «documento» o «manual» en el MCP no devolvía nada (issue #81).

## What Changes

- **Fundamento nuevo, «Documentos y PDF»** (`/foundations/print/`): página, tamaños en puntos, colores, tablas, estados y archivo, con una receta para `@react-pdf/renderer` y otra para imprimir desde el navegador.
- El MCP y `foundations.json` lo sirven como los demás.

**Fuera de este cambio:** componentes de Regula para PDF y plantillas de documentos concretos.

## Capabilities

### New Capabilities

(ninguna)

### Modified Capabilities

- `docs-site`: página del fundamento nuevo.
- `mcp-server`: `list_foundations` devuelve once fundamentos.

## Impact

- `apps/docs`: `print.mdx`, su sitio en la navegación, la descripción de `list_foundations` y los tests que cuentan fundamentos.
- Los paquetes no cambian, así que no lleva changeset.
