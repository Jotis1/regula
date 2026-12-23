# Design

## Context

Medido con prototipos fuera del repo, en los motores de Chrome, Firefox y Safari de Playwright:

- El orden de `Input type="date"` sale del idioma del navegador (medido en Chrome): la misma página con `lang="es"` da `03/14/1989` o `14/03/1989`.
- El `DateField` de React Aria cambia el 31/02/1989 por el 28/02/1989 al salir, sin avisar, y lo envía.
- Un campo de texto con máscara acierta al teclear, corregir y pegar, y deja la fecha imposible como se escribió. La parte de la hora está probada solo como función, no en un navegador.
- `CalendarMonthPicker` y `CalendarYearPicker` de React Aria, con `<select>`, llevan de diciembre de 2026 al 14 de marzo de 1989.

## Goals / Non-Goals

**Goals:**
- Un solo componente para pedir una fecha, con o sin hora, o un rango.
- Que nunca se aplique ni se envíe una fecha distinta de la escrita.

**Non-Goals:**
- Quitar `date` y `datetime-local` de `Input`: son HTML y hay apps que los usan.
- Enviar un rango con `name`, u horas en un rango. Dos `DatePicker` lo resuelven.
- Años de dos cifras, segundos, zonas horarias y hora de 12 horas.
- Un valor controlado desde fuera (`value`): hoy `DatePicker` no lo tiene y nadie lo ha pedido.

## Decisions

### D1. Mejorar `DatePicker`, no crear `DateField`
Un componente más dejaría cuatro formas de pedir una fecha. Alternativa descartada: dar nuestro panel a `Input type="date"`, porque `Input` cargaría el calendario en todas las apps aunque no pidan fechas.

### D2. Campo con una fecha, botón con un rango
Un rango escrito en un solo campo es largo y difícil de corregir. Los rangos se usan sobre todo en filtros, donde el botón ya encaja, y se escriben en las dos cajas del panel. `inline` sigue siendo solo el panel.

### D3. La máscara solo actúa al escribir al final
Al borrar o corregir en medio deja el texto como está, y lo ordena al salir. Recolocar siempre los dígitos convirtió `14/03/1989` en `05/10/3198` en el prototipo. El orden sale de `Intl.DateTimeFormat(locale).formatToParts`.

### D4. Se avisa con `onApply`, que ya existe
En el campo, una fecha válida se aplica al salir o con Enter. En el panel, con Aplicar, como hoy. `min` y `max` son `Date`, como el resto de sus props, y solo el formulario recibe texto ISO, escrito con el día local para que la zona horaria no lo cambie.

### D5. El formulario lee un campo oculto
El campo visible no lleva `name`. El error se pone también con `setCustomValidity` en el visible, para que el navegador pare el envío.

### D6. Desplegables nativos para mes y año
`NativeSelect` ya existe en el paquete. En un móvil abre la rueda del sistema, cómoda para una lista de cien años.

## Risks / Trade-offs

- [El `DatePicker` de una fecha cambia de aspecto en las apps] → Va en una versión `minor` con nota. Las props actuales siguen valiendo.
- [El teclado de un móvil real se porta distinto] → Se prueba en un móvil con la vista previa de la PR antes de fusionar.
- [Sin JavaScript el campo no convierte el texto] → Solo se envía `defaultValue`. Se dice en la ficha.
