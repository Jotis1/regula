---

name: FieldGroup
description: "Varios campos o casillas bajo un mismo título, con la pista y el error del grupo."
interactive: true
astroNote: "Con campos nativos dentro (`Input`, `Checkbox`) funciona sin directiva en un `<form>`."
---

**Cuándo.** Cuando varios campos responden a una sola pregunta: los días que abres, los avisos que quieres, una dirección. Para titular una parte de la página usa `SectionHeader`.

**Pista.** Va entre el título y los campos: se lee antes de rellenarlos.

**Errores.** El error es del grupo entero («Elige al menos uno»). Sale debajo de los campos y no quita la pista. El de un solo campo va en ese campo. El componente no valida: el error se lo das tú.

**Deshabilitado.** `disabled` apaga todos los campos nativos de dentro: no se pueden usar ni se envían.

**Accesibilidad.** Es un `<fieldset>` con su `<legend>`: un lector de pantalla dice el título al entrar en el grupo, y con él la pista y el error.
