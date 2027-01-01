# Las partes de una tarjeta

## Why

`Card` salió para la beta siendo solo la caja. Sus partes están repartidas: el título, los botones y el menú de tres puntos en `CardHeader`, que se pasa por la prop `header`, y el pie en `SectionFooter` con `card`, que solo cuenta su ficha. No hay forma de poner una imagen. Y en `size="sm"` el contenido lleva 16px de relleno y la cabecera 24, así que no quedan alineados.

Jotis pidió el 2027-01-01 las partes que faltan, cada una como su propio componente, y que el pie de una tarjeta no sea una opción del pie de una sección.

## What Changes

- **`CardImage`**: la imagen, de borde a borde, con las esquinas de la tarjeta.
- **`CardBody`**: el contenido, con el relleno de la tarjeta.
- **`CardFooter`**: el pie, siempre abajo, aunque las tarjetas de una fila tengan textos de distinto largo.
- **`CardHeader`** va como hijo de `Card` y toma su relleno. Ya tiene título, descripción, botones y el menú de tres puntos.
- **Obsoletas, y se quitan en la 2.0**: `card` en `SectionFooter` y `header` en `Card`. Siguen funcionando igual.
- Una `Card` sin partes se ve como hoy.

## Capabilities

### Modified Capabilities

- `component-library`: las partes de `Card` y las dos props obsoletas.

## Impact

- `@jotis-me/react`: tres componentes nuevos. Nada rompe, es una menor.
- Fichas, ejemplos y banco de pruebas de `Card`, `CardHeader` y `SectionFooter`, y las tres fichas nuevas.
- Las capturas aprobadas de `Card` cambian si su ejemplo enseña las partes. Las de `CardHeader` y `SectionFooter`, no.

## Out of scope

- **La imagen a un lado y una tarjeta que se pliega**, hasta que una web real las pida.
- **Cambiar las tarjetas con nombre propio** (`MetricCard`, `BlogPostCard`...): tienen su diseño en el Figma.
- **Quitar las props obsoletas.**
