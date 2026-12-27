---
"@jotis-me/react": minor
---

Los avisos se ven también sobre un modal, se pueden cambiar en pantalla y caben con textos largos.

- `ToastProvider`: los avisos salen por encima de `Modal` y `Slideout`, y cerrarlos no cierra la capa.
- `useToast`: `update(id, props)` cambia un aviso que está en pantalla. Uno con `progress` menor que 100 no se cierra solo. Si imitas `ToastApi` en tus tests, añade `update`.
- `ToastProvider`: al cerrar un aviso con el teclado, el foco pasa al siguiente o vuelve a donde estaba. Si la pila no cabe en la ventana, se desplaza.
- `Alert`, `Notification`, `Banner` y `EmptyState`: los botones que no caben pasan de línea, y una palabra larga se parte sin meterse debajo de la X.
- `EmptyState`: las cabeceras de usuarios e integraciones se encogen al hueco que hay, y las rejillas no desplazan la página en el móvil.
- `ProgressBar`: enseña y anuncia el porcentaje sin decimales, y su burbuja no se sale por los lados.
- `ProgressCircle`: una etiqueta larga pasa de línea dentro del anillo.
