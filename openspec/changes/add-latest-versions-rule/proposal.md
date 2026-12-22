# Proposal

## Why

La guía pide revisar las dependencias cada semana (`STK-007`), auditarlas (`SEC-001`) y tener activadas las actualizaciones de seguridad (`SEC-003`), pero no dice lo principal: que se va a la última versión siempre que funcione, ni qué hacer cuando no funciona. La PR semanal #99 lo ha enseñado: tres actualizaciones de catorce rompían algo, y ninguna norma decía si esperar, arreglarlo o dejar fuera solo esas. Tampoco dice que un fallo grave, como React2Shell (`CVE-2025-55182`, ejecución de código en el servidor con React Server Components), se actualiza sí o sí.

## What Changes

- **Norma nueva `VER-014` (DEBE, todos los proyectos):** las dependencias van a la última versión estable con la que el proyecto funciona, mayores incluidas. Quedarse atrás es una excepción con su motivo y con lo que tiene que pasar para retirarla. Si una actualización de la PR semanal rompe algo, se deja fuera solo esa y entra el resto.
- **Norma nueva `SEC-021` (DEBE, todos los proyectos):** un aviso alto o crítico con versión corregida se actualiza en cuanto se conoce, antes que el trabajo en curso y sin esperar a la PR semanal. Que rompa algo no es motivo para esperar: se adapta el código. Si no hay versión corregida, vale la excepción con caducidad de `SEC-002`.
- **`VER-010`:** `next` sale de la excepción de TypeScript 6, porque Next 16.5 funciona con TypeScript 7. Entra `react-docgen-typescript`, que no funciona.
- **El ejemplo de Next** pasa a TypeScript 7, con el mismo rango que la raíz.

## Capabilities

### New Capabilities

(ninguna)

### Modified Capabilities

- `engineering-standards`: dos requisitos nuevos («Área de versiones: última versión» y «Área de seguridad: avisos graves») y la excepción de TypeScript en la coherencia de rangos.
- `standards-compliance`: la comprobación de rangos deja de excluir a los workspaces con `next`.

## Impact

- **Normas:** `apps/docs/src/content/standards/versioning.yaml` y `security.yaml`. La guía pasa de 140 a 142 normas; ningún ID cambia.
- **Comprobación:** `scripts/check-dev.ts` (`TS6_TOOLS`) y su test.
- **Ejemplo:** `examples/next/package.json` y `bun.lock`.
- **Tests de la web:** los que cuentan normas (`mcp-tools.test.ts`).
- **Paquetes publicados y contrato del MCP:** sin cambios. Sin changeset.
- **Depende de** la PR #102, que sube la raíz a TypeScript 7.1.2.
- **Fuera de alcance:** pasar a TypeScript 7 la web, el ejemplo de Astro y el artefacto, y comprobar de forma automática que todo está en la última versión.
