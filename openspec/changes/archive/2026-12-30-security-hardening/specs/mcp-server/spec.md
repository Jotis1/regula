## MODIFIED Requirements

### Requirement: Límites de las respuestas
Cada herramienta SHALL validar sus parámetros y responder con un error de herramienta, no con un fallo del servidor, si no son válidos. Las búsquedas SHALL devolver como mucho 20 resultados por defecto y 50 si se piden más. Una petición SHALL llevar como mucho 3 mensajes; con más, SHALL rechazarse entera con un error que dice el límite. Ninguna respuesta SHALL pasar de 500 kB.

#### Scenario: Parámetro inválido
- **WHEN** se llama a `search_icons` sin `query`
- **THEN** la respuesta es un error de herramienta que nombra el parámetro que falta

#### Scenario: Demasiados mensajes
- **WHEN** una petición trae 4 mensajes
- **THEN** la respuesta es un error que dice el límite, y no se ejecuta ninguno

#### Scenario: La petición más cara
- **WHEN** una petición trae 3 mensajes que piden todos los cambios desde la primera versión
- **THEN** la respuesta los trae enteros y pesa menos de 500 kB
