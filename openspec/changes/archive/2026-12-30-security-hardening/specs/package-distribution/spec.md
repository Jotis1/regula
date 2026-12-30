## ADDED Requirements

### Requirement: Publicar solo desde main y con aprobación
Publicar en npm SHALL exigir la rama principal y la aprobación de quien mantiene Regula. npm SHALL rechazar una publicación que llegue de otra rama, aunque esa rama cambie el flujo de publicación.

#### Scenario: Versión nueva
- **WHEN** se fusiona la PR de versión y el CI termina en verde
- **THEN** la publicación espera la aprobación, y al darla se publican los tres paquetes

#### Scenario: Otra rama
- **WHEN** alguien sube una rama con un flujo que intenta publicar
- **THEN** no se publica nada

#### Scenario: Flujo sin entorno
- **WHEN** una PR quita el entorno `npm` del job que publica
- **THEN** falla un test que nombra el job

### Requirement: Sin aprobaciones de más
El flujo de publicación SHALL pedir aprobación solo si la versión del commit aún no está publicada y etiquetada.

#### Scenario: PR sin versión nueva
- **WHEN** se fusiona una PR que no cambia la versión de los paquetes
- **THEN** el flujo termina bien sin empaquetar ni pedir aprobación

#### Scenario: Publicación a medias
- **WHEN** una publicación falla antes de crear las etiquetas y se relanza
- **THEN** vuelve a pedir aprobación y publica solo lo que falta
