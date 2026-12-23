# Tasks

## 1. Normas

- [x] 1.1 Ampliar `PRO-001` en `apps/docs/src/content/standards/process.yaml`: título, los cinco pasos, las excepciones con el añadido del fallo, el porqué, un ejemplo que cumple con los cinco pasos y la revisión. Verificación: el ejemplo que no cumple sigue siendo la prop sin propuesta, y pasa `bun run --cwd apps/docs test`
- [x] 1.2 Añadir `AGT-014` a `apps/docs/src/content/standards/agents.yaml`, citando `PRO-001` sin repetir sus pasos, con un ejemplo que cumple y otro que no. Actualizar en `apps/docs/test/mcp-tools.test.ts` las cuentas (14 y 209) y la última norma del área, y añadir un caso que lea `AGT-014`. Verificación: `bun run --cwd apps/docs test`

## 2. Instrucciones del repo

- [x] 2.1 Cambiar en `AGENTS.md` la línea de OpenSpec: nombra los cinco pasos con sus skills, dice que el código espera a la aprobación y enlaza a `PRO-001`. Verificación: `bun run check:dev`

## 3. Comprobación conjunta

- [x] 3.1 Construir la web y mirar `/standards/process/` y `/standards/agents/` en claro, oscuro y móvil. Verificación: las dos normas se leen enteras y sin desbordar, y pasan los tests de navegador de las normas (`standards.spec.ts`)
- [x] 3.2 Pasar `bun run lint`, `bun run typecheck`, `bun run test`, `bun run check:dev` y `openspec validate add-five-step-workflow --strict`. Verificación: todo en verde

## Workflow follow-up

- Archivar el cambio cuando esté aplicado y aprobado.
- Seguir con las propuestas de la issue #115 y de la skill de Regula.
