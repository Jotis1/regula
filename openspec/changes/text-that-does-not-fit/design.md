# Diseño

**D1. El orden.** Se pasa al siguiente paso solo si el anterior no basta.

| Paso | Qué se hace | Cómo, en CSS |
| --- | --- | --- |
| 1 | Otra línea, entre palabras | El comportamiento de serie, sin `whitespace-nowrap` |
| 2 | La palabra que no cabe se parte con guion | `hyphens-auto`, con el idioma en `lang` (`LOC-001`), y `wrap-break-word` por si el navegador no sabe partirla |
| 3 | Se corta con «…» | `line-clamp-2` o `truncate`, y el texto entero en otro sitio |

**D2. Un texto nunca se corta en seco.** Donde solo cabe una línea, como en una celda de tabla, se corta con «…», y entero se puede leer en otro sitio. La norma no baja el listón por lo que ya hay: el componente que no la cumpla se arregla.

**D3. El texto entero se lee sin ratón.** Vale el detalle que se abre al pulsar, una burbuja que también sale con el teclado y con el dedo, o el título de la página a la que lleva. No vale solo el atributo `title`: no sale en un móvil.

**D4. Lo que no lleva guion.** En una cifra, un correo, un enlace o un código, un guion parece parte del dato. Una cifra no se parte ni se corta: se reduce o pasa entera a otra línea. Un enlace o un código largo se parte sin guion (`break-all`).

**D5. Dónde va.** En tipografía y no en localización: también pasa con un solo idioma. `LOC-006` se queda como está.

**D6. Deslizar no es perseguir.** Lo que va pegado al puntero (lo que se arrastra, una lupa) siempre llega tarde si se anima. Una fila o un punto es un sitio fijo: el fondo y la burbuja pueden ir de uno a otro. Dos condiciones: 160 ms como mucho, y qué se elige y qué valor se lee cambia al momento.

**D7. Nivel DEBERÍA para `TYP-008`**, como `LOC-006`. `STA-006` se queda en DEBERÍA. Las dos se comprueban en la revisión.
