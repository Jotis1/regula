## ADDED Requirements

### Requirement: Tarjeta genérica
El paquete SHALL tener `Card`: una caja con fondo, borde, radio y relleno, sin comportamiento. SHALL admitir una cabecera sin relleno, dos tamaños, el elemento raíz y los atributos nativos de este.

#### Scenario: Con cabecera
- **WHEN** se pasa un `CardHeader` en `header`
- **THEN** su línea llega de lado a lado de la tarjeta y el contenido conserva su relleno

#### Scenario: Tarjeta de un tablero
- **WHEN** se usa con `as="li"`, `size="sm"`, `draggable` y `tabIndex`
- **THEN** la raíz es un `<li>` con esos atributos y el radio de las piezas en fila

#### Scenario: Contenido largo
- **WHEN** el contenido lleva una palabra más ancha que la tarjeta
- **THEN** la palabra se parte y no se sale
