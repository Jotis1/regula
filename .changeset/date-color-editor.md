---
"@jotis-me/react": minor
---

Los selectores de fecha y color y el editor de texto caben en un móvil, no pierden lo elegido y solo admiten direcciones seguras.

- `TextEditor`: los enlaces y las imágenes solo se ponen con una dirección segura, y a un dominio le añade `https://`. Lo que se pega se queda con el formato que ofrece el editor, sin letra, tamaño ni colores de origen.
- `TextEditor`: al borrar todo vuelve el texto de ayuda y `onChange` recibe `""`; al pasarse de `maxLength` dice cuántos caracteres sobran; desactivado, tampoco responden la letra y el tamaño; pulsar la etiqueta lleva al texto; la barra es una sola parada de tabulación y dentro se va con las flechas.
- `DatePicker`: el panel cabe en una pantalla de 320 px, con presets o con horas, y dice por qué una fecha no se puede aplicar. Vaciar el formulario devuelve la fecha inicial.
- `DatePicker` con `range`: funcionan `label`, `labelAside`, `hint`, `error`, `required` y `disabled`, que antes se ignoraban. Si ya los pasabas, ahora se ven. El rango se puede quitar, y entonces `onApply` recibe `{ start: null, end: null }`.
- `ColorPicker`: admite colores de tres cifras (`#fff`), Enter no envía el formulario, «Restablecer» vuelve al color inicial y cambiar de pestaña no pierde la imagen ni el degradado.
- `ColorPicker`: `onGradientChange` recibe también la forma, `onImageAdjust` el relleno, y `defaultGradientKind` pone la forma inicial. Solo se admiten imágenes, y la que hay se puede quitar: `onImageChange` recibe `null`.
- `ColorPickerDropdown`: el campo `select` y el panel no se salen de una columna o una pantalla estrechas.
