## ADDED Requirements

### Requirement: Campo con sugerencias
La librería SHALL exportar `Autocomplete`, un campo que enseña sugerencias mientras se escribe y SHALL admitir también un valor que no esté entre ellas. SHALL manejarse entero con el teclado y anunciar cuántas sugerencias hay.

#### Scenario: Elegir con el teclado
- **WHEN** se escribe «mad», se baja a «Madrid» y se pulsa Intro
- **THEN** el campo vale «Madrid», la lista se cierra y el formulario no se envía

#### Scenario: Valor libre
- **WHEN** se escribe algo que no está en `options` y se sale del campo
- **THEN** el valor se conserva y se envía tal cual

#### Scenario: Sin tilde
- **WHEN** se escribe «malaga» y hay una opción «Málaga»
- **THEN** «Málaga» aparece entre las sugerencias

### Requirement: Correo con ayuda
`Autocomplete` con `type="email"` SHALL sugerir dominios tras la arroba y SHALL preguntar por el dominio conocido cuando el escrito se le parece mucho. SHALL NOT cambiar el valor sin que la persona lo acepte ni impedir el envío.

#### Scenario: Completar
- **WHEN** se escribe «ana@gm»
- **THEN** la primera sugerencia es «ana@gmail.com»

#### Scenario: Dominio mal escrito
- **WHEN** se escribe «ana@gmai.com» y se sale del campo
- **THEN** aparece «¿Querías decir ana@gmail.com?», el valor sigue siendo «ana@gmai.com» y al aceptar pasa a «ana@gmail.com»

#### Scenario: Dominio propio
- **WHEN** se escribe «hola@jotis.me» y se sale del campo
- **THEN** no aparece ninguna pregunta
