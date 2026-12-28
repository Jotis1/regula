# Diseño

## Footer

El ancho que decide es el del propio pie, no el de la pantalla. El punto exacto se fija midiendo los tipos con marca al lado y con la columna de la derecha, con textos en castellano y en alemán.

`FooterLink` lleva `href` u `onClick`, nunca los dos. El tipo lo impide.

## SubscribeCard

Quien usa el componente ya sabe si el envío ha ido bien: su función termina o falla. Por eso basta con devolver la promesa y no hacen falta props para cada estado.

Si termina, el campo se vacía y sale el mensaje. Si falla, el correo se queda escrito para volver a intentarlo. Escribir de nuevo quita el mensaje. Si la función no devuelve nada, la tarjeta se comporta como hoy, porque no puede saber qué ha pasado.

Los textos por defecto salen del catálogo de textos: «Gracias por suscribirte.» y «No se ha podido enviar. Prueba otra vez.».

## Testimonial y Rating

El arreglo va en `Rating`: con `color="white"`, la estrella vacía es blanca y translúcida. Se comprueba sobre la foto y en los dos temas.

## TeamMemberCard

La foto pasa a ser el fondo y el panel entra en el flujo, pegado abajo. La proporción 3:4 queda como alto mínimo.

`image-left` mide la tarjeta desde un contenedor de fuera, como `BlogPostCard`. Un elemento no puede preguntarse a sí mismo su ancho.

## PricingCard

El cuerpo ocupa el alto que sobra y los botones se pegan abajo. Solo se nota si la tarjeta se estira, como en una rejilla.
