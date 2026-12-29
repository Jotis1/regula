# Elegir el tema, desde el paquete

## Why

Regula trae los dos temas, pero no cómo elegirlos. La web tiene ese código y no lo publica: Iter lo copió y lo mantiene aparte. Cada app nueva de la suite tendría que copiarlo otra vez, con sus detalles: que la página no parpadee al cargar y que siga al sistema si no se ha elegido nada.

## What Changes

- Entrada nueva `@jotis-me/react/theme`:
  - **`ThemeScript`**: pone el tema antes de que se pinte la página. Admite `nonce`, para las apps con una política de seguridad estricta.
  - **`useTheme()`**: dice la elección (`system`, `light` o `dark`) y la cambia. La recuerda, y las demás pestañas también cambian.
- La web de Regula usa esta entrada si su política de seguridad lo permite, y borra su copia.
- La página de instalación explica cómo ponerlo en Next y en Astro.

## Capabilities

### Modified Capabilities

- `component-library`: la entrada `theme`.

## Impact

- `packages/react`, con changeset menor. Sin dependencias.
- Quien no la importe no paga nada.
- Al pasarse, Iter tiene que convertir lo guardado (`iter-tema`, con «claro» y «oscuro»), o cada persona tendría que elegir otra vez.

## Fuera de este cambio

- Un selector de tema ya hecho: `Dropdown` o `ButtonGroup` sirven, y cada app lo pone en un sitio.
