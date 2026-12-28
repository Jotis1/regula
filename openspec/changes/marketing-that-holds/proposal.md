# Web de marketing que aguanta

## Why

En el repaso del grupo Web de marketing, los siete componentes fallan con contenido real. Las columnas de un tipo de `Footer` se pisan en una tableta, `BlogPostCard` no enseña el foco del teclado, cualquier nota de `Testimonial` parece de cinco estrellas en claro y `SubscribeCard` envía dos veces y no responde.

## What Changes

**`Footer`**
- Con la marca a un lado, las columnas pasan a la derecha solo cuando caben. Hasta entonces van debajo.
- Los enlaces legales saltan de línea en lugar de salirse, y una palabra larga se parte.
- `large-13` enseña la marca aunque no haya llamada.
- Un enlace puede llevar `onClick` en lugar de `href`, para «Configurar cookies». Entonces es un botón.

**`SubscribeCard`**
- Si `onSubscribe` devuelve una promesa, el botón carga hasta que termina y no se puede enviar dos veces. Después la tarjeta dice si ha ido bien o mal, también a un lector de pantalla.
- `successMessage` y `errorMessage` cambian esos textos.
- `children`: campos propios entre el correo y el botón, como la casilla de consentimiento.
- El nombre del campo es «Tu correo», también si se cambia el ejemplo de dentro.

**`BlogPostCard`**
- El anillo de foco se ve entero en las tarjetas.
- `*-04` sin imagen conserva el autor y la categoría.

**`Testimonial`**
- Las estrellas vacías se distinguen de las llenas en los dos temas.
- Cada flecha sale solo si hace algo.

**`TeamMemberCard`**
- `image-left` pone la foto al lado del texto cuando cabe. Hoy no lo hace nunca.
- En `image-glass-*`, la tarjeta crece si el texto no cabe, y el nombre no se corta.

**`PricingCard`**
- En una fila de planes, los botones quedan a la misma altura aunque cada uno tenga distinto número de ventajas.
- El nombre del plan es un título.
- Sin `badge`, `badge-group` no pinta una píldora vacía.
- `callout` ocupa su sitio y no pisa la tarjeta de encima.

**`JobPostCard`**
- En estrecho, el badge del departamento va debajo del título.

**Todas las tarjetas**
- `headingLevel` elige el nivel del título en `BlogPostCard`, `JobPostCard`, `PricingCard`, `SubscribeCard` y `TeamMemberCard`. Sin ella, `h3`.
- Una palabra muy larga se parte dentro de la tarjeta.
- Una imagen dentro de `<picture>`, como la que pinta Astro, llena su marco.

## Capabilities

### Modified Capabilities

- `component-library`: `Footer`, `SubscribeCard`, `BlogPostCard`, `Testimonial`, `TeamMemberCard`, `PricingCard` y `JobPostCard`.

## Impact

- `@jotis-me/react`: changeset `minor`. No rompe nada. Cambia el aspecto de `Footer` entre 768 y 1024 px y el de `TeamMemberCard` `image-left`.
- `apps/docs`: fichas, ejemplos, capturas y tests.

## Fuera de este cambio

- `target`, `rel` o un componente de enlace propio, como el de Next.js. Afecta a todos los componentes con enlaces y se decide para todos a la vez.
- Que `SubscribeCard` envíe a una dirección sin JavaScript.
- Las props que solo usan algunos tipos se quedan así. Su descripción dirá en cuáles se ven.
