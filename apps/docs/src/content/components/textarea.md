---

name: Textarea
description: "Campo de texto multilínea con la misma etiqueta, pista y estados que `Input`."
interactive: false
astroNote: "Sin directiva funciona como campo nativo dentro de un `<form>`. Si necesitas `onChange`, ponlo en una isla `.tsx` con `client:load`."
---

**Cuándo usarlo.** Texto libre de más de una línea: notas, descripciones, mensajes. Para un dato corto, `Input`; para texto con formato, `TextEditor`.

**Visual.** Altura mínima 104px (86 en `sm`), redimensionable en vertical.

**Teclado.** Intro escribe una línea nueva y Tab sale del campo.

**Cómo se lee.** Los lectores de pantalla dicen la etiqueta y, detrás, la pista o el error que la sustituye.

**Etiquetas.** Un campo de etiquetas de varias líneas es [`TagInput`](/components/tag-input/) con `multiline`.
