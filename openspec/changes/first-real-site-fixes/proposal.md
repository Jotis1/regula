# Arreglos de la primera web hecha con la beta

## Why

jotis.me es la primera web real hecha con la 1.0.0-beta.0 por un agente que no conocía Regula. Su informe trae 38 puntos. Estos son los que fallan de verdad, comprobados contra el código.

## What Changes

- **Componentes que se encogen.** En una columna centrada, `Footer`, `HeaderNav`, `JobPostCard` y `BlogPostCard` miden 0 px de ancho, y `Testimonial` y `SubscribeCard`, solo su relleno. Pasan a ocupar todo el ancho.
- **La raya del `Footer`** no sale si no hay nada debajo.
- **`BrowserFrame` admite capturas**, con `src`, `srcDark`, `alt` y `loading`, como los otros marcos. `BKG-003` deja de prohibirlas: recomienda componentes reales y dice qué cuidar si va una captura.
- **`BrowserFrame` sin `url` deja la barra vacía**, en vez de poner «jotis.me». Es un cambio visible para quien no pase `url`.
- **El README de la beta** instala la beta. Hoy trae la 0.31.0.
- **Las comprobaciones de las normas** leen los ficheros con finales de línea de Windows, y funcionan en un repo de una sola app.
- **`STK-005`** dice que un repo sin workspaces no necesita Turbo.

## Capabilities

### Modified Capabilities

- `component-library`: ancho de los componentes con consultas de contenedor, pie sin raya suelta y capturas en `BrowserFrame`.
- `engineering-standards`: `BKG-003` y `STK-005`.
- `package-distribution`: el README dice cómo se instala la versión que describe.
- `standards-compliance`: las comprobaciones, fuera de este repo.

## Impact

- `@jotis-me/react`: sale en la 1.0.0-beta.1, con su changeset.
- Normas, fichas y guía de actualizar, en los dos idiomas.
- `scripts/`: `check-dev.ts` y `check-package-names.ts`.
- Las dos semanas sin cambios que rompen cuentan desde la beta.1.

## Out of scope

- **Publicar las comprobaciones como paquete.** Lo merece, pero en una propuesta aparte.
- **`icon` en `LinkCard` y el difuminado de `ButtonGroup`.** Son mejoras, no fallos.
- **Las frases que faltan en las guías y el buscador.** Van después de las páginas de presentación.
