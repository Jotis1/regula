---

name: Toggle
description: "Interruptor para ajustes que se aplican al momento, sin botón de guardar."
interactive: true
astroNote: "`onChange` es una función y no cruza de Astro a una isla: envuélvelo en un `.tsx` y úsalo con `client:load`."
---

**Visual.** Pista apagada `bg-tertiary`, encendida `bg-brand-solid`; mando `fg-white` con `shadow-sm`. Usa `role="switch"`.

**Toggle o Checkbox.** Si el cambio necesita confirmar con un botón, es un `Checkbox`.

**Fino.** `variant="slim"` es la variante fina del Figma: pista de 32×16 (`sm`) o 40×20 (`md`) sin relleno, con borde `border-secondary` mientras está apagada, y el mando a su misma altura con borde `toggle-border` (encendido, `toggle-slim-border_pressed`). Mismo teclado, estados y `role="switch"` que el normal; úsalo donde el interruptor normal pesa demasiado, como en filas de tabla o listas densas.

**Norma.** Para encender o apagar con efecto inmediato ([CMP-008](/standards/components/#cmp-008)).
