---
"@jotis-me/react": patch
---

Los campos de formulario se portan bien al corregir, vaciar, quitar y enviar.

- `VerificationCodeInput`: al borrar un dígito, los demás se quedan en su casilla también con `value`. `required` impide enviar un código incompleto.
- `TagInput`: separa por la coma de los teclados de móvil que no envían la tecla.
- `Input`: en una tarjeta, el cursor se queda donde corriges. El campo de archivo olvida el nombre al vaciar el formulario. El ojo de la contraseña ya no lleva `aria-pressed`: si un test lo buscaba así, búscalo por su nombre.
- `RadioGroup`: `disabled` en una opción vale también en la lista normal.
- `MultiSelect`: `required` impide enviar el formulario sin nada elegido, y el nombre accesible incluye lo elegido. Si un test buscaba el campo solo por su etiqueta exacta, cámbialo.
- `FileUpload`: al quitar un archivo con el teclado, el foco pasa al siguiente. Los archivos soltados que no se admiten salen en un aviso.
