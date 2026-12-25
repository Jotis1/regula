---
"@jotis-me/react": patch
---

Los componentes ya no se fían de textos que puede haber escrito otra persona:

- `CodeSnippet`: un comentario o una cadena sin cerrar deja de bloquear la página. Se colorea hasta el final, como en un editor.
- Gráficas y `ChartLegend`: el `color` de una serie solo puede ser un color. Si trae `;`, llaves o `url(`, se usa el de la paleta.
- `BarChart` y `LineChart`: unos datos casi cero ya no rompen la escala.
- `VideoPlayer`: el póster sin `src` se pinta como imagen y no puede añadir estilos.
- `SubscribeCard`: si se envía antes de que cargue JavaScript, el correo no acaba en la dirección de la página.
- `StreamEvents` y `StreamAlert`: un tipo de evento desconocido usa el icono y el texto de reserva.
