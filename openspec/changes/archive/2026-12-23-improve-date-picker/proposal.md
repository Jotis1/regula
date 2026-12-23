# Proposal

## Why

Hay tres formas de pedir una fecha y ninguna sirve del todo. `DatePicker` avanza mes a mes, no deja escribir y no se envía con el formulario. `Input` con `type="date"` o `datetime-local` usa el orden de la fecha y el panel del navegador, y ninguno de los dos se puede cambiar. Para una fecha de nacimiento, el segundo punto de la issue #115, falta una buena opción.

## What Changes

- El calendario de `DatePicker` deja elegir el mes y el año con dos desplegables.
- **BREAKING** (de aspecto): con una sola fecha, `DatePicker` pasa de botón a campo donde se escribe, con un botón que abre el calendario. Admite pegar.
- Con `time`, el mismo campo pide también una hora libre. `times` sigue siendo la lista de horas disponibles.
- Con un rango sigue siendo un botón, y las cajas de fecha del panel pasan a ser campos de verdad.
- El campo sirve en formularios: `label`, `labelAside`, `required`, `hint`, `error`, `size`, `min`, `max`, `name` y `disabled`.
- La guía recomienda `DatePicker` para toda fecha, con o sin hora, y sus ejemplos dejan de usar `Input` para eso.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `component-library`: requisitos nuevos de `DatePicker` y el escenario del formato de fecha.

## Impact

- `packages/react`: `DatePicker`, sus textos en el catálogo `es`, sus tests y un changeset `minor`.
- `apps/docs`: fichas de `DatePicker` y de `Input`, ejemplos de `DatePicker`, `Input`, `Modal` y `Slideout`, las capturas que cambien y el límite de peso de las páginas de composiciones de `Modal` y `Slideout`.
- `Input` no cambia: `type="date"` y `datetime-local` siguen funcionando.
- Sin componentes ni dependencias nuevas.
- Al fusionarse se cierra la issue #115.
