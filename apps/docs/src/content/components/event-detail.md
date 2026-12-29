---

name: EventDetail
description: "El detalle de un evento por piezas: cuándo es, dónde, quién va y lo que haga falta en cada caso."
interactive: true
---

**Cuándo.** Para enseñar un evento entero: una reunión, un vuelo, un concierto o una entrega. Va en `detail` de `CalendarView`, y también suelto en una página.

**Qué manda.** La hora es el texto más grande y el día va debajo. Sin `time`, el más grande es el día: así un cumpleaños no deja un hueco.

**Por piezas.** No hay tipos de evento. Pon solo lo que el tuyo tiene, y lo que falte no deja hueco. `media`, `place` y `actions` van arriba, con la hora. Lo demás, en grupos, con `sections`.

**Sin etiquetas de más.** Una hora, un sitio con su icono o una cara con un nombre se entienden solos (`CPS-011`). Por eso cada grupo de `sections` pide `name`, que solo oye un lector de pantalla, y `label` es opcional: úsalo cuando diga algo nuevo, como «Van 3 de 4». Un dato que se confunde lleva su palabra al lado: «Puerta J42».

**Separación.** Los grupos se separan con espacio, sin líneas.

**Botones.** `onEdit`, `onDelete` y `onClose` enseñan cada uno su botón. Lo que se hace casi siempre, como unirse a una llamada, va en `actions` con un `Button`.

**Un trayecto.** Un vuelo tiene dos horas y dos ciudades: ponlas en su propio grupo y deja `time` vacío. El atajo «Un vuelo» trae el código.

**Accesibilidad.** El título es un `h3`: cámbialo con `headingLevel` para que siga al de la página. El icono es un adorno, así que el tipo de evento tiene que entenderse por el título. Cada grupo es una región con su nombre.
