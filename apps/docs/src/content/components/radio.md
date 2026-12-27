---

name: Radio
description: "Botón de opción suelto; normalmente lo usarás dentro de `RadioGroup`."
interactive: false
astroNote: "Sin directiva funciona como campo nativo dentro de un `<form>`. Si necesitas `onChange`, ponlo en una isla `.tsx` con `client:load`."
---

**Cuándo usarlo.** Cuando las opciones no van seguidas, como un radio en cada fila de una tabla. En una lista, `RadioGroup`, que ya trae el título, el error y el nombre del grupo.

**Props.** `name`, `value`, `checked`, `onChange`, `label`, `hint`, `size` y `ref`, que llega al radio para llevarle el foco.

**Por dentro.** Es un `<input type="radio">` nativo: las flechas pasan entre los radios con el mismo `name`.

**Cómo se lee.** Los lectores dicen la etiqueta con su apoyo, pero no qué se está eligiendo: envuelve los radios sueltos en un `FieldGroup` con su título.
