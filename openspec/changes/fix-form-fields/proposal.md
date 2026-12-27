# Fallos de los campos de formulario

## Why

Es el segundo grupo del repaso de componentes antes de la beta. Leyendo los campos y midiéndolos en Chromium y WebKit han salido ocho fallos. El más serio: al corregir un código de verificación, los dígitos se mueven de sitio.

## What Changes

- **`VerificationCodeInput`** conserva el hueco del dígito borrado, también con el valor controlado. Con `required`, no deja enviar el formulario incompleto.
- **`TagInput`** separa por la coma escrita y no solo por la tecla, que algunos teclados de móvil no envían.
- **`Input` de tarjeta** deja el cursor donde se está corrigiendo.
- **`Input` de archivo** olvida el nombre al vaciar el formulario.
- **`RadioGroup`** respeta `disabled` en cada opción también en la lista normal.
- **`MultiSelect`** con `required` no deja enviar el formulario sin nada elegido, y los lectores de pantalla dicen qué hay elegido y si hay un error.
- **`FileUpload`** lleva el foco al archivo siguiente al quitar uno, y dice qué archivos soltados no se admiten.
- **El ojo de la contraseña** cambia de nombre y ya no lleva `aria-pressed`: «Ocultar contraseña, pulsado» se entiende al revés.

## Capabilities

### Modified Capabilities

- `component-library`: los campos de formulario.

## Impact

- `@jotis-me/react`: changeset `patch`. Un test que buscaba el ojo de la contraseña por `aria-pressed` tiene que buscarlo por su nombre.
- `apps/docs`: fichas de esos campos y tests en los tres navegadores.

## Fuera de este cambio

- Las propiedades nuevas (`complete-form-fields`).
- `DatePicker`, `ColorPicker`, `ColorPickerDropdown` y `TextEditor`: tendrán su repaso.
