# Diseño

## El teclado en `RadioGroup`

React Aria deja entrar con el tabulador en la opción elegida o, si `value` es `null`, en la primera. Con un texto que no es de ninguna opción, no deja entrar en ninguna. `RadioGroup` pasará `null` cuando `value` no esté entre las opciones. Sin `value` sigue siendo `undefined`, que es el modo no controlado. Así también funcionan dos grupos que comparten un valor, como las horas de comer y las de cenar.

## El error en `RadioGroup`

El borde de cada tarjeta, o de cada círculo en la lista, pasa a `border-error_subtle`, el mismo que un campo con error. La opción elegida conserva su borde de marca.

## Vaciar la búsqueda

`searchValue` es el valor controlado, junto a `onSearch`. Se llama así porque `search` ya existe y dice si hay buscador, igual que `segmentValue` acompaña a `segments`. Sin ella, nada cambia.

## La pista de `FieldGroup`

Va entre el título y los campos: explica el grupo antes de rellenarlo. El error sale debajo de los campos y no sustituye a la pista, porque en un grupo la pista suele decir cómo corregirlo. Los dos describen al grupo para el lector de pantalla.

## Los márgenes de `Footer`

`Container` pasa de 16 a 32 px en `lg` (1024 px). `Footer` lo hacía a 768. Se cambia el corte y se sigue midiendo su propio ancho, no el de la ventana.

## Días y horas en `DatePicker`

- `unavailable={(day) => boolean}`. Una función sirve para «los lunes» y para una lista de fechas; una lista de fechas no sirve para «los lunes». Se descarta el nombre `disabled`, que ya desactiva el campo entero.
- El día no disponible se ve tachado y apagado, no se puede elegir y el lector de pantalla lo dice. Escrito a mano, da su propio error, como los de `min` y `max`. Un rango no puede contener uno.
- `times` admite textos, como hoy, u objetos `{ time, disabled, note }`. También una función que recibe el día que se está eligiendo y devuelve la lista, porque las horas libres dependen del día y la app no lo conoce hasta Aplicar.
- Si al cambiar de día la hora elegida deja de estar libre, se quita y Aplicar espera otra.

## Las guías en el MCP

`get_guide` sin nombre da la lista; con nombre, la guía en Markdown con su código. El texto sale del mismo `.mdx` que pinta la web, sin copia. `search` gana el grupo `guides`. Se descarta dar solo el enlace: un agente sin acceso a la web se quedaría igual.

Las guías de ahora son la de instalación, la de letra y la del propio MCP.

## Los tipos de celda

Hoy la ficha sigue los tipos que aparecen escritos en las props, y a los de las celdas no llega, porque `type` es una lista de nombres. El JSDoc de cada tipo ya empieza por su `type`. Se añade al paquete un tipo que une cada nombre con la forma de su dato, y la ficha llega a ellos sola.

## La norma `BRA-001`

Se le añade una excepción, sin cambiar su identificador ni su nivel: «En una app hecha para un cliente (`COL-009`), la cabecera lleva el nombre o el logotipo del cliente».

## La letra de un cliente

Ya se puede sin tocar los paquetes: un `@theme inline` de la app, después de los `@import`, cambia `--font-body`, `--font-display` y `--font-mono`. En `:root` no funciona, porque el tema de Regula también es `inline` y las utilidades llevan el valor escrito. Falta decirlo y un test que lo sujete.

Las familias de Regula son las de por defecto. `TYP-001` lleva la excepción, como `BRA-001`, y vale para las normas que nombran Geist o Bricolage. Cómo quede con otras letras es responsabilidad de quien las cambia.

## Riesgos

- El calendario y las horas son lo más delicado: se prueban con teclado, a 320 px y en los tres navegadores.
- La mini app se actualiza con estos cambios para quitar lo hecho a mano. Es la prueba de que bastan; no entra en el repo.
