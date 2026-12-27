---
"@jotis-me/react": minor
---

La app puede poner la fecha y el color cuando quiera, y el desplegable de color va en un formulario.

- `DatePicker`: `value` pone la fecha o el rango desde la app, y `{ start: null }` lo vacía. `ref` da el campo o el botón, para enfocarlo.
- `DatePicker` con `times`: si la fecha inicial trae una hora de la lista, sale elegida sin pasar `time`.
- `ColorPicker`: `value` y `alpha` ponen el color y la opacidad desde la app, sin perder el tono al pasar por un gris.
- `ColorPickerDropdown`: `name` envía el color en un formulario, `disabled` lo desactiva y el panel abierto sigue a `value`.
