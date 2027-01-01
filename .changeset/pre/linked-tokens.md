---
"@jotis-me/tokens": major
"@jotis-me/react": major
---

**Cambio que rompe:** todos los valores de Regula se cambian desde la hoja de estilos de tu app. Una variable como `--radius-lg` o `--text-sm` en tu `:root`, que antes no hacía nada, ahora se aplica: quítala si no la quieres. Y si lees por tu cuenta el texto que devuelve `brandCss`, ahora trae las once variables `--brand-*` y no los tokens.

- Letras, tamaños, radios, sombras, desenfoques y anchos: cada clase lee su variable. El bloque con todos los valores está en la [guía de instalación](https://regula.jotis.me/start/install/).
- `--brand-50` a `--brand-950` y `--gray-50` a `--gray-950`: los tokens de marca y de gris salen de ellas, en claro y en oscuro. Admiten los colores de Tailwind: `--brand-600: var(--color-blue-600)`.
- La paleta de Tailwind vuelve a existir. Una clase como `bg-blue-600` pinta, pero no cambia en oscuro: usa los tokens.
- `brandCss`: devuelve solo las once variables. Se usa igual.
- `prose`: los colores de un texto largo se cambian con `--prose-bullets`, `--prose-counters`, `--prose-links` y otras siete.
- Botones: todos llevan el cursor de la mano, también los que escribe la app, salvo los desactivados.

**English**

**Breaking change:** every value of Regula is changed from your app's style sheet. A variable such as `--radius-lg` or `--text-sm` in your `:root`, which did nothing before, now applies: remove it if you do not want it. And if you read the text `brandCss` returns on your own, it now has the eleven `--brand-*` variables and not the tokens.

- Typefaces, sizes, radii, shadows, blurs and widths: each class reads its variable. The block with every value is in the [install guide](https://regula.jotis.me/start/install/).
- `--brand-50` to `--brand-950` and `--gray-50` to `--gray-950`: the brand and gray tokens come from them, in light and in dark. They take Tailwind's colors: `--brand-600: var(--color-blue-600)`.
- Tailwind's palette exists again. A class such as `bg-blue-600` paints, but does not change in dark: use the tokens.
- `brandCss`: returns only the eleven variables. It is used the same way.
- `prose`: the colors of a long text are changed with `--prose-bullets`, `--prose-counters`, `--prose-links` and seven more.
- Buttons: all of them have the hand cursor, also the ones the app writes, except the disabled ones.
