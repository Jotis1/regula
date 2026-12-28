---

name: BackgroundPattern
description: "Fondo decorativo detrás de cabeceras, estados vacíos o tarjetas de bienvenida: rejillas o figuras concéntricas con desvanecido."
interactive: false
---

**Visual.** Líneas `border-secondary` de 1px; puntos `utility-neutral-300` cada 32 px; casillas `bg-secondary`. Ocupa todo su contenedor (`position: absolute; inset: 0`), así que el padre necesita `position: relative` y el contenido, su propio `position: relative` para quedar encima.

**Tamaño.** Las rejillas y los puntos llenan su contenedor, mida lo que mida. Con `width` y `height` se dibujan a esa medida, en el centro. `circles` y `squares` tienen la suya, la de `size`.

**Reglas.** Decoración, no información: lleva `aria-hidden`. Uno por vista, y nunca detrás de tablas o texto largo.

**Detalles.** Funciona sin JavaScript. El mismo `seed` da siempre las mismas casillas, también entre servidor y navegador. `tech-grid` repite un trozo de 24 por 24 puntos, para que la página no pese.

**Diferencia con la vista previa de la guía.** Bajo cada muestra, el nombre del patrón sale aquí en Geist Mono, la fuente de código de la guía; en la vista previa salía con el monospace del navegador. Es solo el pie del ejemplo, no el componente.
