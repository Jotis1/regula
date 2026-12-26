# El botón «Guardar» de la portada cabe en su tarjeta mientras carga

## Why

En la portada, la tarjeta de «Cancelar» y «Guardar» tiene un ancho fijo de 232 px. Al pulsar «Guardar» aparece el indicador de carga y el botón crece 24 px. Como la tarjeta no crece, el botón se come el margen y sobresale 3 px por fuera.

## What Changes

- La tarjeta pasa de 232 a 260 px, lo que ocupa la fila cuando el botón carga. Así cabe siempre y la tarjeta no cambia de tamaño a mitad de la animación.
- Se mueve 28 px hacia el centro y baja 16, para no tocar ni el titular ni el borde de la pantalla.
- Una prueba recorre todos los pasos de la portada y falla si algo se sale de su tarjeta, sea la que sea.

El `Button` no se toca: que crezca al cargar es lo previsto.

## Capabilities

### Modified Capabilities

- `docs-site`: nada se sale de su tarjeta en la portada mientras se anima.

## Impact

- `apps/docs/src/components/home/HomeStage.tsx` y su prueba de navegador. Solo cambia la web: sin versión nueva.
