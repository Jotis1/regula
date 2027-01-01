---
"@jotis-me/react": minor
---

`BrowserFrame` admite capturas, y ningún componente se queda sin ancho en una columna centrada.

- `BrowserFrame`: `src`, `srcDark`, `alt` y `loading`, como los demás marcos. La captura ocupa todo el ancho y conserva su proporción; con `height`, se ve desde arriba y se recorta por abajo.
- `Accordion`, `BarChart`, `BlogPostCard`, `BrowserFrame`, `Footer`, `HeaderNav`, `JobPostCard`, `LineChart`, `SubscribeCard`, `TeamMemberCard` y `Testimonial`: ocupan todo el ancho que tienen, también dentro de un padre con `items-center` o de una fila. Algunos se quedaban en 0 px. Con `className="w-80"` miden eso. Si les pones margen a los lados, añade `w-auto` o pásalo a su padre.
- `Footer`: sin nada que poner en la franja de abajo, ya no salen ni la franja ni su raya.

**English**

`BrowserFrame` accepts screenshots, and no component is left without a width in a centred column.

- `BrowserFrame`: `src`, `srcDark`, `alt` and `loading`, like the other frames. The screenshot takes the whole width and keeps its proportions; with `height`, it is seen from the top and cut at the bottom.
- `Accordion`, `BarChart`, `BlogPostCard`, `BrowserFrame`, `Footer`, `HeaderNav`, `JobPostCard`, `LineChart`, `SubscribeCard`, `TeamMemberCard` and `Testimonial`: they take all the width they have, also inside a parent with `items-center` or in a row. Some were left at 0 px. With `className="w-80"` they measure that. If you give them side margins, add `w-auto` or move the margin to their parent.
- `Footer`: with nothing for the bottom, neither the bottom nor its line shows any more.
