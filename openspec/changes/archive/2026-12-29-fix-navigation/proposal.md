# Lo que falla en los componentes de navegación

## Why

El repaso del grupo Navegación en el navegador ha encontrado 16 fallos. Uno rompe la página, otro deja opciones de un menú sin poder alcanzarse, y varios componentes se salen de la pantalla en un móvil.

## What Changes

**Menús**

- `Dropdown` y `ContextMenu`: un menú más alto que la pantalla se desplaza por dentro. Hoy se sale por abajo y sus últimas opciones no se alcanzan.
- `ContextMenu`: dos grupos pueden repetir un valor (`si` y `no` en ambos). Hoy rompe la página.

**`SidebarNav`**

- El buscador avisa de lo que se escribe, con `onSearch`. Hoy la app no puede saberlo. En `sections-subheadings`, la lupa abre el campo.
- Una lista larga se desplaza por dentro, con la marca arriba y la ficha del usuario abajo siempre a la vista.
- Con `responsive`, elegir un enlace cierra el menú móvil.
- Al navegar a una página de un grupo cerrado, el grupo se abre.

**`HeaderNav`**

- Las secciones que no caben se desplazan por dentro de su fila. Hoy ensanchan la página.
- En el menú móvil, una sección con subsecciones conserva su enlace, y las subsecciones, su contador.

**`Tabs`, `ProgressSteps`, `Breadcrumbs` y `Pager`**

- `Tabs`: en horizontal, las pestañas que no caben se desplazan por dentro, y la elegida queda a la vista.
- `ProgressSteps`: en horizontal y con poco ancho, solo se lee el texto del paso actual. Hoy los textos se montan unos sobre otros.
- `Breadcrumbs` y `Pager`: un nombre largo sin espacios se parte.

**`CommandMenu`**

- Cabe entero en una pantalla baja, también con el teclado del móvil abierto.
- Un ratón quieto encima de la lista no cambia la opción elegida con las flechas.

**`Pagination`, `PaginationDots` y `TreeView`**

- `Pagination`: llegar a la primera o a la última página con el teclado no pierde el foco.
- `PaginationDots`: los puntos pequeños pulsables tienen un área de 24 px, el mínimo de WCAG 2.2.
- `TreeView`: cada carpeta lleva un botón para abrirla, también para lectores de pantalla. Pulsar la flecha abre la carpeta sin elegirla.

## Capabilities

### Modified Capabilities

- `component-library`: los doce componentes.

## Impact

- `@jotis-me/react`: changeset `minor`, por `onSearch` y por los cambios que se notan: la flecha de `TreeView` ya no elige la carpeta, y los botones de los extremos de `Pagination` se desactivan con `aria-disabled` en vez de `disabled`, así que un test con `toBeDisabled` deja de valer.
- `apps/docs`: fichas, ejemplos y tests en los tres navegadores. Cambian las capturas de lo que cambia de aspecto.

## Fuera de este cambio

- Los añadidos de `Dropdown`, `CommandMenu`, `TreeView` y el botón de cerrar sesión (`extend-menus-and-tree`).
- Un botón «Más» que recoja las secciones o pestañas que no caben: hay que medir con JavaScript.
- Abrir `ContextMenu` con una pulsación larga en iPhone: su ficha ya pide que cada acción esté también a la vista.
- Un enlace propio en un grupo de `SidebarNav`: hoy un elemento con `children` es solo un botón, y su ficha lo dice.
