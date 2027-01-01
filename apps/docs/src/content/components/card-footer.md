---

name: CardFooter
description: "Pie de una tarjeta: un enlace o un texto a la izquierda y las acciones a la derecha."
interactive: false
---

**Uso.** Va dentro de [`Card`](/components/card/), la última. La acción principal, al final de `actions`. Para el pie de una sección o de un formulario sin tarjeta, [`SectionFooter`](/components/section-footer/).

**En fila.** Con tarjetas de distinto texto, todos los pies quedan a la misma altura si las tarjetas ocupan el alto de la fila, que es lo que hace una rejilla por defecto.

**Detalles.** Funciona sin JavaScript. Si no caben, las acciones bajan a otra fila. `divider={false}` quita la línea de arriba.
