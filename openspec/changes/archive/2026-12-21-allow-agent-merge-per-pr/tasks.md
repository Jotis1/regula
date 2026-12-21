# Tasks

## 1. Norma

- [x] 1.1 Reescribir `AGT-007` en `agents.yaml` (D1 a D3): título, enunciado, porqué, ejemplos y lo que se revisa. Comprobar con un test en `test/standards.test.ts` que lee `AGT-007` de `/standards.json`: nombra el permiso para esa PR, el comentario en la PR y `--admin`, y sigue con nivel `must`

## 2. Cierre

- [x] 2.1 Pasan `bunx biome ci --error-on-warnings .`, `bun run check:dev` y `bunx turbo run build typecheck test`
- [x] 2.2 Abrir la PR con el CI en verde. Fusionarla solo si el usuario da permiso para esa PR (la propia norma) (PR #83, fusionada el 2026-12-21 con permiso del usuario)

## Workflow follow-up

- Marcar en la #81 el punto de `AGT-007`.
- Archivar con `/opsx:archive` en una PR aparte, solo de `openspec/`.
