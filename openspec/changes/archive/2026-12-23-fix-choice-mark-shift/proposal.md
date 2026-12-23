# Proposal

## Why

Al marcar un `Checkbox` o un `Radio` en un bloque normal, la página se mueve: la casilla baja 1 px y el botón de opción 4 px, y cambia el alto de la línea (medido en la 0.15.0). Una app lo evita hoy envolviéndolos en `flex flex-col items-start`. Es el primer punto de la issue #115.

## What Changes

- La marca de `Checkbox` y el punto de `Radio` ocupan siempre su sitio y son transparentes hasta que se marcan.
- Un test de navegador mide `Checkbox`, `Radio` y `Tag` con casilla antes y después de marcarlos.
- Sin cambios en las props ni en el aspecto.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `component-library`: requisito nuevo, marcar una opción no mueve la página.

## Impact

- `packages/react/src/components/Checkbox.tsx` y `Radio.tsx`, con un parche de `@jotis-me/react`.
- `Table` con selección deja de moverse al marcar, sin tocar su código. Su cabecera mide 1 px menos.
- `apps/docs/e2e/`: un test nuevo y la captura aprobada de `Table`, en claro y en oscuro.
- La app que lleva el apaño puede quitarlo cuando actualice; con él puesto también sigue bien.
- Fuera de este cambio: el campo de fecha, que es el segundo punto de la issue. La issue sigue abierta hasta entonces.
