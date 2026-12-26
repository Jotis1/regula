## ADDED Requirements

### Requirement: Código QR
La librería SHALL exportar `QRCode`, que pinta un código QR en SVG a partir de un texto. SHALL ser negro sobre blanco con su margen en los dos temas, llevar un nombre accesible y generarse sin pedir nada a ningún servidor.

#### Scenario: Se lee
- **WHEN** se pinta `QRCode` con un enlace, en claro y en oscuro
- **THEN** un lector devuelve ese mismo enlace en los dos casos

#### Scenario: Con icono
- **WHEN** lleva `icon`
- **THEN** un lector devuelve el mismo texto

#### Scenario: Texto demasiado largo
- **WHEN** `value` no cabe en un QR
- **THEN** se ve un aviso en su sitio y el resto de la página sigue funcionando
