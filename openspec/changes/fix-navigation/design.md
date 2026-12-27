# Diseño

## Menús altos

El alto máximo es el hueco que calcula React Aria hasta el borde de la pantalla. Se desplaza la lista, y la cabecera, el buscador y el pie quedan fijos. Vale para `Dropdown`, `ContextMenu` y sus submenús, porque comparten el panel.

## Valores repetidos en `ContextMenu`

React Aria necesita identificadores únicos en todo el menú. El identificador interno pasa a llevar la posición del grupo, y `onSelectionChange` sigue recibiendo el valor de siempre.

## El buscador de `SidebarNav`

`onSearch(texto)`, con el mismo nombre que en `FilterBar`. El componente sigue sin filtrar: la app decide qué elementos pasa. En `sections-subheadings`, la lupa enseña el campo bajo la marca y le da el foco.

## Lo que no cabe a lo ancho

`Tabs` y las secciones de `HeaderNav` se desplazan dentro de su fila, sin barra visible, dejando sitio al anillo de foco. Es CSS, y funciona sin JavaScript. Solo `Tabs` usa JavaScript, para traer la pestaña elegida a la vista sin mover la página.

Pasar `HeaderNav` a su versión móvil cuando no quepa se descarta: habría que medir después de cargar, y la cabecera daría un salto.

## `ProgressSteps` con poco ancho

Cuando tocan menos de unos 96 px por paso, `icons-centered` y `text-line` esconden a la vista los textos de los demás pasos y enseñan el del actual, a lo ancho. Lo decide una consulta de contenedor según el número de pasos, sin medir con JavaScript. Los otros textos siguen ahí para lectores de pantalla.

Pasar solo a vertical se descarta: ocupa mucho alto, y quien lo quiera ya tiene `orientation`.

## El menú móvil de `HeaderNav`

La fila de una sección con `children` se parte en dos: el enlace, y a su lado un botón con la flecha, llamado «Subsecciones de Proyectos».

## `CommandMenu` en pantallas bajas

El panel deja 160 px arriba si hay sitio, y 16 px si no. Su alto máximo sale de la parte visible de la pantalla, que descuenta el teclado del móvil. La opción activa cambia solo cuando el ratón se mueve de verdad.

## El foco en `Pagination`

Un botón que se desactiva mientras tiene el foco lo pierde. Los de los extremos usan `aria-disabled`: se ven y se anuncian igual, no hacen nada y conservan el foco.

## Grupos de `SidebarNav`

Un grupo se abre cuando pasa a contener la página actual. No se cierra ninguno, y lo que la persona cierre después sigue cerrado hasta la siguiente navegación. En `dual-tier` y `slim`, el segundo panel cambia al de la página actual.

## Los puntos de `PaginationDots`

Para que quepan áreas de 24 px sin cruzarse, los puntos `md` pulsables pasan de 12 a 16 px de separación. Sin `onChange` no cambia nada.
