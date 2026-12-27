---

name: ProgressBar
description: "Barra de progreso de 8px con el porcentaje a la derecha o debajo."
interactive: false
---

**Props.** `value` (0-100; se enseña y se anuncia sin decimales), `label` (`right` - `bottom` - `top-floating` - `bottom-floating` - `false`), `aria-label`. Pista `bg-quaternary`, relleno `fg-brand-primary`.

**Etiqueta flotante.** `top-floating` y `bottom-floating` ponen el porcentaje en una burbuja (`bg-primary_alt`, `shadow-lg`, 12px semibold) centrada en el final de la barra, encima o debajo, sin salirse por los lados. La barra no recorta la burbuja y reserva el hueco que ocupa. La burbuja es decorativa: el valor lo anuncia `aria-valuenow`.

**Norma.** Para una carga larga que se puede medir ([CMP-006](/standards/components/#cmp-006)).

**Movimiento.** Al cambiar `value`, la barra y su número avanzan juntos en 260 ms; `aria-valuenow` tiene el valor nuevo desde el primer momento. En Astro, para que avance necesita estar en una isla.
