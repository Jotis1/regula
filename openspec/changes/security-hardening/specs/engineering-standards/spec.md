## MODIFIED Requirements

### Requirement: Área de seguridad: publicación
El área de seguridad SHALL fijar con nivel DEBE, para los paquetes publicados, que se publican en npm con trusted publishing y con provenance, sin ningún token de npm en los secretos ni en los workflows, y desde un entorno de GitHub que solo admite la rama principal y pide aprobación. El editor de confianza de npm SHALL exigir ese entorno.

#### Scenario: Token en el workflow
- **WHEN** un workflow de publicación usa `NPM_TOKEN` o `NODE_AUTH_TOKEN`
- **THEN** incumple la norma

#### Scenario: Publicar desde cualquier rama
- **WHEN** el job que publica no declara un `environment`
- **THEN** incumple la norma, y su porqué cuenta que npm comprueba el repositorio y el archivo del flujo, no la rama

## ADDED Requirements

### Requirement: OWASP A02: lo que la CSP cierra además de los scripts
`SEC-012` SHALL fijar también que la CSP de cada página lleva `object-src 'none'`, `base-uri 'none'` y un `form-action` que solo admite los destinos que usa la app.

#### Scenario: Formulario hacia otra web
- **WHEN** alguien consigue meter en una página un formulario que envía a otro dominio
- **THEN** el navegador no lo envía
