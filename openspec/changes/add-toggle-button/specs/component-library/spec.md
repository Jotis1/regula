## ADDED Requirements

### Requirement: Botón que se queda pulsado
La librería SHALL exportar `ToggleButton`, un botón con dos estados que SHALL decir con `aria-pressed`. Con solo icono SHALL exigir un nombre accesible, y ese nombre SHALL NOT cambiar al pulsarlo.

#### Scenario: Pulsar dos veces
- **WHEN** se pulsa dos veces un `ToggleButton` sin controlar
- **THEN** queda marcado y luego sin marcar, y `onChange` recibe `true` y `false`

### Requirement: Grupo de botones con varias opciones
`ButtonGroup` SHALL admitir `selection="multiple"`, con una lista de valores. Sin esa prop SHALL seguir eligiendo una sola opción.

#### Scenario: Negrita y cursiva
- **WHEN** en un grupo múltiple se marcan «Negrita» y «Cursiva»
- **THEN** las dos llevan `aria-pressed="true"` y `onChange` recibe las dos

#### Scenario: El grupo de siempre
- **WHEN** se usa `ButtonGroup` sin `selection`
- **THEN** elegir una opción quita la anterior y `onChange` recibe un texto
