---

name: SubscribeCard
description: "Tarjeta de suscripción al blog: icono, título, texto, el campo del correo y el botón."
interactive: true
astroNote: "`onSubscribe` es una función y no cruza de Astro a una isla: envuélvelo en un `.tsx` y úsalo con `client:load`. Sin JavaScript la suscripción no llega a la app."
---

**Visual.** La del Figma (`Blog subscribe card`, `1391:213014`): `bg-secondary` con radio 18 y 32 de margen, el `FeaturedIcon` moderno (avión de papel; el sobre en `line`, que lleva una raya de 4 px `fg-brand-primary_alt` arriba), título `text-xl`, campo de 44 y botón primario `lg` a todo el ancho.

**Uso.** En la barra lateral o al final de una entrada del blog. Para la suscripción en una sección de la portada, `InlineCTA` o el pie (`Footer`).

**Envío.** Si `onSubscribe` devuelve una promesa, el botón carga hasta que termina y no se envía dos veces. Después la tarjeta dice si ha ido bien, y vacía el campo, o mal, y deja el correo escrito; al volver a escribir, el mensaje se va. Cambia los textos con `labels.success` y `labels.error`. Si no devuelve nada, el mensaje lo pones tú.

**Campos propios.** Lo que pongas dentro va entre el correo y el botón, como un `Checkbox` obligatorio para el consentimiento.

**Accesibilidad.** Una región con el nombre del título, que es un `h3` (cámbialo con `headingLevel`); el campo es `type="email"`, obligatorio, con «Tu correo» como etiqueta para lectores, sea cual sea el `placeholder`, y la nota de privacidad como descripción. El resultado del envío se anuncia sin mover el foco.
