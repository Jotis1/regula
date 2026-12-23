---
"@jotis-me/react": minor
---

- `DatePicker`: nueva prop `onOpenChange`, para poder cerrar un `open` controlado. Con `range` ya no espera una hora para dejar aplicar.
- Los iconos de línea no pasan de 24 px (`ICN-006`): las miniaturas de archivo de `ActivityFeed`, `Table`, `InlineCTA` y `Message`, y el botón de `VideoPlayer`.
- `Pagination` ajusta la página actual cuando baja el total.
- `FileUpload` aplica `accept` y `multiple` también a los archivos que se sueltan.
- Las celdas `select` de `Table` siguen el valor de su fila cuando cambian las filas.
- `CalendarView` ya no vuelve arriba en cada render.
- `CommandMenu` busca sin distinguir tildes.
- `TagInput` parte por comas lo que se pega.
- `VideoPlayer` y el audio de `Message` dejan el botón en reproducir si el navegador rechaza la reproducción.
- La cuenta atrás de `Banner` ya no da aviso de hidratación.
- Los textos del directo dicen «1 mes», `formatBytes` salta de unidad al redondear y `CodeSnippet` no falla con `tabs` vacío.
