## ADDED Requirements

### Requirement: Pestañas del selector de color a elección
`ColorPicker` y `ColorPickerDropdown` SHALL aceptar `tabs`, con las pestañas que se ven entre sólido, degradado e imagen, en el orden dado. Con una sola, el panel SHALL NOT enseñar la fila de pestañas. Sin `tabs`, SHALL enseñar las tres.

#### Scenario: Solo un color
- **WHEN** un `ColorPickerDropdown` lleva `tabs={["solid"]}` y se abre
- **THEN** el panel enseña el color sólido, sin pestañas, y se puede cerrar

#### Scenario: Solo el degradado
- **WHEN** un `ColorPickerDropdown` lleva `tabs={["gradient"]}` y se abre
- **THEN** el panel enseña el degradado

#### Scenario: Dos pestañas
- **WHEN** un `ColorPicker` lleva `type="solid"` y `tabs={["solid", "gradient"]}`
- **THEN** salen esas dos y no la de imagen
