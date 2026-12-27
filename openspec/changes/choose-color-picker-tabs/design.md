# Diseño

**D1. Una lista y no tres booleanos.** `tabs={["gradient"]}` dice qué hay. Con `noImage` y `noGradient` habría que imaginar lo que queda, y se podrían quitar todas.

**D2. `type` sigue diciendo cuál se abre primero.** Si `type` no está en la lista, se abre la primera. Así `ColorPickerDropdown`, que siempre usa `solid`, funciona también con solo el degradado.

**D3. Una lista vacía cuenta como no ponerla.** Un panel sin nada no le sirve a nadie.

**D4. Con una sola pestaña, el botón de cerrar tiene su propia fila.** Hoy se apoya en la de las pestañas, y sin ella taparía el contenido.
