---
"@jotis-me/react": patch
---

Los campos de formulario dejan de perder datos al vaciar el formulario, al salir de un campo y al reintentar.

- Todos: al vaciar el formulario vuelven a su valor inicial, y se va el mensaje de campo obligatorio.
- `Select`: con `searchable`, desactivado ya no se envía, y borrar el texto y salir conserva la opción elegida.
- `Select` y `MultiSelect`: los lectores de pantalla dicen que son obligatorios. Si un test buscaba su descripción exacta, ahora empieza por «obligatorio».
- `MultiSelect`: la flecha abajo abre la lista, y la búsqueda no se queda puesta.
- `MultiSelect`: al enviar sin elegir nada, el aviso propio del navegador ya no se queda encima de la página. En Firefox se comía el siguiente clic.
- `Autocomplete`: la pregunta «¿Querías decir…?» ya no hace perder el clic en el botón de debajo.
- `TagInput` y `Textarea` con etiquetas: lo escrito se convierte en etiqueta al salir del campo.
- `VerificationCodeInput`: si la app vacía el código, el foco vuelve a la primera casilla. Reescribirlo entero vuelve a llamar a `onComplete`.
- `RadioGroup`: sin `name` no envía nada.
- `Input`, `TagInput` y `Select` con etiquetas: los textos largos se recortan en vez de salirse.
