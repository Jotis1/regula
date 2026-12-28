---
"@jotis-me/react": minor
---

El pie y las tarjetas de marketing aguantan textos largos y caben a cualquier ancho, y la suscripción dice si ha ido bien.

- `Footer`: las columnas ya no se pisan ni se salen entre 768 y 1280 px. Los bloques van uno debajo de otro hasta que caben al lado, y los enlaces legales saltan de línea.
- `Footer`: un enlace puede llevar `onClick` en lugar de `href`, para abrir las preferencias de cookies: es un botón con el mismo aspecto. El tipo `FooterLink` deja de ser una `interface`: si lo extiendes, usa `&`. Y `large-13` enseña la marca también sin `cta`.
- `SubscribeCard`: si `onSubscribe` devuelve una promesa, el botón carga, no se envía dos veces y la tarjeta dice si ha ido bien o mal (`successMessage` y `errorMessage`).
- `SubscribeCard`: lo que pongas dentro va entre el correo y el botón, como la casilla de consentimiento. El campo se llama siempre «Tu correo» para los lectores de pantalla.
- `BlogPostCard`: el foco se ve entero en los tipos `card`, y `simple-04` y `card-04` sin imagen conservan el autor y la categoría.
- `Testimonial`: cada flecha sale solo si le pasas su función.
- `Rating`: con `color="white"`, las estrellas vacías son blancas translúcidas; antes se confundían con las llenas.
- `TeamMemberCard`: `image-left` pone la foto al lado cuando cabe, y los tipos de cristal crecen con el texto en lugar de cortar el nombre.
- `PricingCard`: en una fila, los botones quedan a la misma altura. El nombre del plan es un encabezado, `badge-group` sin `badge` no pinta una etiqueta vacía y la nota de `call-out` no pisa lo de arriba.
- `JobPostCard`: en estrecho, la etiqueta de `card-01` va debajo del título.
- `BlogPostCard`, `JobPostCard`, `PricingCard`, `SubscribeCard` y `TeamMemberCard`: `headingLevel` elige el nivel del encabezado.
- Una palabra muy larga se parte dentro de su tarjeta, y una imagen dentro de `<picture>` llena su marco.
