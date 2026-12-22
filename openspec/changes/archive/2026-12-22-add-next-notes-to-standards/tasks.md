# Tasks

## 1. Normas de SEO

- [x] 1.1 `SEO-002`, `SEO-003` y `SEO-007` en `seo.yaml`: una frase de Next en cada enunciado y sus ejemplos (D1). Comprobar con un test en `test/standards.test.ts` que lee las tres de `/standards.json`: cada una nombra lo de Next y lleva un ejemplo en `ts`

## 2. AGENTS.md de Next

- [x] 2.1 `AGT-001` y `AGT-002` en `agents.yaml`: el bloque de Next se versiona, y fuera de la raíz solo con un `CLAUDE.md` al lado (D2)
- [x] 2.2 `nestedAgentProblems` en `scripts/check-dev.ts`, conectada a la lectura del repo (D3). Comprobar con `scripts/check-dev.test.ts`: los tres escenarios de la spec, un bloque con nombre de Next cualquiera (`nextjs-agent-feedback`) y marcas que no casan

## 3. Cierre

- [x] 3.1 Pasan `bunx biome ci --error-on-warnings .`, `bun run check:dev` y `bunx turbo run build typecheck test`
- [x] 3.2 Abrir la PR con el CI en verde. Fusionarla solo con permiso del usuario para esa PR (`AGT-007`) (PR #87, fusionada el 2026-12-21 con permiso del usuario)

## Workflow follow-up

- Marcar en la #81 los puntos de `SEO-002`, `SEO-003`, `SEO-007` y `AGT-001` y `AGT-002`.
- Archivar con `/opsx:archive` en una PR aparte, solo de `openspec/`.
