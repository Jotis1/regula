---

name: TreeView
description: "Árbol de carpetas y archivos desplegable, con guías de nivel."
interactive: true
astroNote: "`onSelect` es una función y no cruza de Astro a una isla: envuélvelo en un `.tsx` y úsalo con `client:load`."
---

**Props.** `items` [{`id`, `label`, `icon`, `meta`, `children`}], `open` / `defaultOpen` (ids de las carpetas abiertas) y `onOpenChange(ids)`, `defaultSelected` / `selected`, `onSelect(item)`, `aria-label`, `size` (`sm` - `md`), `type` (`default` - `advanced`), `checked` / `defaultChecked` / `onCheckedChange`, `onMove({ item, target, position })`.

**Avanzado.** El tipo del Figma (`Tree view`, `12451:566966`): cada fila lleva casilla, icono (carpeta, archivo o el nodo de `icon`, como un `Avatar` `xs`) y conectores entre niveles. Marcar una carpeta marca todo lo de dentro; con parte marcada, su casilla queda a medias. La flecha abre y cierra sin marcar; la fila (o Espacio) marca y desmarca. `onCheckedChange` recibe las hojas marcadas. `size="md"` sube el alto de las filas y la letra.

**Carpetas abiertas.** Con `open` manda la app: `onOpenChange` recibe la lista nueva, y la carpeta cambia cuando cambias `open`. Sirve para «Abrir todo» o para abrir hasta el resultado de una búsqueda. Sin `open`, el árbol lleva la cuenta solo.

**Mover.** Con `onMove`, cada fila lleva un asa para moverla antes, después o dentro de otra, con ratón, con el dedo o con el teclado (Intro en el asa, flechas para elegir sitio, Intro para soltar y Escape para dejarlo). El árbol avisa con el elemento, el destino y `position` (`before` - `after` - `inside`), y tú cambias `items`. Solo se puede soltar dentro de un elemento con `children`, aunque esté vacío, y nunca dentro de sí mismo. Sin `onMove` no hay asa ni se carga su código.

**Tipos de archivo.** Pon en `icon` un `<FileIcon type="pdf" size={24} />` de `@untitledui/file-icons`: a 16px no se distinguen.

**Visual.** Filas de 32px, `text-sm-semibold` en `text-tertiary`, iconos de 16px; seleccionada `bg-secondary_hover`. Sangría de 24px por nivel con línea `border-secondary`.

**Uso.** Navegación de documentos (Ornatus) o jerarquías de categorías. Más de cuatro niveles es mala señal.

**Movimiento.** Al abrir una carpeta, sus filas se despliegan en 260 ms y la flecha gira. Al cerrarla, al revés. El teclado y los lectores de pantalla no esperan: el árbol cambia al instante y solo se mueve el dibujo. Con movimiento reducido no se anima.

**Teclado.** Al entrar con Tab el foco va a la fila elegida. Las flechas ↑ ↓ mueven el foco sin elegir, → abre y ← cierra (o sube al padre). Clic, Enter o espacio eligen la fila y abren o cierran la carpeta, también si ya estaba elegida. La flecha de una carpeta es un botón que la abre y la cierra sin elegirla.

**Detalles.** Sin `icon`, lo que lleva `children` va con `folder` y los archivos `file-04`. `textValue` en un elemento da el texto para buscar con el teclado cuando `label` no es texto.
