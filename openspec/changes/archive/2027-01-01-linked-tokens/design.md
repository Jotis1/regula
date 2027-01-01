# Design

Se han mirado `packages/tokens` (`generate.ts`, `brand.ts` y sus tests), la guía «Tu marca», la demo de marca de la portada y `COL-001`, `COL-009` y `BRA-003`. No hay pantallas ni componentes nuevos.

## D0. Cada clase lee su variable

`theme.css` usa `@theme inline`, que escribe el valor dentro de la clase: `rounded-lg` sale como `border-radius: 10px`. Las familias, los tamaños con su interlineado, los radios, los desenfoques y los anchos pasan a un `@theme` normal, y la clase sale como `var(--radius-lg)`. Probado en un navegador con Tailwind 4.3.5, con un radio, un tamaño, una familia y una sombra: cambian al ponerlos en `:root`, y sin tocar nada valen lo mismo que hoy.

- **Las sombras van distinto**: en un `@theme` normal, Tailwind sigue escribiendo su valor dentro de la clase. Se quedan en `@theme inline` apuntando a su variable, `--shadow-lg: var(--shadow-lg)`, que vale lo que diga `tokens.css`. A cambio, no se tiñen con una clase como `shadow-red-500`; hay que mirar que nadie lo use.
- Los colores siguen en `@theme inline`, porque ya apuntan a su variable y tienen que cambiar dentro de un `dark-mode`.
- **El espaciado** se cambia con `--spacing`, de Tailwind: es la unidad de la que salen `p-4` o `gap-2`. Ya funciona.
- **Tamaños del componente escritos a mano**, como `text-[28px]` o `rounded-[12px]`: pasan a su token si lo hay. Un radio que está entre dos escalones se calcula desde el más cercano, `calc(var(--radius-xl)-2px)`, y mide lo mismo que hoy. La casilla mediana nunca pasa de 6 px: más redonda parecería un botón de opción. Los de un dibujo, como una maqueta o un marcador de directo, se quedan y dicen por qué (`TYP-003`).
- La receta de `@theme inline` para las letras, que ya está en la guía de tipografía, sigue valiendo.

## D1. Dos capas de color

`tokens.css` declara en `:root` las 22 variables con sus valores de hoy, y cada token que usa uno de esos tonos lo toma de ahí: `--bg-brand-solid: var(--brand-600)`. También dentro de las sombras, como el anillo de foco.

- `generate.ts` cambia cada tono por su variable al escribir el CSS. `tokens.json` no cambia, y un test comprueba que el valor calculado de cada token sigue siendo el mismo.
- `utility-indigo-*` se queda fija: es un color, no la marca. Por eso el cambio mira el nombre del token y no solo su valor.
- El tono más oscuro de la marca, `#1e1a4d`, es `--brand-950`.
- Blanco, negro y las transparencias no cambian con el gris.
- **Solo una parte de la página**: el elemento que cambia las variables lleva también `light-mode` o `dark-mode`, que vuelven a calcular los tokens ahí. Lo usa la demo de la portada.

## D2. El bloque es de la app

El paquete trae los valores por defecto y la guía da un bloque para pegarlo después de los `@import`. Lleva todos los valores de base, unas ochenta líneas agrupadas y con un comentario en cada grupo. Los colores van con su nombre de Tailwind:

```css
:root {
  --brand-50: var(--color-indigo-50);
  /* ... */
  --brand-600: var(--color-indigo-600); /* botones */
  /* ... */
  --gray-950: var(--color-zinc-950);

  --font-body: "Geist", sans-serif;
  --text-sm: 0.875rem;
  --radius-lg: 10px;
  /* ... */
}
```

- **Por qué no es obligatorio**: sin él, una app quedaría sin colores si alguien se lo salta, y `tokens.css` tiene que servir también sin Tailwind. Por eso el paquete guarda sus valores en hexadecimal.
- **Lo que cuesta**: quien lo pega deja de recibir los cambios que haga Regula en esos valores. La guía lo dice, y recomienda dejar solo los que se vayan a cambiar.
- **El bloque se genera de `tokens.json`**, para que la guía no se quede atrás.
- **Los tokens por función** (`--bg-primary`, `--text-secondary`) no van en el bloque: salen de los de base.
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

## D4. Los textos largos

El `typography.css` de Untitled UI pone el color de cada pieza de un texto en una variable, y Jotis cambió ahí el de los puntos y los números. `prose` gana las suyas, con el color de hoy por defecto:

| Variable | Qué pinta | Por defecto |
| --- | --- | --- |
| `--prose-body` | El texto | `--text-tertiary` |
| `--prose-headings` | Los títulos | `--text-primary` |
| `--prose-bold` | La negrita | `--text-secondary` |
| `--prose-links` | Los enlaces | `--text-brand-secondary` |
| `--prose-bullets` | Los puntos de una lista | El del texto |
| `--prose-counters` | Los números de una lista | El del texto |
| `--prose-quotes` y `--prose-quote-borders` | Una cita y su raya | `--text-secondary` y `--border-primary` |
| `--prose-code` | El código | `--text-secondary` |
| `--prose-borders` | Separadores y tablas | `--border-secondary` |

- Se leen como `var(--prose-bullets, ...)`, sin declararlas: así el valor por defecto sigue cambiando con el tema, y se pueden poner en `:root` o solo en un artículo.
- No llevan el nombre `--tw-prose-*` del plugin de Tailwind, porque `prose` no es ese plugin y no tiene todas sus variables.
- Van en la guía de tipografía, no en el bloque de instalación, que solo lleva los valores de base.

## D5. Tonos propios

Quien escribe sus once tonos decide. La guía dice para qué sirve cada zona de la escala (fondos, bordes, botón, texto) y pide mirar tres cosas: blanco sobre `600`, `700` sobre blanco y `300` sobre el fondo oscuro. No se avisa con código: una hoja de estilos no puede.

## D6. `brandCss`

Devuelve un bloque `:root:root` con las once variables. Los pares de contraste que ya comprueban sus tests no cambian.

Descartado: quitarla. Sigue siendo la forma de poner un color que llega de una base de datos.

## D7. La manita, en la base

El `globals.css` de Jotis ponía `cursor: pointer` en los botones. En Regula va clase a clase: `ContextMenu`, `HelpIcon`, `IconTile`, `TokenSwatch` y `loading-button` tienen un `<button>` y no la nombran.

- Una regla en `@layer base` de `styles.css`, para `button`, `summary` y `[role="button"]` que no estén desactivados. Cualquier clase `cursor-*` gana.
- Las clases `cursor-pointer` que ya llevan los componentes se quedan: son unas cien, y quitarlas no cambia nada que se vea.
- Quien prefiera la flecha la cambia con una línea en su hoja.
- **Lo demás de ese fichero no se copia**: ocultar barras, flechas de número o la cruz de búsqueda para toda la app tocaría también lo que la app pinta por su cuenta. En Regula lo resuelve cada componente que lo necesita.
