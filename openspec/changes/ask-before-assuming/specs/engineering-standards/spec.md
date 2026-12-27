## ADDED Requirements

### Requirement: Área de agentes: preguntar ante la duda
El área de agentes SHALL fijar, con nivel DEBE, una norma `AGT-015`: el agente comprueba lo que puede mirar por su cuenta y, si la duda sigue y cambia el resultado, pregunta y no lo da por hecho. Los detalles pequeños los decide y los cuenta al terminar, en una lista aparte. Se verifica en la revisión.

#### Scenario: Una duda que cambia el resultado
- **WHEN** un agente no sabe si un botón tiene que borrar o archivar
- **THEN** la norma le pide preguntar antes de escribir esa parte

#### Scenario: Nadie contesta
- **WHEN** la persona responde a otra cosa y deja la duda sin contestar
- **THEN** la duda sigue abierta: no cuenta como un sí

#### Scenario: Un detalle pequeño
- **WHEN** un agente elige entre dos iconos que sirven igual
- **THEN** lo decide, y lo cuenta en la lista de lo que ha decidido por su cuenta
