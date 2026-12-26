## ADDED Requirements

### Requirement: Grupo de campos
La librería SHALL exportar `FieldGroup`, que une varios campos bajo un título. El título, la pista y el error SHALL llegar a un lector de pantalla como los del grupo.

#### Scenario: Días de la semana
- **WHEN** siete casillas van en un `FieldGroup` con `label="Días"` y `error="Elige al menos uno"`
- **THEN** el grupo se llama «Días» y el error se anuncia con él

#### Scenario: Grupo desactivado
- **WHEN** el grupo lleva `disabled`
- **THEN** ninguno de sus campos se puede usar ni se envía

### Requirement: Lista de datos
La librería SHALL exportar `DataList`, una lista de pares de nombre y valor. SHALL adaptarse al ancho de su hueco sin cortar ningún valor.

#### Scenario: Hueco estrecho
- **WHEN** se pinta con `layout="row"` en 280 px y un valor largo
- **THEN** el valor va debajo de su nombre y se lee entero

#### Scenario: Valor vacío
- **WHEN** un valor es `null` o un texto vacío
- **THEN** se lee «Sin dato»

### Requirement: Nivel del título de EmptyState
`EmptyState` SHALL admitir `headingLevel`, de 1 a 6 y 3 por defecto, que cambia la etiqueta del título y no su aspecto.

#### Scenario: Página de error
- **WHEN** se usa `EmptyState` con `headingLevel={1}`
- **THEN** su título es el `<h1>` de la página y se ve igual que antes
