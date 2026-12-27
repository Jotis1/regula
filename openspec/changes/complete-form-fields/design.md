# Diseño

## A dónde apunta `ref`

Al elemento que recibe el foco: el `<input>` o el `<textarea>` en los campos de texto, el botón en `Select` y `MultiSelect`, y la primera casilla en `VerificationCodeInput`. Así `ref.current.focus()` hace lo mismo en todos, y `Input` y `Checkbox` siguen teniendo su referencia interna.

## Título de `RadioGroup`

Se pinta como el de los demás campos, pero nombra al grupo con `aria-labelledby` y no a una opción. `aria-label` sigue valiendo para un grupo sin título visible.

## El error y el envío del formulario

React Aria trata `isInvalid` como un campo no válido: el navegador no envía el formulario hasta que la app quita su error, y la app suele quitarlo al volver a enviar. El error de la app se pinta y se anuncia, pero no bloquea, como en `Input`. Además, React Aria oculta el mensaje del navegador cuando falta un campo obligatorio: se escribe bajo el campo y se va al rellenarlo.

## `Slider` en un rango

Con `range` y `name` se envían dos campos con el mismo nombre, el mínimo y el máximo, como ya hacen `MultiSelect` y `TagInput`.
