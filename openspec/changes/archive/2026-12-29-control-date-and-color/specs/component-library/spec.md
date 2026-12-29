## ADDED Requirements

### Requirement: DatePicker controlado
`DatePicker` SHALL admitir `value`, para una fecha y para un rango. Con él, lo que se ve y lo que se envía SHALL ser lo que dice la app. Un `value` igual al último avisado no SHALL borrar lo que se está escribiendo. `ref` SHALL dar el campo o, en un rango, su botón.

#### Scenario: Quitar filtros
- **WHEN** hay un rango puesto y la app pasa `value={{ start: null, end: null }}`
- **THEN** el botón dice «Elegir fechas»

#### Scenario: Fecha equivocada
- **WHEN** en un campo controlado se escribe `31/02/2026` y se sale
- **THEN** el texto sigue ahí con su error, aunque la app reciba y devuelva `null`

### Requirement: ColorPicker controlado
`ColorPicker` SHALL admitir `value` y `alpha`. Pasar por un gris no SHALL cambiar el tono elegido.

#### Scenario: Deshacer
- **WHEN** la app vuelve a poner el color anterior en `value`
- **THEN** el área, las barras y los campos enseñan ese color

#### Scenario: Quitar la saturación
- **WHEN** en un campo controlado se baja la saturación a cero y se vuelve a subir
- **THEN** el tono es el mismo que antes

### Requirement: ColorPickerDropdown en un formulario
`ColorPickerDropdown` SHALL admitir `disabled` y `name`. Con `name` SHALL enviar el color en hex, con la opacidad solo si no es completa. Al vaciar el formulario SHALL volver al color inicial. Con el panel abierto, un `value` nuevo SHALL verse dentro.

#### Scenario: Enviar
- **WHEN** se envía un formulario con `name="color"` y el color `#7F56D9` al 100 %
- **THEN** los datos llevan `color=#7f56d9`

#### Scenario: Desactivado
- **WHEN** lleva `disabled` y se envía el formulario
- **THEN** el botón no abre el panel y los datos no llevan el color
