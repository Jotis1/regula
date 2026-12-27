# Lo que les falta a los campos de formulario

## Why

En el repaso de Formularios, algunos campos no tienen lo que ya tienen los demás. `RadioGroup` no puede llevar título ni error, `Slider` no se puede desactivar ni enviar, y ningún campo admite `ref`, así que una app no puede llevar el foco al primero con error sin buscarlo por su `id`.

## What Changes

- **`RadioGroup`** admite `label`, `labelAside`, `hint`, `error`, `required` y `disabled`, con el aspecto de los demás campos.
- **`Slider`** admite `disabled`, `name` y `valueText`, el texto que dice el lector de pantalla. Si `formatValue` devuelve texto, se usa ese sin tener que repetirlo.
- **`ref`** en `Input`, `Textarea`, `Checkbox`, `Radio`, `Select`, `MultiSelect`, `Autocomplete`, `NumberInput`, `TagInput` y `VerificationCodeInput`: llega al elemento que recibe el foco.
- **`Select`, `Autocomplete` y `NumberInput`**: un `error` puesto por la app ya no impide volver a enviar el formulario, y un campo obligatorio vacío dice por qué no se envía.
- **Fichas**: `Textarea`, `Checkbox`, `Radio` y `RadioGroup` cuentan cuándo usarlos y cómo se leen.

## Capabilities

### Modified Capabilities

- `component-library`: los campos de formulario.

## Impact

- `@jotis-me/react`: changeset `minor`. Todo es opcional: sin las propiedades nuevas, nada cambia de aspecto.
- `apps/docs`: fichas, ejemplos, capturas y tests.
- Esta parte se añadió, con la aprobación del dueño del repo, al dar error a `RadioGroup`: los tres campos tienen hoy esos dos fallos, medidos en Chromium y WebKit.
- Va después de `fix-form-fields`, porque toca los mismos ficheros.

## Fuera de este cambio

- Un título visible en `Slider`: ya lo da `FieldGroup`, o un texto al lado.
- `Toggle` y `FileUpload` con `ref`, hasta que una app lo pida.
- `DatePicker`, `ColorPicker`, `ColorPickerDropdown` y `TextEditor`: tendrán su repaso.
