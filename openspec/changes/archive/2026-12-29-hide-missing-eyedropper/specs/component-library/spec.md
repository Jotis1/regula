## ADDED Requirements

### Requirement: Pipeta de ColorPicker
`ColorPicker` SHALL enseñar la pipeta solo si el navegador tiene cuentagotas. Si no lo tiene, SHALL NOT dejar un botón apagado ni su hueco.

#### Scenario: Navegador sin cuentagotas
- **WHEN** se abre `ColorPicker` en Firefox o en Safari
- **THEN** no hay pipeta, y los campos ocupan todo el ancho

#### Scenario: Navegador con cuentagotas
- **WHEN** se abre en Chrome de escritorio y se elige un punto con la pipeta
- **THEN** el color del panel pasa a ser el de ese punto
