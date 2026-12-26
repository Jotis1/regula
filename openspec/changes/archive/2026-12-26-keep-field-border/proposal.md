# El borde de los campos, siempre entero

## Why

El borde de los campos se pinta debajo de lo que llevan dentro. Al pasar el cursor por un botón pegado al borde, su fondo lo tapa. Si además el campo tiene el foco, el anillo de marca se ve cortado. Comprobado con capturas en:

- `Input` con `trailingButton`.
- `NumberInput`, en los botones de restar y sumar.
- `CalendarView`, en los botones de cambiar de mes.

`ButtonGroup` ya lo resuelve pintando el borde por encima.

Además, el ejemplo interactivo de `Input` no ofrece `trailingButton`, así que solo se descubre leyendo la tabla de props.

## What Changes

- El borde de los campos y el del grupo de botones de `CalendarView` se pintan por encima de su contenido, como en `ButtonGroup`. Se arregla en la pieza que comparten los campos, así que vale también para `type="file"` y para los desplegables pegados.
- El ejemplo interactivo de `Input` deja poner y quitar un botón detrás.

## Capabilities

### Modified Capabilities

- `component-library`: el requisito «Bordes a la vista» pasa a cubrir los campos y `CalendarView`.

## Impact

- `packages/react`: `internal/field.tsx` y `CalendarView.tsx`. Sin cambios en las props. Lleva changeset de parche.
- `apps/docs`: el ejemplo interactivo de `Input`.
- En reposo se ve igual, así que las capturas aprobadas no deberían cambiar.
