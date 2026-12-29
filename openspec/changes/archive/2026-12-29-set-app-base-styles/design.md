# Diseño

## Qué va en el paquete y qué en la app

Va en el paquete lo que es igual en todas las apps y se puede quitar con una línea de CSS. Lo pone la app cuando depende de ella o vive en su HTML.

| Pieza | Quién | Por qué |
| --- | --- | --- |
| Letra, color, fondo, selección, suavizado, controles nativos | Paquete | Igual en todas |
| Los dos `@import` | App | Es la instalación |
| `lang` en `<html>` | App | Depende de su idioma (`LOC-001`) |
| `ThemeScript` en el `<head>` | App | Lleva la clave de cada app, y tiene que ir antes de pintar |
| `SkipLink` y la región principal | App | Va en su HTML (`ACC-003`) |

La norma enlaza a `LOC-001` y `ACC-003`, no las repite.

## Suavizado de letra

`-webkit-font-smoothing: antialiased` y `-moz-osx-font-smoothing: grayscale` en `html`, dentro de `@layer base`. Solo tienen efecto en macOS. Una clase de Tailwind (`subpixel-antialiased`) sigue ganando.

## Controles nativos

`accent-color` con el color de marca. Se nota en una casilla o un control deslizante nativos, que hoy salen en el azul del navegador. Los componentes de Regula dibujan los suyos y no cambian.
