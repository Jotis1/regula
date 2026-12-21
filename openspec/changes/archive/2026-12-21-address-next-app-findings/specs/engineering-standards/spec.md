## ADDED Requirements

### Requirement: Área de agentes: reutilizar Regula
El área de agentes SHALL fijar, con nivel DEBE, una norma `AGT-013`: antes de crear un componente propio, el agente busca en Regula (el MCP o la guía). Si hay uno que sirve, lo usa, aunque haya que componerlo con otros. Si crea uno propio, la PR dice qué buscó y por qué no servía lo que encontró. Se verifica en la revisión.

#### Scenario: Componente que ya existe
- **WHEN** una PR de una app añade su propio campo de código de un solo uso y Regula tiene `VerificationCodeInput`
- **THEN** incumple la norma, salvo que la PR diga por qué `VerificationCodeInput` no servía

#### Scenario: Componente que no existe
- **WHEN** una PR crea un componente que Regula no ofrece y dice qué buscó
- **THEN** cumple la norma
