# Lo que falla en los campos al usarlos de verdad

## Why

Un agente sin contexto, solo con las fichas y las especificaciones, ha usado los campos en el navegador e intentado que incumplieran lo que prometen. Ha encontrado nueve fallos y varias dudas. Los nueve se han reproducido aparte. Varios pierden datos sin avisar.

## What Changes

- **Vaciar el formulario** devuelve cada campo a su valor inicial: `MultiSelect`, `Select`, `TagInput`, `Textarea` con etiquetas, `VerificationCodeInput`, `Input` de tarjeta y los desplegables de `Input`. Hoy conservan lo escrito, y `Select` puede enseñar un valor y enviar otro. También se va el mensaje de campo obligatorio.
- **`Select` con búsqueda** no se envía si está desactivado, y al borrar el texto y salir vuelve a la opción elegida. Su botón se nombra en el idioma de la app.
- **`Autocomplete` de correo**: la pregunta «¿Querías decir…?» ya no mueve el botón que se está pulsando, así que el clic no se pierde.
- **`VerificationCodeInput`**: si la app vacía el código, el foco vuelve a la primera casilla. Reescribir el código entero vuelve a llamar a `onComplete`.
- **`TagInput`** y **`Textarea` con etiquetas**: lo escrito sin Enter se convierte en etiqueta al salir del campo.
- **`MultiSelect`**: la flecha abajo abre la lista, y la búsqueda se vacía al cerrarla.
- **`Select` y `MultiSelect`** dicen a los lectores de pantalla que son obligatorios.
- **`RadioGroup`** sin `name` no envía nada.
- **Textos largos**: las etiquetas y los desplegables de `Input` se recortan en vez de salirse, y siempre queda sitio para escribir.

## Capabilities

### Modified Capabilities

- `component-library`: los campos de formulario.

## Impact

- `@jotis-me/react`: changeset `patch`. Quien contaba con que un campo conservara lo escrito al vaciar el formulario, o con el nombre interno de `RadioGroup`, lo notará.
- `apps/docs`: fichas de esos campos y tests en los tres navegadores.
- Va después de `complete-form-fields`, porque toca los mismos ficheros.

## Fuera de este cambio

- `NumberInput` (`make-number-input-safer`).
- Una palabra de casi cien letras seguidas en una pista o una etiqueta de casilla.
- «Elegir todo» con una búsqueda puesta sigue eligiendo toda la lista.
