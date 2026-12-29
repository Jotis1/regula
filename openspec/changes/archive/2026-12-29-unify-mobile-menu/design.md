# Diseño

La maqueta aprobada enseña los tres casos (solo cabecera, solo lateral y los dos) y la web de Regula con su navegación real.

## Una pieza interna

`internal/mobile-menu.tsx` lleva la barra, el botón, el panel y las filas. `HeaderNav` y `SidebarNav` le pasan sus elementos. No se exporta: una app no elige entre menús, usa uno de los dos componentes.

Copiar el aspecto de uno en el otro se descarta: con el tiempo volverían a separarse.

## El panel

Es una ventana modal de React Aria a pantalla completa, como la de `Slideout`: atrapa el foco, responde a Escape, bloquea la página de detrás y devuelve el foco al botón. Pinta la misma barra arriba, en el mismo sitio, y por eso parece que no se mueve. El contenido se despliega hacia abajo en 250 ms, y al instante con movimiento reducido (STA-003).

`defaultMenuOpen` sigue pintando el menú en su sitio y sin atrapar el foco, para vistas previas.

## Las filas

- Una fila con `children` es un botón con `aria-expanded`. Una fila sin ellos es un enlace.
- En `HeaderNav`, una sección con `children` puede tener también `href`. Si ninguno de sus hijos lleva a esa dirección, el menú añade el primero, «Ir a Cursos». Así ninguna página se queda sin enlace.
- Solo se marca la página actual, y no también su sección.
- `HeaderNavItem.children` ya admite más niveles en su tipo. Ahora se pintan tres, y un cuarto se avisa en la consola en desarrollo.

## Qué sale abierto

Al abrir el menú se despliegan la sección y el grupo de la página actual, y nada más. Si la fila actual queda fuera de la vista, la lista se desplaza hasta ella.

## La sección que no está en la cabecera

`mobile.section` recibe `{ label, icon, children }`. Se pinta debajo de las secciones, separada con una línea, y abierta. Va abajo para que las secciones de siempre no cambien de sitio. La app la pasa solo en las páginas de esa sección, igual que su lateral.

Unir solos los dos componentes con un contexto de React se descarta: en Astro cada isla va por su lado y no lo compartirían.

## Las acciones de la barra

Con `mobileActions`, las acciones siguen en la barra con el menú abierto. El buscador (`search`) va arriba del menú, y `account` y `mobile.footer`, abajo, donde `SidebarNav` lleva la ficha del usuario.

## La web de Regula

La cabecera llega pintada del servidor. Para usar su menú hay que activarla, y se hace con `client:media` solo por debajo de 1024 px: en el escritorio no carga más código. El tema y la lupa se quedan en la barra. El lateral del escritorio no cambia y conserva su filtro.
