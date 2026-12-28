---

name: PhoneMockup
description: "Teléfono con una captura o una interfaz en su pantalla, bajo la barra de estado."
interactive: false
---

**Visual.** La del Figma (`iPhone mockup`, `1869:445841`), 418 × 852 de ancho máximo y se encoge: el marco del Figma en SVG (bordes, botones, antenas, cámara y altavoz), la barra de estado y el indicador de inicio en el color del texto, y la pantalla de 375 × 812 empezando bajo la barra de estado.

**Uso.** Para enseñar la app móvil, sola o junto a un `LaptopMockup`. Capturas de 375 de ancho.

**Capturas.** Una para cada tema, `src` y `srcDark`, con al menos el doble de píxeles que su hueco ([BKG-003](/standards/backgrounds/#bkg-003)). Con `loading="lazy"` solo se descarga la que se ve.

**Accesibilidad.** El teléfono es decorativo: con `src`, la imagen y su `alt` es lo único que anuncian los lectores. Un contenido que es solo una muestra va con `inert`: la pantalla no se desplaza, y un botón que no cabe recibiría el foco sin verse. Para una interfaz que se usa, `BrowserFrame`.
