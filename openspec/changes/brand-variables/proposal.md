# Cambiar de color desde la hoja de estilos

## Why

Regula usa los tonos de Tailwind: índigo para la marca y zinc para los grises. Pero cada token lleva su color escrito a mano, así que quien quiere azul en vez de índigo no puede cambiar unas variables en su hoja de estilos. Tiene que instalar `@jotis-me/tokens`, escribir un script y cargar un CSS generado con `brandCss`. Y para los grises no hay ninguna forma escrita. Jotis pidió el 2027-01-01 que funcione como en otras guías de diseño para React: pegas un bloque en tu hoja de estilos, los componentes tiran de él, y ahí lo cambias.

## What Changes

- **Variables de marca y de gris**: `--brand-50` a `--brand-950` y `--gray-50` a `--gray-950`. Los tokens salen de ellas, en claro y en oscuro. Cambiarlas en la hoja de estilos de la app cambia todos los componentes.
- **Un bloque para tu hoja de estilos**: la guía de instalación da las 22 variables con sus valores, para pegarlas y tener a mano dónde se cambia el color. Quien no lo pega tiene los mismos colores.
- **Elegir un color de Tailwind**: la guía «Tu marca» deja escoger marca y gris, y da el bloque listo para copiar.
- **Cualquier otro token se cambia igual**, en el mismo fichero: la guía lo enseña con `--bg-primary`, en claro y en oscuro.
- **`brandCss` se queda** para quien solo tiene un color y quiere que se calculen los demás tonos, o un color por cliente. Devuelve las once variables en vez de un centenar de tokens.
- **Nada cambia para quien no toca nada**: los valores son los mismos.

## Capabilities

### Modified Capabilities

- `design-tokens`: variables de marca y de gris, y lo que devuelve `brandCss`.
- `docs-site`: las guías de instalación y de marca.

## Impact

- `@jotis-me/tokens` y `@jotis-me/react`: `tokens.css` con `var()`. `tokens.json` y el objeto `colors` siguen dando el color en hexadecimal.
- La demo de marca de la portada de la web, que lee lo que devuelve `brandCss`.
- **Cambio que rompe, pequeño**: quien lea por su cuenta el texto de `brandCss` encuentra otras variables. Quien lo carga como CSS no nota nada.
- `COL-009`, que dice cómo se cambia el color, se ajusta después de `standards-that-recommend`, que también la toca.

## Out of scope

- **Los colores de estado** (error, aviso y éxito): cambiarlos confunde, y nadie lo ha pedido.
- **Las apps de la suite siguen en índigo y zinc.**
- **Un editor de temas en la web**: solo se elige un color y un gris de una lista.
