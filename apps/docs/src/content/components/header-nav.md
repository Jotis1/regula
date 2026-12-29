---

name: HeaderNav
description: "Cabecera de una app o de una web pública: marca, secciones, menús grandes, acciones y cuenta, en cinco tipos y con su menú móvil."
interactive: true
astroNote: "El menú móvil, los paneles y `revealOnScrollUp` necesitan JavaScript: úsalo en una isla con `client:load`. Si la cabecera es solo HTML, llama a `revealOnScrollUp(cabecera)`, que exporta el paquete, en un `<script>` de la página. La marca, las acciones y la cuenta son nodos React, así que va en un `.tsx`."
---

**Cuándo usarlo.** La cabecera superior de una app, de una web con varias secciones o de una web pública con menús grandes. Para una navegación lateral de una app densa, `SidebarNav`; las dos juntas también valen.

**Tipos.** `simple`: una fila de 64px con la marca, las secciones, las acciones y la cuenta. `dual-tier`: una segunda fila de 64px con las subsecciones de la sección actual y, a la derecha, el buscador. `tabs`: una segunda fila de 44px con las subsecciones como pestañas, con la actual subrayada en `fg-brand-primary_alt`. `centered`: la marca a la izquierda, las secciones al centro y las acciones a la derecha, con la segunda fila centrada. `underline`: una fila de 64px como `simple`, pero las secciones van en `text-tertiary` de `text-sm`, con la actual en `text-primary` y subrayada 2px en `fg-brand-primary_alt`, sin subsecciones: la cabecera de una web de documentación.

**Visual.** Fondo `bg-primary` con un filo inferior `border-secondary`, contenido a 1280px como máximo con 32px a los lados. Los enlaces son de `text-md` semibold en `text-secondary`, con `bg-primary_hover` al pasar el ratón y para la sección actual; las subsecciones, de `text-sm`. Las pestañas de `tabs` van en `text-quaternary` y la actual en `text-brand-secondary`.

**Paneles.** Un elemento con `panel` es un botón que abre un menú grande, bajo él o, con `menu="full-width"`, a todo el ancho de la cabecera. El panel lleva `columns` (a partes iguales), `header`, `aside` (una columna aparte en `bg-secondary_alt`, a la izquierda con `asideLeft`) y `footer`; `width` da el ancho del desplegable: `sm` 336 px, `md` 640, `lg` 768 y `xl` 800. Para rellenarlo están `NavMenu.Section` (columna con título), `NavMenu.Item` (icono suelto o en caja, título, descripción y etiqueta; o solo el título, como enlace corto) y `NavMenu.Card` (imagen, título, texto y acciones).

**Los menús del Figma.** Cada tipo de `Dropdown header navigation` (`1288:26576`) y de `Full-width header navigation` (`1287:2392`) sale de lo que lleva el panel. Los «Floating …» son los mismos con `floating`.
- `simple` y `simple-with-footer`: una columna, y `footer` en el segundo.
- `featured-card`: una columna, `aside` con una `NavMenu.Card` y `width: "md"`.
- `simple-2-col` y `simple-2-col-with-footer`: dos columnas y `width: "md"`.
- `featured-posts`: una columna, `aside` con entradas y `width: "lg"`.
- `2-col-with-links-and-footer`: dos columnas, una de enlaces cortos, `footer` y `width: "xl"`.
- `4-col-with-footer` y `4-col-slim-with-footer`: a todo el ancho, cuatro columnas y `footer`; en el segundo, con elementos sin descripción.
- `2-col-with-sidebar`, `3-col-with-sidebar` y `2-col-with-links`: a todo el ancho, dos o tres columnas y `aside`.
- `blog-posts-with-footer` y `blog-posts-with-sidebar`: a todo el ancho, columnas de `NavMenu.Card`; el primero con `footer` y el segundo con `aside` y `asideLeft`.

**Flotante.** Con `floating`, la cabecera va en una caja con borde, sombra y radio 18, separada de los bordes de la página. Vale con cualquier tipo.

**Ancho completo.** Con `fullWidth`, las dos filas de escritorio ocupan todo el ancho con los 32px de relleno de siempre, en lugar de centrarse en 1280px; el menú móvil no cambia. Úsalo cuando la marca deba alinearse con una navegación lateral.

