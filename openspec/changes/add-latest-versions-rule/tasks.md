# Tasks

Se aplica después de fusionar la PR #102, que sube la raíz a TypeScript 7.1.2.

## 1. Normas

- [x] 1.1 Añadir `VER-014` a `versioning.yaml` con sus ejemplos (el `ignore` con motivo, y una versión retenida sin él). Test en la web: sale en `/standards.json` con nivel `must` y nombra la excepción
- [x] 1.2 Añadir `SEC-021` a `security.yaml` con React2Shell (`CVE-2025-55182`) como ejemplo y la remisión a `SEC-002`. Test: sale con nivel `must`
- [x] 1.3 Cambiar la excepción de `VER-010`: fuera `next`, dentro `react-docgen-typescript`
- [x] 1.4 Actualizar los tests que cuentan normas (140 a 142; el área de versiones, 14)

## 2. Comprobación y ejemplo

- [x] 2.1 Cambiar `TS6_TOOLS` en `check-dev.ts` y su comentario. Test: un workspace de Next con `^6` falla y uno con `react-docgen-typescript` pasa
- [ ] 2.2 Pasar `examples/next` al rango de TypeScript de la raíz. Pasan `typecheck`, `build` y sus tests de navegador

## 3. Cierre

- [ ] 3.1 Pasan `bunx biome ci --error-on-warnings .`, `bun run check:dev` y `bunx turbo run build typecheck test`
- [ ] 3.2 Revisar en la web las páginas de Versiones y Seguridad, en claro, en oscuro y a 390 px
- [ ] 3.3 Abrir la PR con el CI en verde. Fusionarla solo con permiso del usuario para esa PR
