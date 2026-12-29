# Diseño

## `onApply` se queda

El aviso de `DatePicker` no pasa a llamarse `onChange`. Dice cuándo llega: al aplicar, no en cada clic. Dos nombres para lo mismo sobran.

## Qué es vacío

`value={{ start: null }}` es un campo controlado y vacío. Sin `value`, el campo guarda el suyo, como en un `<input>`.

## Lo que se está escribiendo

Una fecha a medias avisa con `start: null`, y la app devuelve ese `null` en `value`. Si eso vaciara el campo, borraría lo escrito. Por eso el texto solo se cambia cuando `value` trae una fecha distinta de la última que se avisó. Las fechas se comparan por su valor, porque la app suele crear un `Date` nuevo cada vez que pinta.

Con el panel abierto, un `value` nuevo cambia también lo que se ve dentro.

## El tono de un gris

Un gris en hex no tiene tono. Si `ColorPicker` leyera siempre el hex que le devuelve la app, la barra de tono saltaría a cero al pasar por un gris. Mientras el hex recibido sea el del color que ya tiene, conserva su tono.

## Qué envía `name`

El hex de seis cifras, como `<input type="color">`. Con opacidad menor que 1, el de ocho.
