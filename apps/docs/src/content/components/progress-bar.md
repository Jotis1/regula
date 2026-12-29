---

name: ProgressBar
description: "Barra de progreso de 8px con el porcentaje a la derecha o debajo."
interactive: false
---

**Visual.** Pista `bg-quaternary`, relleno `fg-brand-primary`.

**Color.** `color` pasa el relleno a `success`, `warning` o `error`: un presupuesto que se acerca al límite o que se ha pasado. Di también con texto qué pasa, porque el color solo no lo ve todo el mundo.

**Cerca de cero.** Con 0 no se pinta nada. Por encima de 0 se ve siempre al menos un 3 % de la barra, para que se note que ha empezado.

**Etiqueta flotante.** `top-floating` y `bottom-floating` ponen el porcentaje en una burbuja (`bg-primary_alt`, `shadow-lg`, 12px semibold) centrada en el final de la barra, encima o debajo, sin salirse por los lados. La barra no recorta la burbuja y reserva el hueco que ocupa. La burbuja es decorativa: el valor lo anuncia `aria-valuenow`.

**Norma.** Para una carga larga que se puede medir ([CMP-006](/standards/components/#cmp-006)).

**Movimiento.** Al cambiar `value`, la barra y su número avanzan juntos en 260 ms; `aria-valuenow` tiene el valor nuevo desde el primer momento. En Astro, para que avance necesita estar en una isla.
