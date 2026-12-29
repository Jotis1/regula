## ADDED Requirements

### Requirement: RadioGroup es un campo más
`RadioGroup` SHALL admitir `label`, `labelAside`, `hint`, `error`, `required` y `disabled`, con el aspecto y el enlace accesible de los demás campos, en la lista y en tarjetas. Con `disabled` no SHALL poder elegirse nada ni enviarse su valor.

#### Scenario: Obligatorio
- **WHEN** se envía un formulario con un `RadioGroup` con `label="Plan"`, `required` y nada elegido
- **THEN** el formulario no se envía y el grupo se llama «Plan»

### Requirement: El error no bloquea y lo que falta se dice
Un `error` puesto por la app en `RadioGroup`, `Select`, `Autocomplete` o `NumberInput` SHALL verse y anunciarse, y no SHALL impedir enviar el formulario. Si están vacíos con `required`, el formulario no se envía y SHALL salir bajo el campo el mensaje del navegador, hasta que se rellenen.

#### Scenario: Corregir y volver a enviar
- **WHEN** un `Select` con `error="No disponible"` tiene otra opción elegida y se envía el formulario
- **THEN** el formulario se envía

#### Scenario: Falta por elegir
- **WHEN** se envía un formulario con un `Select` con `required` y nada elegido
- **THEN** el foco va al campo y debajo se lee por qué no se envía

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
