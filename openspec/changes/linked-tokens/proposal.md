# Cambiar Regula desde tu hoja de estilos

## Why

En otras guías de diseño para React, pegas un bloque en tu hoja de estilos, los componentes tiran de él y, si quieres otro valor, lo cambias ahí. El `theme.css` de Untitled UI, que Jotis usaba antes, funciona así. En Regula no. Medido en un navegador, al cambiar un valor en `:root`:

| Qué se cambia | Hoy |
| --- | --- |
| Un token de color suelto, o `--spacing` | Cambia |
| Un radio, un tamaño de letra, una familia o una sombra | No pasa nada: la clase lleva el valor escrito dentro |
| El color de marca o el gris | Hay que cambiar decenas de tokens, o generar un CSS con `brandCss` |

Jotis pidió el 2027-01-01 que todo se pueda cambiar en un sitio.

## What Changes

- **Todo enlazado**: cada clase lee su variable. Cambiar `--radius-lg`, `--text-sm`, `--font-body` o `--shadow-lg` en la hoja de la app cambia todos los componentes.
- **Variables de marca y de gris**: `--brand-50` a `--brand-950` y `--gray-50` a `--gray-950`. Los tokens de color salen de ellas, en claro y en oscuro.
- **Con los colores de Tailwind**: `--brand-600: var(--color-blue-600)`. Regula deja de apagar la paleta de Tailwind, que es de donde salen sus tonos.
- **Un bloque para tu hoja de estilos**: la guía de instalación da todos los valores de base (marca, gris, letras, tamaños, radios, sombras, espaciado y anchos). Quien no lo pega tiene los mismos.
- **Los textos largos también**: `prose` tiene sus variables, como `--prose-bullets` para los puntos de una lista y `--prose-counters` para sus números. Hoy ese color solo cambia escribiendo CSS contra las etiquetas.
- **La manita en todo lo que se pulsa**: una regla en la base de estilos, también para los botones propios de la app. Tailwind 4 la quitó, y hoy cada componente de Regula la pone a mano, o se la deja.
- **Los componentes dejan de llevar medidas escritas a mano** donde existe un token.
- **`brandCss` se queda** para quien solo tiene un color, o uno por cliente. Devuelve once variables.
- **Nada cambia para quien no toca nada.**

## Capabilities

### Modified Capabilities

- `design-tokens`: todo enlazado, variables de marca y de gris, paleta de Tailwind y `brandCss`.
- `component-library`: variables de `prose`.
- `docs-site`: las guías de instalación, de marca y de tipografía.

## Impact

- `@jotis-me/tokens`: `tokens.css` y `theme.css`. `tokens.json` y el objeto `colors` siguen dando valores sueltos.
- `@jotis-me/react`: las medidas escritas a mano.
- La demo de marca de la portada, que lee lo que devuelve `brandCss`.
- **Las clases de Tailwind como `bg-blue-600` pasan a funcionar.** `COL-001` sigue recomendando los tokens, porque esas clases no cambian con el tema oscuro.
- **Cambios que rompen, pequeños**: una app que ya tenía en `:root` una variable como `--radius-lg`, que no hacía nada, ahora la verá aplicada. Y quien lea por su cuenta el texto de `brandCss` encuentra otras variables.
- `COL-001` y `COL-009` se ajustan después de `standards-that-recommend`, que también toca la segunda.

## Out of scope

- **Copiar en la app el fichero entero**, como hace Untitled UI: son 1.300 líneas que cada app tendría que poner al día a mano.
- **Cambiar los valores de Regula.** Las apps de la suite siguen igual.
- **Un editor de temas en la web.**
