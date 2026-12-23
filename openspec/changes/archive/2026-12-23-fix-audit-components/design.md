# Design

## Context

La motivación está en proposal.md. Los fallos de `DatePicker` y del código de verificación se han reproducido; el resto se ha leído en el código.

- `DatePicker` (`commitField`): `sameDay(...) ? next.time === applied.time : ...` avisa cuando la hora es la misma y calla cuando cambia.
- `VerificationCodeInput` (`commit`): solo avisa si antes no estaba completo.
- Tres campos escriben su `<input type="hidden">` sin `disabled`. `DatePicker` sí lo pone.
- `internal/links.ts` (`trimEnd`): recorta con una expresión que vuelve a empezar en cada signo. Con un texto preparado de 2.000 caracteres se han medido 416 ms.

## Goals / Non-Goals

**Goals:** el arreglo más corto en cada causa, con un test que falle hoy.

**Non-Goals:** cambiar cómo se envían varios valores, ni dar a las piezas de Stream el catálogo de textos.

## Decisions

**1. `DatePicker` avisa si cambia el día o la hora.** Salir del campo sin cambiar nada deja de llamar a `onApply`, que hoy se llama de más.

**2. El código entero manda sobre el foco.** Si el texto pegado o autocompletado trae todas las cifras, se reparte desde la primera casilla y siempre avisa. Corregir una sola cifra de un código completo sigue sin avisar: quien corrige dos cifras enviaría un código a medias al cambiar la primera, y gastaría un intento.

**3. `disabled` en el campo oculto.** Es lo que ya hace `DatePicker` y lo que hace el navegador con cualquier campo.

**4. El botón de quitar se desactiva, no desaparece.** Así la lista no salta al desactivar. Usa el aspecto de deshabilitado de `STA-002`.

**5. `formatBytes(bytes, locale)`.** `formatDate` ya lo hace así. Las demás funciones de formato no cambian: ningún componente lo necesita.

**6. Recortar el enlace en una pasada.** Se cuentan los paréntesis una vez y se recorre el texto desde el final. Comparado con el recorte de hoy en 200.000 textos al azar, da siempre lo mismo, y 100.000 caracteres tardan 2 ms. No hace falta un tope de longitud, que cortaría mensajes legítimos.

## Risks / Trade-offs

- [Una app cuenta con recibir un campo desactivado] → El changeset lo dice. Es como se comporta el HTML.
- [Una app usa `onApply` para saber que se salió del campo] → Para eso no servía: solo llegaba en algunos casos.
- [`onComplete` se llama dos veces con el mismo código si se pega dos veces] → Es lo que se quiere: pegar otra vez es volver a intentarlo.
