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

El paquete trae los valores por defecto y la guía da un bloque para pegarlo después de los `@import`, con los colores de Tailwind por su nombre:

```css
:root {
  --brand-50: var(--color-indigo-50);
  /* ... */
  --brand-600: var(--color-indigo-600); /* botones */
  /* ... */
  --gray-950: var(--color-zinc-950);
}
```

- **Por qué no es obligatorio**: sin él, una app quedaría sin colores si alguien se lo salta, y `tokens.css` tiene que servir también sin Tailwind. Por eso el paquete guarda sus valores en hexadecimal.
- **Lo que cuesta**: quien lo pega deja de recibir los cambios que haga Regula en esos tonos. La guía lo dice.
- **Otro token** se cambia en el mismo fichero, en `:root` y en `.dark-mode`. Ya funciona hoy, pero no está escrito.

## D3. La paleta de Tailwind, encendida

Hoy `theme.css` lleva `--color-*: initial`, que borra la paleta: `var(--color-blue-600)` no existe en una app con Regula. Se quita esa línea (idea de Jotis, 2027-01-01). Probado con Tailwind 4.3.5:

- Las variables del bloque salen en el CSS, y solo las que se usan: 14 tonos suman unos 700 bytes. Sin el bloque, el CSS mide lo mismo que hoy.
- `bg-brand-solid` y las demás clases de Regula no cambian.
- `bg-blue-600` pasa a existir. Antes, un agente que la escribía no veía nada y se daba cuenta; ahora ve un azul que no cambia en oscuro. Lo dicen `COL-001` y la guía, y en este repo `check:dev` falla si la web o el paquete usan una clase de la paleta.

Descartado: dejar la paleta apagada y pegar los valores a mano. Protege más, pero obliga a copiar 22 códigos para algo que Tailwind ya tiene con nombre.

Medido, el texto blanco sobre el tono 600:

| Se lee (4,5:1 o más) | No llega |
| --- | --- |
| red 4,8, blue 5,3, indigo 6,4, violet 5,9, purple 5,5, fuchsia 4,7, pink 4,5, rose 4,5 | orange 3,6, amber 3,2, yellow 2,9, lime 3,1, green 3,2, emerald 3,7, teal 3,7, cyan 3,6, sky 4,0 |

Con los nueve que no llegan, la guía dice que se suba un escalón desde el 600: `--brand-600: var(--color-orange-700)`, y así los siguientes. El 700 llega en todos, con 4,9:1 el que menos.

## D4. Tonos propios

Quien escribe sus once tonos decide. La guía dice para qué sirve cada zona de la escala (fondos, bordes, botón, texto) y pide mirar tres cosas: blanco sobre `600`, `700` sobre blanco y `300` sobre el fondo oscuro. No se avisa con código: una hoja de estilos no puede.

## D5. `brandCss`

Devuelve un bloque `:root:root` con las once variables. Los pares de contraste que ya comprueban sus tests no cambian.

Descartado: quitarla. Sigue siendo la forma de poner un color que llega de una base de datos.
