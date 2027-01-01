---

name: BrowserFrame
description: "Marco de navegador para enseñar una pantalla de la app dentro de una página: documentación, onboarding, presentaciones."
interactive: false
---

**Visual.** `radius-xl`, borde `border-secondary` y `shadow-xl`. Barra en `bg-primary` (`minimal`: `bg-secondary`) con línea inferior; dirección en `bg-secondary`. Los colores del semáforo (#EE6A5F, #F5BD4F, #61C454) son fijos; el resto sigue el tema.

**Qué va dentro.** Mejor componentes de verdad: siempre están al día y cambian con el tema ([BKG-003](/standards/backgrounds/#bkg-003)).

**Capturas.** Una para cada tema, `src` y `srcDark`, con al menos el doble de píxeles que su hueco. Ocupan todo el ancho y conservan su proporción; con `height`, se ven desde arriba y se recortan por abajo. Con `loading="lazy"` solo se descarga la que se ve.

**Dirección.** Sin `url`, la barra sale vacía, con su forma: úsala así para una app inventada o que no es una web.

**Detalles.** Funciona sin JavaScript (lo que lleve dentro puede necesitar sus islas). La barra es una maqueta: sus iconos no son botones y se ocultan si el marco mide menos de 560px.

**Ampliación sobre la guía.** El área de contenido es una región con foco, con la dirección de la barra como nombre o, sin ella, el `alt`: si la pantalla no cabe (alto fijo o pantalla estrecha), se desplaza también con el teclado. Con una captura no hay nada que desplazar, y no recibe el foco.
