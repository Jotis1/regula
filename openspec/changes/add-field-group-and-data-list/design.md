# Design

## Decisions

### D1. `FieldGroup`

Es un `<fieldset>` con su `<legend>`: `label`, `hint`, `error`, `required`, `disabled` y `appearance` (`plain` o `card`, con borde). Los campos van dentro como `children`, y él pone el espacio entre ellos. La pista y el error se anuncian con el grupo. No valida: el error se lo da la app.

### D2. `DataList`

Es un `<dl>` con `items` (`{ label, value }`) y `layout`: `row` (el valor al lado) o `stacked` (debajo). En un hueco estrecho, `row` pasa a `stacked` solo. `align="end"` lleva el valor al otro lado, para importes: tres de las listas hechas a mano son así. Un valor vacío se pinta como «Sin dato», para que no parezca un fallo.

### D3. `headingLevel`

El mismo nombre y uso que en `StreamScene`: cambia la etiqueta, no el aspecto. Por defecto sigue en 3.

### D4. Sin página de error propia

`EmptyState` con `headingLevel={1}` cubre lo que Iter necesitaba. Otro componente sería repetir.
