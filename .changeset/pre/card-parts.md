---
"@jotis-me/react": minor
---

Las tarjetas se montan por piezas: imagen, cabecera, contenido y pie.

- `Card`: se compone con piezas: `CardImage`, `CardHeader`, `CardBody` y `CardFooter`. Cada una toma el relleno de la tarjeta, en los dos tamaños. Una tarjeta sin piezas se ve igual.
- `CardImage`: una imagen de borde a borde, con las esquinas de la tarjeta.
- `CardBody`: el contenido, cuando hay otras piezas.
- `CardFooter`: el pie, siempre abajo, con algo a la izquierda y las acciones a la derecha.
- `CardHeader`: `divider={false}` quita la línea.
- **Obsoletas hasta la 2.0:** la prop `header` de `Card` (pon `CardHeader` dentro) y la prop `card` de `SectionFooter` (usa `CardFooter`). Siguen funcionando.

**English**

Cards are built from parts: image, header, content and footer.

- `Card`: it is made of parts: `CardImage`, `CardHeader`, `CardBody` and `CardFooter`. Each one takes the padding of the card, in both sizes. A card without parts looks the same.
- `CardImage`: an image from side to side, with the corners of the card.
- `CardBody`: the content, when there are other parts.
- `CardFooter`: the footer, always at the bottom, with something on the left and the actions on the right.
- `CardHeader`: `divider={false}` removes the line.
- **Deprecated until 2.0:** the `header` prop of `Card` (put `CardHeader` inside) and the `card` prop of `SectionFooter` (use `CardFooter`). They still work.
