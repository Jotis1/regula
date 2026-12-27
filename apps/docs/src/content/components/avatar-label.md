---

name: AvatarLabel
description: "Avatar con nombre y una línea de apoyo (correo, rol), para cabeceras de menú, filas de tabla y la ficha de usuario del sidebar."
interactive: false
---

**Props.** Las de `Avatar` más `name` y `supporting`. `size` cambia el avatar y el texto, como el Figma: `sm` (avatar de 32, nombre `text-sm-semibold`, apoyo `text-xs`), `md` (por defecto: avatar de 40, `text-sm` en las dos líneas) y `lg` (avatar de 48, `text-md` en las dos). El resto de tamaños de `Avatar` llevan el texto de `md`. Nombre en `text-primary`; apoyo en `text-tertiary`. Un nombre o un correo que no cabe pasa de línea.
