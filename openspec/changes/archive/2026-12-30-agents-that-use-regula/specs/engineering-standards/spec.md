## ADDED Requirements

### Requirement: Las herramientas de Regula, a la vista
`AGT-003` SHALL decir que la entrada de `regula` en `.mcp.json` lleva `alwaysLoad: true`. El CI no lo comprueba.

#### Scenario: Ejemplo de la norma
- **WHEN** se lee el ejemplo bueno de `AGT-003`
- **THEN** su `.mcp.json` lleva `alwaysLoad`

### Requirement: Lo consultado se dice en la propuesta
`AGT-013` SHALL pedir que la propuesta de un cambio de interfaz diga qué recetas, normas y componentes de Regula se han consultado, cuáles se usan y, por cada pieza propia, por qué no servía ninguno. Sin propuesta, se dice en la PR.

#### Scenario: Cambio con propuesta
- **WHEN** un cambio de OpenSpec añade una pantalla y su diseño no nombra nada de Regula
- **THEN** la propuesta incumple `AGT-013` y se corrige antes de programar

### Requirement: Un aviso antes de crear interfaz sin consultar
En este repo, Claude Code SHALL parar la creación de un archivo de interfaz nuevo si en la sesión no se ha llamado a ninguna herramienta de Regula, y SHALL decir cómo seguir. SHALL parar una sola vez por sesión. No SHALL parar la edición de un archivo que ya existe, ni la creación de un test, ni el trabajo si el hook o el MCP fallan.

#### Scenario: Pantalla nueva sin consultar
- **WHEN** el agente crea un `.tsx` y no ha llamado a Regula en la sesión
- **THEN** no se crea, y el mensaje nombra `search` y `get_guide`

#### Scenario: Después de consultar
- **WHEN** el agente ha llamado a `search` y vuelve a crear el archivo
- **THEN** se crea

#### Scenario: MCP caído
- **WHEN** el servidor no conecta y el agente vuelve a crear el archivo después del aviso
- **THEN** se crea
