# Proposal

## Why

`AGT-007` dice que el agente no fusiona su PR «sin permiso expreso de una persona», pero no dice cuánto dura ese permiso ni con qué condiciones (issue #81). En la práctica el usuario quiere dar permiso para una PR concreta mientras el CI, que tarda, sigue corriendo, y seguir trabajando con el agente en otra cosa. Sin límites escritos, un «fusiónala» podría leerse como permiso para todas las PR siguientes, o para fusionar con una comprobación en rojo.

## What Changes

- **`AGT-007` (DEBE) se reescribe:** el agente no se salta las comprobaciones (como hasta ahora) y no fusiona una PR salvo que una persona se lo pida expresamente para esa PR. Además:
  - el permiso vale solo para la PR que se nombra: ni para otras ni para las siguientes;
  - fusiona solo con todas las comprobaciones obligatorias en verde, con el método de fusión del repo y sin saltarse la protección de la rama (`gh pr merge --admin`, desactivar reglas);
  - antes de fusionar comenta en la PR quién le dio el permiso y cuándo (decisión del usuario).
- **El título cambia** a «El agente no se salta las comprobaciones ni fusiona sin permiso para esa PR».
- **Ejemplos nuevos:** el bueno es el comentario de permiso seguido de `gh pr merge <n> --merge`; los malos, `--no-verify` (el de ahora) y fusionar con `--admin`.

## Capabilities

### New Capabilities

(ninguna)

### Modified Capabilities

- `engineering-standards`: el requisito «Área de agentes: comprobaciones y responsabilidad» remite a uno nuevo, «Área de agentes: fusionar con permiso».

## Impact

- **Normas:** `apps/docs/src/content/standards/agents.yaml` (`AGT-007`). Su ID no cambia, y la guía sigue con las mismas normas.
- **Tests:** un test que lee `AGT-007` en `/standards.json` y comprueba que nombra el permiso por PR, el comentario y `--admin`.
- **Paquetes publicados y contrato del MCP:** sin cambios. Sin changeset.
- **Fuera de alcance:** comprobar de forma automática que el comentario existe (queda a la revisión, como hasta ahora) y los permisos de GitHub que impedirían al agente fusionar.
