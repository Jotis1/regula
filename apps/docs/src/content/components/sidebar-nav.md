---

name: SidebarNav
description: "Navegación lateral de las apps de la suite: cinco tipos (simple, dos niveles, estrecho y dos de secciones), submenús, tarjetas destacadas, tarjeta de cuenta y diseño adaptable."
interactive: true
astroNote: "Los ítems son enlaces y se pintan sin directiva, y con `disclosure=\"native\"` los submenús también (son `<details>`), pero los submenús con `script`, el segundo panel, la tarjeta de cuenta y `responsive` necesitan `client:load`. `onLogout`, `account` y `featured` con funciones: envuélvelo en un `.tsx` con `client:load`."
---

**Props.** `type` (`simple`, `dual-tier`, `slim`, `sections-dividers`, `sections-subheadings`), `brand` (texto o nodo) y `mark` (marca compacta de `slim`), `search` y `onSearch(texto)`, `items` [{`icon`, `label`, `href`, `active`, `badge`, `shortcut`, `trailing`, `children`, `defaultOpen`}], `sections` [{`title`, `items`}] para los dos tipos de secciones, `footerItems`, `featured` (un nodo), `account` (el `Dropdown` de tarjeta de cuenta: `items`, `accounts`, `onAddAccount`…), `user` (props de `AvatarLabel`), `responsive` y `defaultMenuOpen`, `disclosure` (`script` o `native`) y `labels`.

**Tipos.** Los del Figma (`Sidebar navigation`, `1158:90768`):
- `simple`: una columna de 296 px. Un elemento con `children` se despliega bajo él.
- `dual-tier`: la columna de siempre más un segundo panel de 256 px con el submenú del elemento elegido. Empieza con el de la página actual o el que lleva `defaultOpen`; volver a pulsarlo cierra el panel.
- `slim`: 68 px, solo iconos, cada uno con su nombre en un tooltip; el submenú sale en el segundo panel, con el nombre del elemento como título. La marca es `mark`; la ficha del usuario queda en el avatar y `account` es el `Dropdown` `account-avatar`. No lleva buscador ni tarjeta destacada.
- `sections-dividers`: tarjeta redondeada con los grupos de `sections` separados por rayas.
- `sections-subheadings`: igual, con el título de cada grupo en mayúsculas; con `search` el buscador es una lupa junto a la marca, que enseña el campo debajo.

**Cuándo usar cada modo.** `disclosure` decide cómo se despliega un elemento con `children` en `simple`, `sections-dividers` y `sections-subheadings`:
- `script` (por defecto): un botón con `aria-expanded` y `aria-controls`, con el estado en React. Úsalo si la navegación es una isla de React que ya se hidrata, o si quieres controlar el estado desde fuera.
- `native`: un `<details>` con su `<summary>` (icono, texto, `badge` y chevron). Se pinta entero en el servidor y se abre y se cierra sin JavaScript, así que sirve para el lateral de una página estática (Astro sin `client:load`). Empieza abierto el que lleva `defaultOpen` o contiene el elemento activo. El aspecto es el mismo; el chevron gira en 100 ms al abrirse, sin transición si el usuario pide menos movimiento, y el contenido no se anima.
- En `dual-tier` y `slim` la prop se ignora: el elemento elige qué se enseña en el segundo panel y eso necesita estado, así que se comportan como con `script`.

**Buscador y filtro.** El buscador de `search` es un `Input` normal y no filtra nada por sí solo: `onSearch` recibe lo escrito y la app decide qué `items` pasa. En modo `native`, filtrar es cosa de quien usa el componente: su script decide qué elementos se ven y abre los `<details>` que tengan coincidencias (`details.open = true`).

**Página actual.** Un grupo se abre cuando la página actual pasa a estar dentro, y ninguno se cierra solo. En `dual-tier` y `slim`, el segundo panel cambia al de la página actual.

**Más larga que la pantalla.** Dale un alto a su contenedor (`h-dvh`, por ejemplo). La lista se desplaza por dentro, y la marca y la cuenta siguen a la vista.

**Tarjetas destacadas.** `featured` recibe un nodo. `SidebarCards` trae tres plantillas: `Progress` (barra o `variant="circle"`), `Upgrade` (icono, etiqueta, texto y botón principal) y `Notice` (imagen o icono, texto, un hueco libre y botones). Con `Notice` se hacen las otras ocho del Figma (imagen, cookies, referidos, soporte, evento, mensaje, proyectos, prueba gratuita y QR); la vista previa las enseña todas. `onClose` pinta la X; `outline` la pasa a tarjeta blanca con filo.

**Cuenta.** `account` pinta `Dropdown` con `variant="account-card-md"`: la tarjeta con la cuenta elegida, el menú y la lista para cambiar de cuenta. Sin él, `user` pinta la ficha sencilla (el `Simple` del Figma), con el botón de cerrar sesión solo si pasas `onLogout`.

**Diseño adaptable.** Con `responsive`, por debajo de `lg` se pinta una barra de 56 px con la marca y un botón de menú. El menú es el mismo de `HeaderNav`: cubre la pantalla bajo la barra, atrapa el foco y se cierra con la X, con Escape o al elegir un enlace. Los cinco tipos se ven ahí igual, como una lista que se despliega. `defaultMenuOpen` lo deja abierto en su sitio, para vistas previas. Sin `responsive`, el ancho es el fijo de siempre. Si la página ya tiene un `HeaderNav`, no uses `responsive`: pon estos elementos en `children` de su sección.

**Visual.** Ítems `text-md-semibold` en `text-secondary`, icono de 20 px en `fg-quaternary` (24 px en `slim`, donde va solo). El Figma lleva 24 px en todos: aquí manda `ICN-002`; activo `bg-secondary_hover`. Fondo `bg-primary` y línea derecha `border-secondary`; los tipos de secciones y `slim` van en tarjeta con filo y `rounded-2xl`.

**Accesibilidad.** Es un `<nav>` llamado "Principal"; el ítem `active` lleva `aria-current="page"`. Un ítem sin `href` se pinta como texto, no como enlace a `#`. Un elemento con `children` es un botón con `aria-expanded` y `aria-controls`: Enter o Espacio lo abren y cierran, y cerrado su submenú no está en el árbol de accesibilidad. Con `disclosure="native"` el elemento es el `<summary>` de un `<details>`, sin `aria-expanded` ni `aria-controls`: el navegador anuncia su estado por sí solo, y Enter o Espacio lo abren y cierran igual. En `slim` el nombre de cada icono es texto oculto y además sale en el tooltip al enfocar. Cada grupo de `sections` es una lista con el nombre de su título.

**Diferencias con el Figma.** Las que quedan:
- El menú de la tarjeta de cuenta se abre debajo o encima de ella (lo decide `Dropdown`), no a su derecha.
- El panel de `slim` no lleva la ficha del usuario con correo: en el Figma está en el panel, aquí en el avatar de la columna.
- No hay atajo `⌘K` en el buscador; los atajos (`shortcut`) solo se muestran, no registran nada.
- La imagen de la tarjeta destacada con imagen es un hueco (`media`): el Figma enseña un vídeo.

**Ampliaciones sobre la guía.** `onLogout` se llama al pulsar el botón de cerrar sesión de la ficha del usuario (en la guía no hacía nada) y `labels` cambia "Principal", "Buscar", "Cerrar sesión", "Abrir menú" y "Cerrar menú".

**Movimiento.** Los submenús se despliegan y se pliegan en 260 ms, con `script` y con `native`. El que ya está abierto al cargar no se mueve.
