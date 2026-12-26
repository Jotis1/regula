---

name: ImageViewer
description: "Una o varias imágenes a pantalla completa, con zoom y paso de una a otra."
interactive: true
astroNote: "`onClose` no cruza de Astro a una isla: pon el botón que lo abre y el visor juntos en un `.tsx` con `client:load`."
---

**Props.** `open`, `onClose`, `images` [{`src`, `alt`, `caption`?}], `index` / `defaultIndex` (desde 0), `onIndexChange(index)`, `contained` (dentro de su caja, para vistas previas) y `labels`.

**Cuándo.** Para ver bien una captura, un recibo o una foto. Lo abres tú, desde una miniatura, una tabla o un mensaje. Para pasar imágenes dentro de la página, `Carousel`; para comparar dos, `CompareSlider`.

**Zoom.** Un clic, un doble toque o el botón de la lupa pasan de verla entera a su tamaño real; con dos dedos se amplía poco a poco. Ampliada, se arrastra. Si la imagen ya cabe a su tamaño real, no hay lupa.

**Teclado.** Las flechas pasan de imagen y, con la imagen ampliada, la mueven. Escape cierra y el foco vuelve a donde estaba. También se cierra al pulsar fuera de la imagen.

**Con el dedo.** Deslizar pasa a la siguiente o a la anterior. Con una sola imagen no hay flechas ni contador.

**Carga.** Las imágenes de al lado se piden por adelantado. Si una no carga, se lee un aviso con su `alt`, así que escribe siempre qué enseña.

**Movimiento.** El zoom dura 260 ms y se puede interrumpir. El fondo es oscuro en los dos temas.
