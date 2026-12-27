---
"@jotis-me/react": minor
---

La navegación cabe en cualquier pantalla y sigue a la página actual.

- `Dropdown` y `ContextMenu`: un menú más alto que la pantalla se desplaza por dentro. En `ContextMenu`, dos grupos pueden usar los mismos valores.
- `SidebarNav`: `onSearch` avisa de lo escrito en el buscador, y la lupa de `sections-subheadings` enseña el campo.
- `SidebarNav`: la lista larga se desplaza por dentro, el grupo de la página actual se abre y el menú móvil se cierra al elegir un enlace.
- `SidebarNav`: el botón de cerrar sesión solo sale con `onLogout`. Si lo enseñabas sin pasarlo, ahora desaparece.
- `HeaderNav`: las secciones que no caben se desplazan en su fila. En el menú móvil, una sección con subsecciones es un enlace y un botón aparte. Si un test buscaba el botón «Proyectos», ahora se llama «Subsecciones de Proyectos».
- `Tabs`: las pestañas que no caben se desplazan por dentro, y la elegida queda a la vista. Si las tenías dentro de una caja con `overflow-x-auto`, quítala: ya no hace falta y puede sacar una barra vertical.
- `ProgressSteps`: en horizontal y con poco ancho, solo se ve el texto del paso actual.
- `Breadcrumbs` y `Pager`: los nombres largos sin espacios se parten en vez de salirse.
- `CommandMenu`: cabe en pantallas bajas, y el ratón quieto ya no cambia la opción elegida.
- `Pagination`: Anterior y Siguiente conservan el foco al llegar al final. Ahora llevan `aria-disabled` en vez de `disabled`.
- `PaginationDots`: cada marca se puede pulsar en 24 por 24 px. Con `onChange`, los puntos `md` van a 16 px en vez de a 12.
- `TreeView`: la flecha de una carpeta es un botón que la abre sin elegirla.
