---

name: StreamGoal
description: "Barra de meta del directo (seguidores, suscripciones, donaciones) con el avance, lo que falta y el porcentaje."
interactive: false
---

**Cuándo usarla.** En el overlay, una por meta y no más de dos a la vez. La barra mide 14px, con el relleno en `bg-brand-solid` sobre `bg-quaternary`, y va con su cifra hasta el valor nuevo en 260 ms cuando `current` cambia. Las cifras usan formato español (`1.284`), o el de `locale`, y números tabulares. Para dinero, `currency` escribe las dos como «50,30 €» y «100,00 €». Al llegar a la meta, el pie cambia a "Meta conseguida. Toca poner otra." y la barra se queda llena. Con `goal` a 0, mientras no se sabe, solo sale lo conseguido, con la barra vacía.

**Por niveles.** Para un tren del hype, `level` pone «Nivel 2» junto al nombre e `icon` el icono delante. La pieza no calcula el nivel: pásale el nivel y lo que lleva dentro de él.

**Accesibilidad.** Lleva `role="progressbar"` con `aria-valuenow` acotado a la meta, y el porcentaje va también en texto. La barra se llama como `label`, aunque no sea texto. Con `prefers-reduced-motion` la barra y la cifra saltan sin transición, y un lector de pantalla solo encuentra el valor final.

**Evita.** Metas imposibles que se queden en 0 % semanas. Usar el relleno de otro color al completarla: el índigo es el único acento.

**Ampliaciones sobre la guía.** `icon`, `level`, `currency` y la cifra que se mueve. `labels` sustituye los textos del pie: `done` y `remaining(cifra)`, que recibe lo que falta con su unidad ("716", "40 €"), y `level(nivel)`.
