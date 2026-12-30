---

name: DatePicker
description: "Campo para una fecha, con o sin hora, que se escribe o se elige en un calendario, y selector de rangos con presets."
interactive: true
astroNote: "`onApply` es una función y no cruza de Astro a una isla: envuélvelo en un `.tsx` y úsalo con `client:load`."
---

**Cuándo usarlo.** Para toda fecha: una de memoria, como la de nacimiento, una cita con hora o un rango para filtrar. No uses `Input` con `type="date"`: su formato y su panel son los del navegador.

**Desde la app.** Con `value`, manda la app: guarda lo que recibe `onApply` y devuélvelo ahí. `{ start: null }` es vacío, así un botón «Quitar filtros» vacía el rango. Lo que se está escribiendo no se borra mientras la app devuelva lo último que recibió. `ref` da el campo o, en un rango, su botón, para enfocarlo.

**Escribir la fecha.** Con una sola fecha es un campo: pone las barras solo (`14031989` se ve `14/03/1989`), en el orden del idioma de la app, y se puede pegar. La fecha se toma al salir del campo o con Enter. Si no existe, está a medias o queda fuera de `min` y `max`, o es un día u hora que no está disponible, el texto no se toca, sale un error y el formulario no se envía. El año lleva cuatro cifras.

**En un formulario.** Con `name` envía la fecha en ISO: `1989-03-14`, o `2028-04-16T10:30` con hora. Un rango no se envía solo: usa dos `DatePicker`, «Desde» y «Hasta», o guarda lo que recibe `onApply`. Con `required`, un rango sin elegir para el formulario y dice por qué. Vaciar el formulario devuelve `defaultValue` y avisa en `onApply`. Sin JavaScript solo se envía `defaultValue`.

**Quitar un rango.** Con un rango aplicado, el panel lleva el botón «Quitar». Como todo lo demás, se confirma con **Aplicar**, y `onApply` recibe `{ start: null, end: null }`. Con `required` no sale.

**Fuera de los límites.** Si lo elegido queda fuera de `min` o `max`, también con un preset, el panel dice por qué no se puede aplicar.

**Visual.** Con una fecha, el marco de `Input` con el botón del calendario (20px) delante. Con un rango, botón secundario `sm` con icono de calendario. Panel `bg-primary_alt`, `radius-2xl`, `shadow-xl`; presets a la izquierda (152px); celdas redondas de 40px, seleccionada `bg-brand-solid` con texto blanco, días intermedios `bg-secondary_hover`, hoy con punto `fg-brand-primary`. El mes y el año se eligen en dos listas como la de `Select`, y la del año tiene buscador: `198` deja de 1980 a 1989. Sin `min` ni `max` hay cien años hacia cada lado. La semana empieza en lunes y los meses van en el idioma de `RegulaMessages`, en español por defecto.

**En el móvil.** Con menos de 640 px de ancho, los presets pasan a una fila encima del calendario y las horas a otra debajo, las dos con desplazamiento. Las celdas se reparten el ancho, hasta 40px, y el panel cabe en una pantalla de 320.

**Reglas.** Lo que se elige o se escribe en el panel no se aplica hasta pulsar **Aplicar**: así se puede elegir un rango sin recargar la tabla dos veces. Para filtrar gastos o informes, ofrece presets ("Este mes", "Mes pasado").

**Teclado.** Las flechas mueven el día (y cambian de mes al salir), Enter elige, Escape cierra sin aplicar y devuelve el foco al botón. Con la lista de meses o de años abierta, Escape cierra solo la lista.

**Presets sin fin.** En un selector de rango, un preset sin `end` ("Hoy") es un rango de un solo día y se puede aplicar.

**Detalles.** `today` decide qué día lleva el punto (por defecto, la fecha del sistema). Mientras eliges un rango, tras el primer clic el pie sigue mostrando el rango anterior hasta el segundo; el calendario ya marca el día. Los textos se pueden cambiar con `labels`.

**Días que no se pueden elegir.** `unavailable` recibe un día y dice si no se puede elegir: `(day) => day.getDay() === 1` cierra los lunes, y con una lista de fechas cierra los festivos. El día se ve tachado, el lector de pantalla dice «no disponible» y las flechas pasan por él. Escrito a mano o desde un preset, sale «Ese día no está disponible.» Un rango no puede tener ninguno dentro: el calendario se para en él y, si se escribe, el panel lo dice. Para lo que va antes o después de una fecha, `min` y `max`.

**Horas completas y horas de cada día.** En `times`, una hora puede ser `{ time: "14:30", disabled: true, note: "Completa" }`: se ve con su nota y no se puede elegir. La nota es corta («Completa», «Quedan 2») y vale también en una hora libre. Si las horas dependen del día, pasa una función: recibe el día que se está eligiendo, o `null` si aún no hay ninguno, y devuelve la lista. Si no hay ninguna, el panel dice «No hay horas ese día.»

**Horas disponibles.** La hora inicial es `time` o la de `start`, si está en la lista. Con `times` (["09:00", "09:30"…]) hay una lista de horas a la derecha del calendario (`Date picker`, `1150:16803`). Hay que elegir día y hora para poder aplicar; cambiar de día conserva la hora, salvo que ese día no esté libre: entonces se quita y Aplicar espera otra. `onApply` recibe `start` con la hora puesta y `time`, y el campo enseña «15/10/2026, 10:30». La hora elegida lleva `aria-pressed`. No es para rangos.

**Modal.** `presentation="modal"` (`1547:269867`) abre el mismo panel centrado sobre la página, con el fondo y el desenfoque de `Modal`, el foco atrapado y Escape o un clic fuera para cerrar; el foco vuelve al botón.
