---

name: PaginationDots
description: "Puntos o rayas que dicen en qué página o diapositiva estás, con o sin marco, y que llevan a otra si se les da onChange."
interactive: false
astroNote: "Sin `onChange` es solo un indicador y funciona sin JavaScript. Con `onChange` (una función), envuélvelo en un `.tsx` con `client:load`."
---

**Cuándo usarlo.** Para decir en qué diapositiva o paso de una serie corta estás: un carrusel, una presentación de bienvenida, una galería. Para recorrer páginas de una tabla o una lista, `Pagination`.

**Props.** `total`, `current` (desde 1), `onChange(página)`, `variant` (`dot` - `line`), `size` (`md` - `lg`), `fillMs`, `onFilled` y `paused` (con `line` y `onChange`), `framed`, `labels` (`pageOf` y `goTo`) y `aria-label`.

**Visual.** Cada marca va en `bg-quaternary` y la actual en `bg-brand-solid`. En `dot`, el punto mide 8px (`md`, a 12px del siguiente, o a 16px con `onChange`) o 10px (`lg`, a 16px); en `line`, la raya mide 44px de largo y 8 o 10 de alto. Con `framed` van sobre una píldora `bg-primary` con 8px (`md`) o 12px (`lg`) de relleno, para ponerlas encima de una imagen.

**Comportamiento.** Sin `onChange` es un indicador: no se puede pulsar. Con `onChange`, cada marca es un botón que lleva a su página, con un área de pulsación de al menos 24 por 24px, el color un escalón más oscuro al pasar el ratón y el anillo de foco con teclado.

**Movimiento.** Al cambiar de página, la marca viaja hasta la actual en 200 ms, esté donde esté. Con movimiento reducido cambia al instante.

**Que avance solo.** Con `variant="line"`, `onChange` y `fillMs`, la raya actual se llena en ese tiempo y las anteriores se quedan llenas. Al saltar a otra, las del camino se llenan una detrás de otra, o se vacían al volver, siempre en 260 ms. `onFilled` avisa al completarse: ahí pasas a la siguiente o te paras en la última. `paused` la deja donde está. Pon siempre un botón para pararlo, y con movimiento reducido empieza en pausa.

**Accesibilidad.** El indicador dice «2 de 5» solo para lectores y sus marcas son decorativas. Con `onChange` es un grupo de botones con nombre «Ir a la página n de N» y `aria-current` en la actual.
