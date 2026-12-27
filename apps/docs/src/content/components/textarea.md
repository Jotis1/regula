---

name: Textarea
description: "Campo de texto multilínea con la misma etiqueta, pista y estados que `Input`."
interactive: false
astroNote: "Sin directiva funciona como campo nativo dentro de un `<form>`. Si necesitas `onChange`, ponlo en una isla `.tsx` con `client:load`."
---

**Cuándo usarlo.** Texto libre de más de una línea: notas, descripciones, mensajes. Para un dato corto, `Input`; para texto con formato, `TextEditor`.

**Props.** `label`, `labelAside` (nodo a la derecha de la etiqueta, fuera del `<label>`, como en `Input`), `hint`, `error`, `rows` (4 por defecto), `size` (`md` por defecto - `sm`: texto de 14 px, pista de 12 y caja más baja, como el Figma) y los atributos de `<textarea>`. Altura mínima 104px (86 en `sm`), redimensionable en vertical. `ref` llega al campo, para llevarle el foco.

**Teclado.** Intro escribe una línea nueva y Tab sale del campo.

**Cómo se lee.** Los lectores de pantalla dicen la etiqueta y, detrás, la pista o el error que la sustituye.

**Etiquetas.** Con `tags` (controlado, con `onTagsChange`) o `defaultTags`, el campo pasa a ser de etiquetas de varias líneas, como `TagInput`: Enter o coma convierten lo escrito en etiqueta, sin repetidas ni vacías, y Retroceso con el campo vacío quita la última. `tagPlacement` pone las etiquetas `inside` (delante del texto, dentro de la caja de 104px, que se enfoca con un clic) u `outside` (debajo). Ya no hay texto libre: `rows`, `value` y `defaultValue` no se usan. `placeholder` y `name` (envía un campo por etiqueta) pasan al campo.
