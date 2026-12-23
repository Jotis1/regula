---
"@jotis-me/react": patch
---

`Table` y `MessageInput` enseñan entero su borde, y `MessageInput` en foco lleva solo uno. `FilterMenu`, `FilterPanel`, `FilterBar` y las celdas `select` de `Table` usan la lista de `Select` en vez de la del navegador: si tus tests buscan un `combobox` ahí, ahora es un botón con su lista. `Banner` y `Pagination` se adaptan al ancho de su contenedor, no al de la ventana, y lo ocupan entero. `LaptopMockup` deja el mismo marco a los dos lados y redondea su pantalla.
