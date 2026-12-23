# Tasks

## 1. Componentes

- [x] 1.1 Escribir `apps/docs/e2e/choice-shift.spec.ts` con `Checkbox`, `Radio`, `Tag`, la selección parcial y una `Table`. Verificación: con el código de hoy fallan `Checkbox` y `Radio`, y pasa `Tag`
- [x] 1.2 Cambiar en `Checkbox.tsx` y `Radio.tsx` la marca oculta por una transparente. Verificación: pasan los casos de `choice-shift.spec.ts` y los tests de `packages/react`
- [x] 1.3 Añadir el changeset (`patch` de `@jotis-me/react`), que dice que el apaño de `flex flex-col items-start` ya no hace falta. Verificación: `bunx changeset status`

## 2. Comprobación conjunta

- [x] 2.1 Mirar `/components/checkbox/` y `/components/radio/` en claro, oscuro y móvil, sin marcar y marcados. Verificación: sin marcar no se ve la marca y nada se mueve al marcar
- [x] 2.2 Pasar lint, tipos, tests, `check:dev`, `check:size`, las capturas aprobadas y los tests de accesibilidad de las páginas que llevan casillas. Verificación: todo en verde; si cambia una captura, se mira y se aprueba o se corrige

## Workflow follow-up

- Archivar el cambio en la misma PR.
- Marcar el primer punto de la issue #115 al fusionar, sin cerrarla.
- Fusionar la PR de versión con el permiso de la persona para esa PR.
