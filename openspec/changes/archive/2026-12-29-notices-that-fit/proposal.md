# Avisos que se ven y caben

## Why

En el repaso del grupo Avisos y carga han salido fallos con textos largos y en el móvil. El peor: un aviso lanzado con `useToast` mientras hay un `Modal` abierto queda detrás del fondo borroso, y un lector de pantalla tampoco lo encuentra. Es lo normal al guardar desde un modal. Además, un aviso con barra de progreso no puede avanzar, porque nada permite cambiarlo después de lanzarlo.

## What Changes

- `ToastProvider`: los avisos salen por encima de `Modal` y `Slideout`, y se cierran sin cerrar la capa.
- `ToastProvider`: al cerrar un aviso con el teclado, el foco pasa al aviso siguiente o vuelve a donde estaba.
- `ToastProvider`: si los avisos no caben en la pantalla, la pila se desplaza.
- `useToast`: `update(id, props)` cambia un aviso que está en pantalla.
- `Alert`, `Notification` y `Banner`: los botones que no caben pasan de línea.
- `Alert`, `Notification`, `Banner` y `EmptyState`: una palabra larga se parte y no se mete debajo de la X.
- `Banner` con `slim`: deja sitio a la X también con botones.
- `ProgressBar`: el porcentaje se enseña redondeado, y la burbuja no se sale por los lados.
- `ProgressCircle`: una etiqueta larga pasa de línea dentro del anillo.
- `EmptyState`: las cabeceras anchas se encogen al hueco que hay.

## Capabilities

### Modified Capabilities

- `component-library`: `Alert`, `Notification`, `ToastProvider`, `Banner`, `EmptyState`, `ProgressBar` y `ProgressCircle`.

## Impact

- `@jotis-me/react`: changeset `minor`, por `update`. No se quita ni se cambia ninguna prop.
- Quien imite `ToastApi` en sus tests tendrá que añadir `update`.
- `apps/docs`: fichas, un ejemplo de aviso con progreso y tests de navegador.

## Fuera de este cambio

- Progreso sin valor conocido en `ProgressBar`: para eso está `Spinner`.
- Una cola de espera para el sexto aviso: sigue saliendo el más antiguo.
- `Spinner` y `Skeleton`: no se ha visto nada que cambiar.
