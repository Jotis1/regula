# Diseño

## A dónde apunta `ref`

Al elemento que recibe el foco: el `<input>` o el `<textarea>` en los campos de texto, el botón en `Select` y `MultiSelect`, y la primera casilla en `VerificationCodeInput`. Así `ref.current.focus()` hace lo mismo en todos, y `Input` y `Checkbox` siguen teniendo su referencia interna.

## Título de `RadioGroup`

Se pinta como el de los demás campos, pero nombra al grupo con `aria-labelledby` y no a una opción. `aria-label` sigue valiendo para un grupo sin título visible.

## `Slider` en un rango

Con `range` y `name` se envían dos campos con el mismo nombre, el mínimo y el máximo, como ya hacen `MultiSelect` y `TagInput`.
