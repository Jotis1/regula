# Contenido y medios que funcionan

## Why

En el repaso del grupo Contenido y medios, medido en Chromium y Firefox a 320 y 1300 px, cinco componentes fallan. `VideoPlayer` recorta el vídeo que no es 16:9 y puede quedarse en «0:00». Los botones de emoji y de voz de `MessageInput` no pueden escribir en el campo. A `CodeSnippet` se le quedan pestañas fuera en el móvil. `Carousel` enseña flechas con una sola imagen, y en tira sus puntos no llegan al último.

## What Changes

**`VideoPlayer`**
- El vídeo se ve entero, también en pantalla completa. Lo que sobra va en negro.
- Pantalla completa en iPhone, con el reproductor del sistema.
- La duración sale aunque el vídeo cargue antes que React, y si el vídeo no carga se dice.
- En `lg` y estrecho, el volumen deslizante se esconde para dejar sitio al progreso.
- `tracks`: subtítulos, con un botón para ponerlos y quitarlos.
- Mientras se reproduce, los controles se esconden si nadie los usa.

**`MessageInput`**
- `value`, `defaultValue` y `onChange`, para meter un emoji, un dictado o un borrador.
- Crece con el texto, hasta un tope, y después se desplaza por dentro.
- En una pantalla táctil, Enter salta de línea y se envía con el botón.
- `attachments`: lo adjunto, encima del texto. Con ello se puede enviar sin escribir nada.

**`Carousel`**
- La diapositiva sigue al dedo o al ratón mientras se arrastra, y arrastrar sobre un enlace no lo abre.
- Con una sola diapositiva no hay flechas ni puntos.
- En tira, al llegar al final se marca el último punto. Si todo cabe, no hay puntos.
- Un lector de pantalla oye en qué diapositiva queda al pasar con las flechas.

**`CodeSnippet`**
- Las pestañas que no caben se desplazan.
- `title`: el nombre del archivo, encima del código.
- `language` decide los colores, en el bloque y en cada pestaña. Hoy todos los lenguajes se colorean igual: en CSS, un color como `#fff` sale como comentario, y en HTML un apóstrofo pinta de cadena todo lo que sigue.
- Lenguajes: TypeScript y JavaScript con JSX, Bash, JSON, CSS, HTML, Python, Rust, Go, SQL y YAML. Uno que no conoce sale sin colorear.

**`CompareSlider`**
- `ratio`: la proporción de la caja, en lugar del alto fijo.

**Web**
- La instalación en Astro usa `bunx astro add react tailwind`, que instala y configura las dos cosas.

## Capabilities

### Modified Capabilities

- `component-library`: `VideoPlayer`, `MessageInput`, `Carousel`, `CodeSnippet` y `CompareSlider`.
- `docs-site`: la instalación en Astro.

## Impact

- `@jotis-me/react`: changeset `minor`. Los bloques con `language` cambian de colores.
- `apps/docs`: fichas, ejemplos, capturas, README, guía de instalación y tests.

## Fuera de este cambio

- `Message`, `ImageViewer` y `QRCode`: no se ha visto nada que cambiar. `Terminal` se rehízo en `show-who-speaks-in-terminal`.
- Que `Carousel` avance solo.
- Más lenguajes en `CodeSnippet`, o conectar una librería que los coloree.
- Elegir la calidad del vídeo, y emisiones en directo.
- Un botón para parar la respuesta de un agente en `MessageInput`.
