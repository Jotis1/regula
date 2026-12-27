---
"@jotis-me/react": minor
---

Las capas caben siempre en la pantalla, y `HelpIcon` se abre al tocarlo.

- `Modal`: nunca es más alto que la ventana. Se desplaza el contenido, con la X y los botones a la vista. Un título largo ya no se mete debajo de la X.
- `Modal` y `Slideout`: los botones que no caben en una fila van uno por línea, con el principal arriba.
- `Modal` y `Slideout`: si el contenido se desplaza, el teclado llega a él también en Safari.
- `HoverCard`: si es más alta que el hueco que tiene, se desplaza por dentro.
- `Tooltip`: nunca es más ancho que la ventana.
- `HelpIcon`: en una pantalla táctil, tocarlo abre su ayuda, y tocar otra vez o fuera la cierra. Su zona para tocar mide 24 px.
