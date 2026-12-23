# Proposal

## Why

El CI de la PR #117 falló en «isla con client:load» del ejemplo de Astro sin que el cambio lo tocara. El test pulsa el botón antes de que React active la isla y el clic se pierde. Se reproduce retrasando el JavaScript: sin esperar falla siempre, y esperando a la isla pasa.

## What Changes

- Los dos tests del ejemplo que pulsan dentro de una isla esperan antes a que esté activa.
- Sin cambios de comportamiento en el ejemplo ni en los paquetes: por eso no lleva specs.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

Ninguna.

## Impact

- `examples/astro/e2e/astro.spec.ts`.
