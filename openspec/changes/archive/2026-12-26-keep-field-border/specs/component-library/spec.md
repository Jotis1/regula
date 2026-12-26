## MODIFIED Requirements

### Requirement: Bordes a la vista
Un fondo interior MUST NOT tapar el borde de `Table`, de `MessageInput`, de los campos de formulario ni de los botones de cambiar de mes de `CalendarView`, tampoco al pasar el cursor.

#### Scenario: Cabecera de la tabla
- **WHEN** se pinta un `Table`
- **THEN** su borde se ve sin cortes a los lados de la cabecera

#### Scenario: Mensaje avanzado en foco
- **WHEN** el campo de un `MessageInput` con `variant="advanced"` recibe el foco
- **THEN** un único borde de marca rodea la caja entera, también la barra de abajo

#### Scenario: Botón pegado al campo
- **WHEN** se pulsa el `trailingButton` de un `Input`, o el botón de sumar de un `NumberInput`, y el cursor sigue encima
- **THEN** el borde de foco rodea el campo entero, también por el lado del botón

#### Scenario: Cambiar de mes
- **WHEN** el cursor está sobre «Mes siguiente» en `CalendarView`
- **THEN** el borde del grupo se ve sin cortes
