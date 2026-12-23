# Tasks

## 1. Detección y caché

- [x] 1.1 `ci-changes.ts` con `--no-renames`. Verificación: un test mueve un archivo de código a `openspec/changes/archive/` y falla sin el arreglo
- [ ] 1.2 `ci.yml`: sin base de comparación en `main`, con `INT-002`, y `check-ci.ts` falla si alguien la vuelve a poner. Verificación: tests, y el push de esta PR a `main` corre todos los jobs
- [x] 1.3 `TURBO_TOKEN` solo en `main`, en los cuatro jobs, con `INT-006`, su ejemplo y `check-ci.ts`. Verificación: tests; en la PR, Turbo dice que no usa caché remota y el CI pasa
- [x] 1.4 `turbo.json`: los archivos de la raíz que leen los tests de la web. Verificación: tocar `biome.json` cambia la huella de la tarea

## 2. Dependencias

- [x] 2.1 `SEC-013` y `check-dev.ts`: `optionalDependencies`, `overrides`, SSH y `bun.lock`. Verificación: un test por caso, y el repo actual pasa

## 3. Publicación

- [x] 3.1 Partir `release.ts` y crear las etiquetas con `git tag`. Verificación: tests del plan y de los nombres, y un ensayo con `--dry-run`
- [x] 3.2 `release.yml` en tres jobs, y el test que vigila sus permisos. Verificación: el test falla si se añade una instalación al job que publica

## 4. Comprobación conjunta

- [x] 4.1 Pasar lint, tipos, tests, `check:dev` y `check:ci`. Verificación: todo en verde
- [x] 4.2 Apuntar en la PR cuánto tarda el CI antes y después. Verificación: la tabla está en la PR

## Workflow follow-up

- Comprobar la primera publicación con los tres jobs: paquetes, procedencia y etiquetas.
- Archivar el cambio cuando esté aplicado y aprobado.
