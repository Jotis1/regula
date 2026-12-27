# Un botón de me gusta que se rellena

## Why

`ToggleButton` activo solo cambia el fondo a gris. Va bien para la negrita de un editor. Para un «me gusta», un favorito o un guardado se queda corto: lo que todo el mundo espera es que el icono se rellene y coja color.

## What Changes

- Prop nueva `fill` en `ToggleButton`: `red`, `amber` o `brand`. Al activarlo, el icono se rellena y toma ese color, sin fondo.
- Al activarlo con la persona delante, el icono crece un poco y vuelve. Al quitarlo no hay movimiento, y con el movimiento reducido tampoco.
- Funciona con solo el icono y con texto al lado, que sirve de contador.
- Sin `fill`, todo sigue igual.

## Capabilities

### Modified Capabilities

- `component-library`: el botón con dos estados puede rellenar su icono.

## Impact

- `packages/react`, con changeset menor. No rompe nada.
- La ficha, su ejemplo y sus capturas, y por tanto el MCP.

## Fuera de este cambio

- Un color cualquiera. Con uno libre no se puede asegurar que se vea en claro y en oscuro.
- Las chispas alrededor del corazón. Si algún día hacen falta, serán otra opción.
