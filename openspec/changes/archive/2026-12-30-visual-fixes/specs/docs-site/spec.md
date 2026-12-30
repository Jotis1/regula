## ADDED Requirements

### Requirement: Los ejemplos usan los componentes de Regula
Un ejemplo de la web SHALL usar el componente de Regula cuando exista uno para lo que enseña, y no dibujarlo a mano. Los ejemplos se copian: lo que dibujan a mano acaba dibujado a mano en las apps.

#### Scenario: Un código QR
- **WHEN** un ejemplo enseña un código QR
- **THEN** lo pinta con `QRCode`
