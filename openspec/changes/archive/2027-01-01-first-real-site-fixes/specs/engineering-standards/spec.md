## MODIFIED Requirements

### Requirement: Norma de capturas en las maquetas
La norma `BKG-003` SHALL recomendar componentes reales dentro de un marco, con su motivo, y SHALL ser un consejo (`should`). Para una captura en `BrowserFrame`, `ScreenMockup`, `LaptopMockup` o `PhoneMockup` SHALL decir qué cuidar: que siga el tema de la página, si lo que enseña tiene los dos, que tenga al menos el doble de píxeles que su hueco y que se renueve cuando cambie la pantalla. Las fichas de las cuatro MUST NOT contradecirla.

#### Scenario: Portada de una app
- **WHEN** una portada enseña la app en un `PhoneMockup` con una captura para cada tema
- **THEN** cumple la norma

#### Scenario: Captura en el navegador
- **WHEN** un `BrowserFrame` lleva una captura para cada tema, con el doble de píxeles que su hueco
- **THEN** cumple la norma

## ADDED Requirements

### Requirement: Turbo solo donde hay workspaces
`STK-005` SHALL decir que un repo sin workspaces llama a sus herramientas directamente, sin Turbo.

#### Scenario: Una sola app
- **WHEN** un agente consulta `STK-005` para un repo de una sola app
- **THEN** la norma le dice que no necesita Turbo
