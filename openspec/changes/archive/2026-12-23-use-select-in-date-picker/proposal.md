# Proposal

## Why

Al probar `DatePicker` en la vista previa de la PR #119, los desplegables de mes y año son los del navegador, no los de Regula. Además, la lista de años llega a cien o más opciones y no se puede buscar en ella.

## What Changes

- El mes se elige con la lista de `Select`.
- El año se elige con la versión con buscador de `Select`: se escribe `198` y quedan los años ochenta.
- La lista de `Select` respeta su alto máximo de 288 px. Hoy, con muchas opciones, llena la pantalla.
- Va en la misma PR que `improve-date-picker`, antes de publicar.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `component-library`: requisito «Elegir mes y año en el calendario».

## Impact

- `packages/react`: `DatePicker`, la pieza interna del buscador, tests y el límite de peso de `DatePicker`.
- `apps/docs`: ficha, e2e, capturas de `DatePicker` y límites de peso de las páginas que lo cargan.
- Sin props nuevas en `DatePicker` ni en `Select`.
