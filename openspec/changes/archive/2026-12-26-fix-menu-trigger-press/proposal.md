## Why

Desde la 0.18.0, un botón encoge un 3 % mientras se pulsa. Si abre un menú, el menú puede tomar su sitio con el botón aún encogido y quedarse desplazado: hasta 1,77 px en el CI, y más en un botón ancho. Además, la prueba «floating panels» falla a veces en WebKit.

## What Changes

- Los botones que abren un panel (los que llevan `aria-expanded`) dejan de encoger al pulsarlos. El resto sigue igual.

El dueño del repo lo aprobó el 2026-12-26.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `component-library`: «Botón que cede al pulsarlo» añade la excepción.

## Impact

`PRESS` en `packages/react/src/internal/motion.ts`, sus tests y un parche de `@jotis-me/react`.
