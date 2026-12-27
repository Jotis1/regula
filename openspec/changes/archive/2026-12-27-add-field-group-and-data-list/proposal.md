# Proposal

## Why

Dos piezas se repiten hechas a mano. Iter y Scaena han escrito cinco grupos de campos con título. La web de Regula tiene siete listas de nombre y valor. Además, Iter se hizo su propia página de error porque el título de `EmptyState` es siempre de nivel 3.

## What Changes

- `FieldGroup`: varios campos o casillas bajo un título común, con pista y error del grupo.
- `DataList`: pares de nombre y valor, como «Plan: Pro».
- `EmptyState`: `headingLevel`, para usarlo como página entera.
- La web de Regula usa `DataList` donde hoy lo hace a mano.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `component-library`: las dos piezas nuevas y la prop de `EmptyState`.

## Impact

`@jotis-me/react` y la web. No rompe nada. Iter y Scaena pueden adoptarlas cuando actualicen.
