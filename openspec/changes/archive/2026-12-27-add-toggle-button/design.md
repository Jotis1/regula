# Design

## Decisions

### D1. El nombre

`Toggle` ya es el interruptor. El nuevo se llama `ToggleButton`, como en React Aria, sobre el que se hace.

### D2. Props de `ToggleButton`

`selected`, `defaultSelected`, `onChange(selected)`, `iconLeading`, `iconOnly` con `label` obligatorio, `size` (`sm` y `md`), `hierarchy` (`secondary` y `tertiary`, sin fondo, para barras) y `disabled`. Pulsado lleva `aria-pressed` y el mismo fondo que un elegido de `ButtonGroup`. El nombre no cambia al pulsarlo: «Negrita» es siempre «Negrita», y el estado lo dice `aria-pressed`.

### D3. `ButtonGroup` con varias

Con `selection="multiple"`, `value`, `defaultValue` y `onChange` son una lista. TypeScript avisa si se mezclan los dos modos. El fondo que se desliza de una opción a otra solo existe al elegir una; con varias, cada fondo aparece con un fundido.

### D4. `TextEditor`

Conserva su tamaño y que el área no pierda la selección al pulsar un botón. Solo cambia de dónde salen los botones.
