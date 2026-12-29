---
"@jotis-me/react": minor
---

`DatePicker` cierra días y marca horas como completas, y seis fallos que encontró una app de reservas.

- `DatePicker`: prop nueva `unavailable`, una función que dice qué días no se pueden elegir. Salen tachados, no se pueden escribir y un rango no puede tener ninguno dentro.
- `DatePicker`: en `times`, una hora puede ser `{ time: "14:30", disabled: true, note: "Completa" }`, y `times` puede ser una función que recibe el día y devuelve sus horas. Al cambiar de día, una hora que ya no está libre se quita.
- `DatePicker`: en una ventana baja, el panel se desplaza por dentro y «Aplicar» queda siempre a la vista. Antes podía quedar cortado.
- `RadioGroup`: con `value=""`, o con un valor que no es de ninguna opción, se llega con el tabulador.
- `RadioGroup`: con `error`, las opciones sin elegir llevan el borde en rojo, también con `error={true}`.
- `FilterBar`: prop nueva `searchValue`, para poner o vaciar la búsqueda desde la app. Sin `type`, el buscador ocupa todo el ancho de su fila en una barra estrecha.
- `Autocomplete`: con `error` lleva el icono de alerta, como `Input`.
- `Footer`: sus márgenes son de 16 px hasta los 1024 px de ancho, como los de `Container`. Antes pasaban a 32 px desde los 768.
- `FieldGroup`: la pista va debajo del título y no del último campo. Un `error` con texto ya no la quita: sale debajo de los campos.
