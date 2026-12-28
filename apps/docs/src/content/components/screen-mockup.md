---

name: ScreenMockup
description: "Maqueta de pantalla para enseñar una captura o una interfaz: pantalla 3:2 con filo oscuro o marco moderno."
interactive: false
---

**Visual.** Las del Figma: `Screen mockup 3:2` (`1293:158480`), pantalla 3:2 con radio de 8 y filo de 4 px en `bg-primary-solid` sobre la sombra `shadow-2xl`; `Modern screen mockup` (`8268:120483`), tres capas (borde `border-secondary_alt` y `shadow-lg`, sombra interior y el marco `utility-neutral-200` de radio 24). Se encogen con el contenedor.

**Uso.** En portadas y páginas de producto, con una captura (`src` y `alt`) o con componentes dentro (como el ejemplo, encogidos con `ScaledPreview`). Para un navegador con su barra, `BrowserFrame`.

**Capturas.** Una para cada tema, `src` y `srcDark`, con al menos el doble de píxeles que su hueco ([BKG-003](/standards/backgrounds/#bkg-003)). El navegador descarga las dos salvo con `loading="lazy"`, que solo descarga la que se ve y cuando está cerca.

**Accesibilidad.** El marco es decorativo: con `src`, la imagen y su `alt` es lo único que anuncian los lectores. Con `children`, se lee lo que pongas. Un contenido que es solo una muestra va con `inert`: la pantalla no se desplaza, y un botón que no cabe recibiría el foco sin verse. Para una interfaz que se usa, `BrowserFrame`.
