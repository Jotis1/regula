---

name: Container
description: "La caja de la página: centrada, hasta 1280px, con 16px de margen en móvil y 32px en escritorio."
interactive: false
---

**Props.** `as` (`div` - `main` - `section` - `header` - `footer` - `article`, por defecto `div`), `className` y las del elemento.

**Cuándo.** En cada página de una app o una web, para el contenido principal y para las bandas a ancho completo (cabecera, pie, secciones de color), que van a ancho completo con un `Container` dentro. Así todo se alinea a la misma columna.

**Cómo se usa.** `<Container as="main" className="py-8">…</Container>`. Para una sección con fondo: `<section className="bg-secondary"><Container>…</Container></section>`.

**Visual.** Los tokens del [layout](/foundations/layout/): ancho máximo `container-max-width-desktop` (1280), padding a los lados `container-padding-mobile` (16) y, desde `lg` (1024px), `container-padding-desktop` (32). No pone padding vertical: eso depende de la página.

**Detalles.** Funciona sin JavaScript (Server Component en Next, sin directiva en Astro).
