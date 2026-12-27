# Tareas

## 1. Normas

- [ ] 1.1 `STA-006` en `states.yaml`, con sus ejemplos, y `STA-003` con el fundido corto en movimiento reducido
- [ ] 1.2 `TST-007` en `testing.yaml`, y `TST-004` con la página que ya responde
- [ ] 1.3 `AGT-009` y `AGT-013` en `agents.yaml`
- [ ] 1.4 `INT-004` en `ci.yaml`, con el ejemplo de `inputs`

## 2. Repaso de Regula

- [ ] 2.1 Repasar los componentes que se animan contra `STA-006` y corregir el que incumpla, con su test y su changeset
- [ ] 2.2 Comprobar que `turbo.json` declara todo lo que los tests leen de otro paquete
- [ ] 2.3 Los e2e que esperan solo a que la isla pierda `ssr` esperan a `islandReady`. Empezar por `search.spec.ts`: «Cmd+K también lo abre» falló al primer intento en el CI de la PR 149. Verificar retrasando el módulo del buscador: falla antes del arreglo y pasa después

## 3. Cierre

- [ ] 3.1 Mirar las normas en la web, en claro y en oscuro, y leerlas en `/standards.json`
- [ ] 3.2 Pasar los tests, los tipos, Biome, `check:dev`, `check:ci` y `openspec validate --all --strict`
