## ADDED Requirements

### Requirement: RadioGroup es un campo más
`RadioGroup` SHALL admitir `label`, `labelAside`, `hint`, `error`, `required` y `disabled`, con el aspecto y el enlace accesible de los demás campos, en la lista y en tarjetas. Con `disabled` no SHALL poder elegirse nada ni enviarse su valor.

#### Scenario: Obligatorio
- **WHEN** se envía un formulario con un `RadioGroup` con `label="Plan"`, `required` y nada elegido
- **THEN** el formulario no se envía y el grupo se llama «Plan»

### Requirement: Slider en un formulario
`Slider` SHALL admitir `disabled` y `name`. Con `range` SHALL enviar dos campos con ese nombre, el mínimo y el máximo. Los lectores de pantalla SHALL decir el valor con el texto de `valueText` o, sin él, con el de `formatValue` cuando sea texto.

#### Scenario: Porcentaje
- **WHEN** se pinta un `Slider` en 40 cuyo `formatValue` escribe «40 %»
- **THEN** el mando se anuncia como «40 %»

#### Scenario: Desactivado
- **WHEN** se pulsa la flecha derecha en un `Slider` con `disabled`
- **THEN** su valor no cambia y no se envía con el formulario

### Requirement: ref en los campos
`Input`, `Textarea`, `Checkbox`, `Radio`, `Select`, `MultiSelect`, `Autocomplete`, `NumberInput`, `TagInput` y `VerificationCodeInput` SHALL admitir `ref` al elemento que recibe el foco.

#### Scenario: Primer campo con error
- **WHEN** una app llama a `ref.current.focus()` en un `Select`
- **THEN** el foco está en el campo y Enter abre su lista
