---

name: HoverCard
description: "Tarjeta con más información de un enlace o un botón, al pasar por encima o llegar con el teclado."
interactive: true
astroNote: "El enlace y la tarjeta van juntos en un `.tsx`, con `client:load`."
---

**Props.** `children` (el enlace o el botón), `content` (lo que enseña), `placement` (`bottom start` por defecto - `top`, `bottom`, con `start` o `end` - `left` - `right`), `width` (320 px por defecto), `open` (forzarla visible) y `className`.

**Cuándo.** Para adelantar lo que hay detrás de un enlace: la ficha de una persona, el resumen de un gasto. Una frase que explica un control va en `Tooltip`, y lo que se abre al pulsar, en `Popover`.

**No.** Nada que solo esté ahí: en el móvil, un toque sigue el enlace y la tarjeta no sale (se abre al mantener pulsado).

**Comportamiento.** Se abre a los 300 ms de pasar por encima, así que cruzar el ratón no la abre. Sigue abierta mientras el ratón esté en el enlace, en la tarjeta o de camino, y se cierra 200 ms después de salir. Si es más alta que el hueco que tiene, se desplaza por dentro.

**Accesibilidad.** Se abre también al llegar con el teclado; Tab entra en ella y Escape la cierra. El enlace queda descrito por la tarjeta (`aria-describedby`).

**Movimiento.** Sale del enlace y vuelve hacia él en 160 ms.
