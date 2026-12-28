---

name: LaptopMockup
description: "Portátil con una captura o una interfaz en su pantalla."
interactive: false
---

**Visual.** La del Figma (`Macbook Pro mockup`, `1316:213`), 1024 × 598 de ancho máximo y se encoge: tapa negra con la cámara y el rótulo, base de aluminio y sombra. La pantalla ocupa la caja del Figma (101,9/18,5 de 828,6 × 517,1). El Figma lo da como mapa de bits (casi 1 MB); aquí va dibujado en SVG con sus medidas, con los colores del dispositivo, que no cambian con el tema.

**Uso.** En la portada o en una sección de producto, con una captura de escritorio (proporción 1,6) o componentes dentro.

**Capturas.** Una para cada tema, `src` y `srcDark`, con al menos el doble de píxeles que su hueco ([BKG-003](/standards/backgrounds/#bkg-003)). Con `loading="lazy"` solo se descarga la que se ve.

**Accesibilidad.** El portátil es decorativo: con `src`, la imagen y su `alt` es lo único que anuncian los lectores. Un contenido que es solo una muestra va con `inert`: la pantalla no se desplaza, y un botón que no cabe recibiría el foco sin verse. Para una interfaz que se usa, `BrowserFrame`.
