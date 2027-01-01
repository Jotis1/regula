# Design

Se han mirado `packages/tokens` (`generate.ts`, `brand.ts` y sus tests), la guía «Tu marca», la demo de marca de la portada y `COL-001`, `COL-009` y `BRA-003`. No hay pantallas ni componentes nuevos.

## D1. Dos capas

`tokens.css` declara en `:root` las 22 variables con sus valores de hoy, y cada token que usa uno de esos tonos lo toma de ahí: `--bg-brand-solid: var(--brand-600)`. También dentro de las sombras, como el anillo de foco.

- `generate.ts` cambia cada tono por su variable al escribir el CSS. `tokens.json` no cambia, y un test comprueba que el valor calculado de cada token sigue siendo el mismo.
- `utility-indigo-*` se queda fija: es un color, no la marca. Por eso el cambio mira el nombre del token y no solo su valor.
- El tono más oscuro de la marca, `#1e1a4d`, es `--brand-950`.
- Blanco, negro y las transparencias no cambian con el gris.
- **Solo una parte de la página**: el elemento que cambia las variables lleva también `light-mode` o `dark-mode`, que vuelven a calcular los tokens ahí. Lo usa la demo de la portada.

## D2. Por qué no `var(--color-blue-600)`

Regula apaga la paleta de Tailwind a propósito, para que nadie escriba `bg-blue-600` en un componente (`COL-001`). Esa variable no existe en una app con Regula. Encenderla abriría esa puerta a todos. Por eso los colores de Tailwind vienen en ficheros, uno por color, con solo las once variables.

## D3. Colores ya hechos

Un fichero por color, generado de la hoja de Tailwind que ya está instalada para construir: los diecisiete de color en `brand/` y los cinco grises (slate, gray, zinc, neutral y stone) en `gray/`. Salen en `@jotis-me/tokens` y también en `@jotis-me/react`, para no instalar nada más.

Medido, el texto blanco sobre el tono 600:

| Se lee (4,5:1 o más) | No llega |
| --- | --- |
| red 4,8, blue 5,3, indigo 6,4, violet 5,9, purple 5,5, fuchsia 4,7, pink 4,5, rose 4,5 | orange 3,6, amber 3,2, yellow 2,9, lime 3,1, green 3,2, emerald 3,7, teal 3,7, cyan 3,6, sky 4,0 |

En los nueve que no llegan, el fichero sube un escalón desde el 600: el botón usa el 700 de Tailwind, que llega en todos (4,9:1 el que menos). Así quien copia una línea no acaba con botones que no se leen. Un test mide los pares de `brandCss` en todos los ficheros.

## D4. Tonos propios

Quien escribe sus once tonos decide. La guía dice para qué sirve cada zona de la escala (fondos, bordes, botón, texto) y pide mirar tres cosas: blanco sobre `600`, `700` sobre blanco y `300` sobre el fondo oscuro. No se avisa con código: una hoja de estilos no puede.

## D5. `brandCss`

Devuelve un bloque `:root:root` con las once variables. Los pares de contraste que ya comprueban sus tests no cambian.

Descartado: quitarla. Sigue siendo la forma de poner un color que llega de una base de datos.
