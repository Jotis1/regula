## ADDED Requirements

### Requirement: Área de agentes: preguntar ante la duda
El área de agentes SHALL fijar, con nivel DEBE, una norma `AGT-015`: el agente resuelve por su cuenta la duda que puede comprobar en el código, en las normas o en la documentación. Si no puede y la respuesta cambia lo que se entrega, cuesta deshacerla o afecta a datos, dinero, seguridad o permisos, pregunta, con una recomendación, y no lo da por hecho. No contestar no cuenta como un sí. Los detalles que se cambian en un momento los decide él y los cuenta al terminar, en una lista aparte. Se verifica en la revisión.

#### Scenario: Una duda que cambia el resultado
- **WHEN** un agente no sabe si un botón tiene que borrar o archivar
- **THEN** la norma le pide preguntar antes de escribir esa parte

#### Scenario: Un detalle pequeño
- **WHEN** un agente elige entre dos iconos que sirven igual
- **THEN** lo decide, y lo cuenta en la lista de lo que ha decidido por su cuenta
