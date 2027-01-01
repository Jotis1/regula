# Design

Se han mirado `Card`, `CardHeader`, `SectionFooter`, `BlogPostCard` y sus fichas, y los requisitos «Tarjeta genérica» y «Cabecera dentro de una tarjeta redondeada».

```tsx
<Card>
	<CardImage><img src="/sala.webp" alt="Sala con una mesa larga" /></CardImage>
	<CardHeader title="Sala grande" description="Hasta 12 personas" menu={<Dropdown … />} />
	<CardBody>Libre hasta las 18:00</CardBody>
	<CardFooter actions={<Button>Reservar</Button>} />
</Card>
```

## D1. Piezas, no props

Cada parte es un componente con sus opciones (idea de Jotis). `CardHeader` ya lo era. Con todo en `Card`, sus props serían las de cuatro piezas juntas, y el orden quedaría fijo.

Descartado: una prop `type` que diga qué parte es. Cada valor admitiría props distintas.

## D2. El relleno lo manda la tarjeta

`Card` pone su relleno en una variable CSS, y cada parte la lee. Así `sm` y `md` alinean todas las partes.

- No con un contexto de React: en una página `.astro`, los hijos de `Card` se pintan aparte y el contexto no les llega.
- Cuando hay partes, la raíz no lleva relleno. Lo decide el CSS, mirando si tiene una parte como hijo directo. Sin partes, todo sigue como hoy.
- Fuera de una `Card`, `CardHeader` conserva sus 24px.

## D3. Cada parte

- **`CardImage`**: recibe la imagen como hijo, también la de `next/image` o `astro:assets`, y la recorta para llenar su hueco, de 16:9 si no se dice otra cosa. Lleva arriba el radio interior de la tarjeta, así que no hace falta `overflow-hidden`, que cortaría el foco y los menús. También puede ir entre otras partes, sin esquinas.
- **`CardBody`**: crece para llenar el alto, y eso lleva el pie abajo. Junto a una cabecera con línea conserva todo su relleno.
- **`CardFooter`**: `start` y `actions`, como `SectionFooter`, o hijos. Los botones bajan a otra fila si no caben.
- **Líneas**: las del Figma, debajo de la cabecera y encima del pie. `divider={false}` las quita en cada pieza.

## D4. Lo obsoleto

`card` y `header` se marcan con `@deprecated` y lo que las sustituye, para que el editor las tache. La ficha deja de enseñarlas. Pintan lo mismo hasta la 2.0.
