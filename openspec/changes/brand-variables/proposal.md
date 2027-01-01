# Cambiar de color desde la hoja de estilos

## Why

Regula usa los tonos de Tailwind: índigo para la marca y zinc para los grises. Pero cada token lleva su color escrito a mano, así que quien quiere azul en vez de índigo no puede cambiar unas variables en su hoja de estilos. Tiene que instalar `@jotis-me/tokens`, escribir un script y cargar un CSS generado con `brandCss`. Y los grises no se pueden cambiar de ninguna forma. Jotis lo pidió el 2027-01-01.

## What Changes

- **Variables de marca y de gris**: `--brand-50` a `--brand-950` y `--gray-50` a `--gray-950`. Los tokens salen de ellas, en claro y en oscuro. Cambiarlas en la hoja de estilos de la app cambia todos los componentes.
- **Colores de Tailwind ya hechos**: una línea, `@import "@jotis-me/react/brand/blue.css"`, o `gray/slate.css` para los grises.
- **`brandCss` se queda** para quien solo tiene un color y quiere que se calculen los demás tonos, o un color por cliente. Devuelve las once variables en vez de un centenar de tokens.
- **La guía «Tu marca»** empieza por lo fácil: un color de Tailwind, tus tonos y, al final, un solo color.
- **Nada cambia para quien no toca nada**: los valores son los mismos.

## Capabilities

### Modified Capabilities

- `design-tokens`: variables de marca y de gris, colores ya hechos y lo que devuelve `brandCss`.
- `docs-site`: la guía de marca.

## Impact

- `@jotis-me/tokens` y `@jotis-me/react`: ficheros CSS nuevos y `tokens.css` con `var()`. `tokens.json` y el objeto `colors` siguen dando el color en hexadecimal.
- La demo de marca de la portada de la web, que lee lo que devuelve `brandCss`.
- **Cambio que rompe, pequeño**: quien lea por su cuenta el texto de `brandCss` encuentra otras variables. Quien lo carga como CSS no nota nada.
- `COL-009`, que dice cómo se cambia el color, se ajusta después de `standards-that-recommend`, que también la toca.

## Out of scope

- **Los colores de estado** (error, aviso y éxito): cambiarlos confunde, y nadie lo ha pedido.
- **Las apps de la suite siguen en índigo y zinc.**
- **Un editor de temas en la web.**
