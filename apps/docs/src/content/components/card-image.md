---

name: CardImage
description: "Imagen de una tarjeta, de borde a borde y con sus esquinas."
interactive: false
---

**Uso.** Va dentro de [`Card`](/components/card/), casi siempre la primera. Recibe la imagen como hijo: un `<img>`, la de `next/image` con `fill`, o la de `astro:assets`. Llena su hueco y se recorta por los lados o por arriba y abajo.

**Accesibilidad.** El `alt` es cosa de tu imagen. Si solo adorna, `alt=""`.

**Detalles.** Funciona sin JavaScript. Mide 16:9; otra forma, con `className="aspect-square"`. Arriba o abajo del todo sigue las esquinas de la tarjeta; entre otras partes va recta.
