# La fecha y el color, desde la app

## Why

`DatePicker` y `ColorPicker` solo tienen valor inicial: la app no puede cambiarlos después. Un botón de «Quitar filtros», un formulario que carga datos o un «Deshacer» obligan a montar el componente otra vez. Los demás campos de Regula ya admiten `value`.

## What Changes

- **`DatePicker`**: `value`, con la misma forma que `defaultValue`, para una fecha y para un rango. `onApply` sigue siendo el aviso.
- **`DatePicker`**: `ref` al campo, como los demás campos.
- **`ColorPicker`**: `value` y `alpha`, con los nombres que ya usa `ColorPickerDropdown`.
- **`ColorPickerDropdown`**: con el panel abierto, un cambio de `value` se ve también dentro.
- **`ColorPickerDropdown`**: `disabled` y `name`, para usarlo en un formulario.

## Capabilities

### Modified Capabilities

- `component-library`: los tres componentes.

## Impact

- `@jotis-me/react`: changeset `minor`. Sin las props nuevas, nada cambia.
- `apps/docs`: fichas, un ejemplo de filtro que se quita desde fuera, y tests.
- Va después de `fix-date-color-editor`, porque toca los mismos ficheros.

## Fuera de este cambio

- Controlar el degradado o la imagen desde la app: nadie lo ha pedido, y tienen su valor inicial.
- `name` en un rango: son dos fechas, y para enviarlas hay dos `DatePicker`.
