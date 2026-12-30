---

name: Avatar
description: "Foto o iniciales de una persona en círculo, de 24 a 64px."
interactive: false
---

**Foto que no carga.** Se ven las `initials` o, sin ellas, el icono de usuario, con el mismo nombre accesible: pasa siempre las dos cosas. Lo hace el navegador, así que en Astro necesita una isla.

**Iniciales.** Se ven las dos primeras letras. Un «+3» se escribe entero.

**Notas.** El fondo de iniciales es `avatar-styles-bg-neutral` con texto `bg-secondary-solid` (#52525c, fijo en ambos temas porque el fondo también lo es); borde interior de 0,5px al 16% negro para que la foto no se funda con el fondo.

**Insignias.** Van en la esquina, en el sitio del punto de estado (si pasas `status` y `badge`, se pinta la insignia), y miden de 10 a 20px según el tamaño, sobresaliendo 2px, como el Figma. `verified` es el sello `utility-blue-500` con tick; `count` escribe el número en blanco sobre `fg-error-secondary` (desde 100, «99+»; con 0 no hay insignia); `company` recibe la URL de una imagen o un nodo, como un logo de `@jotis-me/assets/logos`. Cada una se anuncia a los lectores: «Verificado», «8 notificaciones» o lo que diga `labels.badge` (el logo sin `labels.badge` es decorativo). En `xs` el número del contador mide 6px: úsalo desde `sm` si tiene que leerse.