**Acciones en móvil.** Por debajo de 1024px la fila móvil solo lleva la marca y el botón de menú, así que `actions` desaparece. Con `mobileActions`, las acciones se pintan también ahí, entre la marca y el botón de menú (o lo que dé `mobileBar`): para lo que no debe perderse en móvil, como el botón del tema. Van dos veces en el HTML (la CSS enseña una), así que no les pongas `id` fijos, y deja en `actions` solo botones de icono si el ancho es justo. Con `mobileActions="menu"` van al pie del menú y a todo el ancho: para botones con texto, como «Entrar» y «Empezar».

**Al subir.** Con `revealOnScrollUp`, la cabecera se va al bajar por la página y vuelve al subir unos 8 px, para no tener que ir hasta arriba. Úsalo en páginas largas, solo en la cabecera de la página y sin ningún contenedor suyo que se desplace por dentro. Se queda a la vista mientras el teclado está en ella o tiene un menú abierto, y al saltar a un apartado se esconde para no tapar el título. La cabecera de esta web lo lleva: baja y sube un poco.

**Lo que se pega arriba.** Mientras la cabecera está a la vista, `--header-nav-height` vale su alto, y escondida no existe. Súmala al `top` de lo que se quede pegado, como un menú lateral o un índice: `top-[var(--header-nav-height,0px)]`.

**Escritorio y móvil.** Las dos versiones van en el HTML y la CSS elige por el ancho de la propia cabecera, con una consulta de contenedor de 1024px: a pantalla completa es el `lg` de la página y, dentro de una caja más estrecha, la cabecera ya se pinta en móvil. Por debajo de 1024px hay una barra de 56px con la marca y un botón de menú. Sin nada que enseñar en el menú, no hay botón.

**El menú móvil.** Es el mismo de `SidebarNav`: cubre la pantalla bajo la barra, y la marca y el botón, que pasa a ser una X, no se mueven. Arriba va el buscador, después las secciones y, abajo, `mobile.footerItems` y la cuenta (o lo que dé `mobile.footer`). Una fila con flecha se despliega la toques donde la toques; sin flecha, navega. Admite tres niveles. Un `panel` se ve como una sección más: sus elementos son filas iguales a las otras, con el icono pequeño y sin descripción. Después van la tarjeta y el pie. El primer título no sale si repite el nombre de la fila. Si ninguna subsección lleva a la página de su sección, la primera fila es «Ir a» y su nombre. Al abrirse, solo está desplegado lo que lleva a la página actual, que queda a la vista.

**Con una navegación lateral.** En el móvil hay un solo menú, el de la cabecera. Pon en `children` de cada sección lo que lleva su `SidebarNav`, y no uses `responsive` en la lateral: escóndela por debajo de `lg`. Si una sección tiene navegación lateral pero no está en la cabecera, como los ajustes de la cuenta, pásala en `mobile.section` solo en sus páginas: sale debajo de las demás, separada y abierta.

**Muchas secciones.** En escritorio, las que no caben se desplazan dentro de su fila, sin barra a la vista. La marca, las acciones y la cuenta no se mueven.

**Segunda fila.** En `dual-tier`, `tabs` y `centered`, las subsecciones de la sección actual van en una segunda `<nav>` con su propio nombre («Subsecciones»). En `tabs` se pintan como pestañas, pero son enlaces con `aria-current="page"` y no un `tablist`: navegan, no cambian un panel. Sin subsecciones en la actual, no hay segunda fila.

**Accesibilidad.** Es la cabecera de la página (`banner`); la navegación principal y la segunda fila son `<nav>` con nombre y la página actual lleva `aria-current="page"`. Un elemento con `panel` es un botón que abre un diálogo: el foco entra en él, y Escape lo cierra y lo devuelve al botón. El menú móvil es un diálogo que atrapa el foco; se cierra con la X, con Escape o al elegir un enlace.

**Movimiento.** El menú móvil se despliega desde la barra en 260 ms y se recoge en 160. Con `revealOnScrollUp`, la cabecera entra y sale en 200 ms sin mover el contenido; con movimiento reducido, al momento.
