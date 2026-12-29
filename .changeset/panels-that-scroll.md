---
"@jotis-me/react": patch
---

Arreglos que ha encontrado la nueva batería de tests, que mira todos los componentes a la vez.

- Los iconos ya no se aplastan cuando el texto de al lado no cabe.
- Los paneles de `ColorPickerDropdown` y `FilterMenu` se desplazan por dentro en una ventana baja. Antes, sus últimos botones quedaban fuera de la pantalla.
- El contador de `TextEditor` ya no cambia de número al cargar la página: el servidor cuenta los saltos entre párrafos, como el navegador.
- Marcar un `Tag` con casilla ya no mueve la línea en la que está.
