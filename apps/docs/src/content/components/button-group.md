---

name: ButtonGroup
description: "Grupo segmentado de botones secundarios unidos, para elegir una opción entre pocas (periodos, vistas) o marcar varias."
interactive: true
---

**Props.** `items` [{`value`, `label`, `icon`?, `dot`?, `iconOnly`?, `disabled`?}], `size` (`md` 40px - `sm` 36px), `selection` (`single` por defecto - `multiple`), `value` / `defaultValue`, `onChange(value)`, `disabled` (el grupo entero), `aria-label`. `iconOnly` enseña solo el icono y exige `label`, que es su nombre accesible. `dot` pone un punto de estado delante. El elegido lleva `aria-pressed` y fondo `bg-secondary_hover`.

**Cuándo.** De 2 a 5 opciones cortas que cambian lo que se ve en la misma pantalla. Para navegar entre secciones usa `Tabs`.

**Si no cabe.** El grupo se queda en el ancho de su caja y las opciones se desplazan por dentro. Con el teclado, la enfocada se pone a la vista.

**Varias.** Con `selection="multiple"` cada opción se marca y se desmarca sola, como negrita y cursiva. `value`, `defaultValue` y `onChange` son entonces una lista, en el orden de `items`. Para un solo botón que se queda pulsado, `ToggleButton`.

**Movimiento.** El fondo de la opción elegida se desliza desde la anterior en 200 ms. Con varias, cada fondo aparece con un fundido.
