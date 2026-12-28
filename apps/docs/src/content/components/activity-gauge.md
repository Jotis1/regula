---

name: ActivityGauge
description: "Anillos de actividad: hasta tres avances concéntricos con una cifra en el centro. Cada anillo se mira al pasar y se fija al pulsar."
interactive: true
---

**Props.** `data` [{`name`, `value`, `max`? (100), `color`?}] (hasta tres anillos, de fuera adentro; si llegan más, avisa al desarrollar), `size` (`xs` 160 - `sm` 200 - `md` 240, por defecto - `lg` 280), `label` y `value` (texto y cifra del centro), `legend` (`"bottom"`, `"right"` o `false`, por defecto), `format`, `selected`/`defaultSelected`/`onSelect`, `interactive`, `labels` (`series` y `value`, las cabeceras de la tabla para lectores) y `aria-label`.

**Uso.** Para dos o tres avances que se comparan de un vistazo (uso por dispositivo, objetivos). Para el reparto de un total, `PieChart`; para un solo avance, `ProgressCircle`.

**Interacción.** Al pasar por un anillo o por su fila, los demás se apagan y el centro enseña su nombre y su avance. Al pulsar se queda fijo, y `onSelect` recibe su posición, o `null` al soltarlo.

**Visual.** La forma es la del Figma (`Activity gauge`, `1078:155`): anillos de 8, 12, 16 o 18 px según el tamaño y el avance con los extremos redondos desde arriba. La pista lleva el color de su anillo, muy suave, y los colores son los de las demás gráficas.

**Tamaño.** En un hueco más estrecho encoge, y la cifra del centro se reduce hasta caber.

**Formato.** Por defecto, «72 %». `format` acepta opciones de `Intl.NumberFormat`, que se aplican al valor, o una función `(value, max)`. Desde una página de servidor de Next.js o en una isla de Astro usa el objeto: una función no llega al navegador.

**Solo el dibujo.** `interactive={false}` quita el recorrido, la selección y el foco: para maquetas, papel o una miniatura.

**Accesibilidad.** Con leyenda, cada fila es un botón. Sin ella, el dibujo recibe el foco y se recorre con las flechas; Intro fija y Escape suelta. Los valores van también en una tabla solo para lectores: «Móvil, 72 %». Sin JavaScript se ve el dibujo completo, sin botones que no harían nada. La gráfica reserva su alto: la página no salta al activarse.
