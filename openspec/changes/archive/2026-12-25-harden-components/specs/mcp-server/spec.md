## ADDED Requirements

### Requirement: Origen de los datos del servidor
El servidor SHALL leer sus datos solo de producción, del mismo despliegue o del equipo local, diga lo que diga la petición.

#### Scenario: Dominio ajeno en la petición
- **WHEN** llega una petición con un `Host` que no es del proyecto
- **THEN** los datos salen de producción y no se pide nada a ese dominio

#### Scenario: Vista previa
- **WHEN** se llama al `/mcp` de una vista previa
- **THEN** responde con los datos de esa vista previa

## MODIFIED Requirements

### Requirement: Límites de las respuestas
Cada herramienta SHALL validar sus parámetros y responder con un error de herramienta, no con un fallo del servidor, si no son válidos. Las búsquedas SHALL devolver como mucho 20 resultados por defecto y 50 si se piden más. Una petición SHALL llevar como mucho 10 mensajes; con más, SHALL rechazarse entera con un error que dice el límite.

#### Scenario: Parámetro inválido
- **WHEN** se llama a `search_icons` sin `query`
- **THEN** la respuesta es un error de herramienta que nombra el parámetro que falta

#### Scenario: Demasiados mensajes
- **WHEN** una petición trae 11 mensajes
- **THEN** la respuesta es un error que dice el límite, y no se ejecuta ninguno
