# Datos que aguantan datos reales

## Why

En el repaso del grupo Datos han salido fallos con datos reales. `Table` no ordena las columnas con avatar, insignia o tendencia, ordena mal las fechas y rompe la página si a una celda le falta el dato. En un móvil de 320 px, el valor de `FilterMenu` se queda en unos 25 px y los eventos del mes de `CalendarView`, en 9.

## What Changes

- `Table`: ordena por lo que se lee en cada tipo de celda, y las fechas por fecha. Las filas sin dato van al final en los dos sentidos.
- `Table`: una celda sin dato se queda vacía.
- `Table`: sin filas enseña «Sin datos», o lo que se pase en `empty`.
- `Table`: la flecha de ordenar apunta hacia arriba de menor a mayor. La cabecera que ordena se puede tocar en 24 px.
- `FilterMenu`: en estrecho, el valor pasa debajo del campo y el operador.
- `CalendarView`, vista de mes en estrecho: puntos de color en cada día y, debajo, los eventos del día tocado.
- `CalendarView`: los eventos de un día salen por hora. «N más…» se puede pulsar y enseña todos los de ese día.
- `CalendarView`: en semana y día, un evento que pasa de medianoche sigue al día siguiente.
- `MetricCard`: `trend="flat"`, sin color de subida ni de bajada. Un cambio de cero lo usa solo.
- `MetricCard`: un valor de la gráfica que no es un número se salta.
- `FilterBar`: «Filtros», «Limpiar todo» y la lupa solo salen si la app los usa.
- `Table`, `ActivityFeed` y `Message`: las iniciales salen del nombre y el apellido.
- `Table`, `ActivityFeed`, `CalendarView` y `MetricCard`: los textos y las cifras largas caben a 320 px.

## Capabilities

### Modified Capabilities

- `component-library`: `Table`, `FilterMenu`, `FilterBar`, `CalendarView`, `MetricCard`, `ActivityFeed` y `Message`.

## Impact

- `@jotis-me/react`: changeset `minor`, por `empty` y `trend="flat"`. No se quita ninguna prop.
- Cambia lo que se ve sin tocar la app: la flecha de ordenar, las iniciales, el mes en estrecho y los botones de `FilterBar` que no hacían nada.
- `apps/docs`: fichas, ejemplos que dependan de esos botones y tests de navegador.

## Fuera de este cambio

- `DataList` y `AnimatedNumber`: no se ha visto nada que cambiar.
- Pulsar un evento dentro de la cuadrícula del mes: sigue eligiendo el día.
- Un evento de varios días como una barra que cruza el mes.
- `Table` en tarjetas en el móvil: sigue desplazándose a lo ancho.
