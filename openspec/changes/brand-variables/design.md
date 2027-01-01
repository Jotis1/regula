# Design

Se han mirado `packages/tokens` (`generate.ts`, `brand.ts` y sus tests), la guía «Tu marca», la demo de marca de la portada y `COL-001`, `COL-009` y `BRA-003`. No hay pantallas ni componentes nuevos.

## D1. Dos capas

`tokens.css` declara en `:root` las 22 variables con sus valores de hoy, y cada token que usa uno de esos tonos lo toma de ahí: `--bg-brand-solid: var(--brand-600)`. También dentro de las sombras, como el anillo de foco.

- `generate.ts` cambia cada tono por su variable al escribir el CSS. `tokens.json` no cambia, y un test comprueba que el valor calculado de cada token sigue siendo el mismo.
- `utility-indigo-*` se queda fija: es un color, no la marca. Por eso el cambio mira el nombre del token y no solo su valor.
- El tono más oscuro de la marca, `#1e1a4d`, es `--brand-950`.
- Blanco, negro y las transparencias no cambian con el gris.
- **Solo una parte de la página**: el elemento que cambia las variables lleva también `light-mode` o `dark-mode`, que vuelven a calcular los tokens ahí. Lo usa la demo de la portada.

## D2. El bloque es de la app

El paquete trae los valores por defecto y la guía da el mismo bloque para pegarlo después de los `@import`:

```css
:root {
  --brand-50: #eef2ff;
  /* ... */
  --brand-600: #4f39f6; /* botones */
  /* ... */
  --gray-950: #09090b;
}
```

- **Por qué no es obligatorio**: sin él, una app quedaría sin colores si alguien se lo salta. Con los valores en los dos sitios no se rompe nada, y manda el de la app porque va después.
- **Lo que cuesta**: quien lo pega deja de recibir los cambios que haga Regula en esos tonos. La guía lo dice.
- **Otro token** se cambia en el mismo fichero, en `:root` y en `.dark-mode`. Ya funciona hoy, pero no está escrito.

Descartado: `var(--color-blue-600)`. Regula apaga la paleta de Tailwind para que nadie escriba `bg-blue-600` en un componente (`COL-001`), así que esa variable no existe. Se pegan los valores. Descartado también un fichero por color para importar: son 22 ficheros que mantener, y el color no queda a la vista en la app.

## D3. Los colores de Tailwind

La guía «Tu marca» tiene dos `Select`, marca y gris, y un `CodeSnippet` con el bloque para copiar. Los valores salen de la hoja de Tailwind ya instalada. En el MCP, la guía trae el bloque de blue como ejemplo y dice de dónde salen los demás.

Medido, el texto blanco sobre el tono 600:

| Se lee (4,5:1 o más) | No llega |
| --- | --- |
| red 4,8, blue 5,3, indigo 6,4, violet 5,9, purple 5,5, fuchsia 4,7, pink 4,5, rose 4,5 | orange 3,6, amber 3,2, yellow 2,9, lime 3,1, green 3,2, emerald 3,7, teal 3,7, cyan 3,6, sky 4,0 |

En los nueve que no llegan, el bloque sube un escalón desde el 600: `--brand-600` lleva el 700 de Tailwind, que llega en todos (4,9:1 el que menos). Así quien copia el bloque no acaba con botones que no se leen. Un test mide los pares de `brandCss` en todos los bloques.

## D4. Tonos propios

Quien escribe sus once tonos decide. La guía dice para qué sirve cada zona de la escala (fondos, bordes, botón, texto) y pide mirar tres cosas: blanco sobre `600`, `700` sobre blanco y `300` sobre el fondo oscuro. No se avisa con código: una hoja de estilos no puede.

## D5. `brandCss`

Devuelve un bloque `:root:root` con las once variables. Los pares de contraste que ya comprueban sus tests no cambian.

Descartado: quitarla. Sigue siendo la forma de poner un color que llega de una base de datos.
