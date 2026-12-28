## ADDED Requirements

### Requirement: Norma de capturas en las maquetas
La norma `BKG-003` SHALL pedir componentes reales dentro de `BrowserFrame`. SHALL admitir una captura en `ScreenMockup`, `LaptopMockup` y `PhoneMockup` si sigue el tema de la página y tiene al menos el doble de píxeles que su hueco. Las fichas de las cuatro MUST NOT contradecirla.

#### Scenario: Portada de una app
- **WHEN** una portada enseña la app en un `PhoneMockup` con una captura para cada tema
- **THEN** cumple la norma

#### Scenario: Captura en el navegador
- **WHEN** un `BrowserFrame` lleva dentro una captura de la interfaz
- **THEN** incumple la norma
