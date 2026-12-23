# Proposal

## Why

`PRO-001` pide proponer con OpenSpec antes de programar, pero no dice nada de explorar la idea, revisar la propuesta ni archivar. El 2026-12-23 un agente recibió la issue #115 y se puso a escribir el arreglo sin explorar ni proponer: ninguna norma le decía que una issue no es permiso para programar.

## What Changes

- `PRO-001` pasa a fijar los cinco pasos de un cambio de código: explorar, proponer, revisar, aplicar y archivar. Vale para personas y agentes.
- Las excepciones de `PRO-001` siguen igual, con un añadido: arreglar un fallo nunca es trivial, aunque sea una línea.
- Norma nueva `AGT-014`: el agente no escribe código hasta que una persona aprueba la propuesta ya revisada. Una issue, un fallo o una idea abren la exploración.
- `AGENTS.md` nombra los cinco pasos y enlaza a `PRO-001`.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `engineering-standards`: cambia «Área de proceso» (los cinco pasos) y se añaden dos requisitos: que un fallo no es trivial y el de `AGT-014`.

## Impact

- Guía: `apps/docs/src/content/standards/process.yaml` y `agents.yaml`. La web, `/standards.json` y el MCP salen de ahí.
- Tests: `apps/docs/test/mcp-tools.test.ts` cuenta las normas (de 13 a 14 en agentes y de 208 a 209 en total).
- `AGENTS.md` de este repo. Las demás apps de la suite reciben la norma por la guía y el MCP.
- Sin cambios en los paquetes de npm ni en la forma de las respuestas del MCP.
- Fuera de este cambio: la skill de Regula y los dos puntos de la issue #115, que irán cada uno con su propuesta.
