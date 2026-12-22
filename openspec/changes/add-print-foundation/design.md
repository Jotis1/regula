# Design

## Decisions

### D1. Los tamaños salen de la escala que ya hay

1px son 0,75 pt, así que la tabla de puntos es la escala tipográfica convertida. Una escala propia para papel serían otros números que mantener y no se leería mejor: `text-sm` da 10,5 pt, un tamaño normal de documento.

### D2. La receta está probada

El código de `@react-pdf/renderer` se ha ejecutado con la versión 4.9.2 antes de escribirlo. De ahí salen dos avisos: no lee WOFF2 variables, y `lineHeight` en `Page` hace desaparecer los textos con `render`, como el número de página.

### D3. Al final de la lista

Va detrás de «Marca» para no cambiar el orden de los fundamentos que ya hay.

## Risks / Trade-offs

- **La receta puede envejecer** con versiones nuevas de `@react-pdf/renderer`. Por eso dice en qué versión se vio el fallo. No se añade la librería al repo solo para probarla.
