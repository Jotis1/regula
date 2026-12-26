# Proposal

## Why

El editor de texto usa botones que se quedan pulsados, como negrita, pero están hechos dentro de él y no se pueden usar fuera. Y `ButtonGroup` solo deja elegir una opción, así que no sirve para negrita y cursiva a la vez.

## What Changes

- `ToggleButton`: un botón que se queda pulsado, con texto, con icono o solo con icono.
- `ButtonGroup`: `selection="multiple"` deja marcar varias opciones. Sin ella, todo sigue igual.
- `TextEditor` usa `ToggleButton` en su barra.
- La norma `CMP-008` («Cada elección, con su control») dice cuándo va cada uno: `Toggle`, `ToggleButton` o `ButtonGroup`.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `component-library`: `ToggleButton` y la elección múltiple.
- `engineering-standards`: la ampliación de `CMP-008`.

## Impact

`@jotis-me/react` y la guía. No rompe nada: `ButtonGroup` conserva su API de siempre.
