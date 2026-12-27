# Diseño

## Vaciar el formulario

El navegador vacía los campos nativos y avisa al formulario con `reset`, pero React no se entera. Una pieza interna escucha ese aviso y pone el valor inicial en los campos que guardan el suyo; sustituye a la que ya tiene el campo de archivo. Con `value` controlado manda la app, como en un `<input>` de React.

## Lo que aparece mientras se pulsa un botón

Al pulsar un botón, el campo pierde el foco antes de que llegue el clic. Si en ese momento aparece algo encima del botón, el clic cae fuera. Por eso, la pregunta del correo y la etiqueta nueva esperan a que se suelte el puntero. Con el teclado salen al momento.

Reservar siempre el hueco de la pregunta se descarta: dejaría un espacio vacío en todos los formularios.

## Cuándo se llama a `onComplete`

Corregir una sola cifra sigue sin llamarlo, como hasta ahora. Se llama al rellenar la última casilla vacía o cuando se han reescrito todas desde la última vez.

## El obligatorio de `Select`

Un botón no admite `aria-required`. Los lectores lo dicen con un texto oculto en la descripción del campo, que está en el catálogo y se puede traducir.
