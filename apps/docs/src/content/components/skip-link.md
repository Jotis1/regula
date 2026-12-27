---
name: SkipLink
description: "Enlace para saltar la cabecera e ir al contenido con el teclado. Solo se ve al recibir el foco."
interactive: false
---

**Props.** `href` (`#contenido` por defecto), texto en `children` («Saltar al contenido» por defecto) y `className`.

**Cuándo.** En todas las páginas con cabecera o menú, como pide [`ACC-003`](/standards/accessibility/#acc-003). Va el primero dentro de `<body>`, antes que la cabecera.

**El destino.** El contenido lleva el `id` al que apunta: `<main id="contenido">`.

**Comportamiento.** Está fuera de la pantalla hasta que recibe el foco con el tabulador. Entonces sale arriba a la izquierda, por encima de todo. Al pulsar Intro, la página va al contenido, y el siguiente tabulador sigue desde ahí. No necesita JavaScript.

**Verlo quieto.** En los ejemplos de esta página lleva `className="static"`, para que se vea sin foco. En una app no se pone.
