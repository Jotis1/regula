## ADDED Requirements

### Requirement: Publicar una versión previa
El flujo de publicación SHALL poder sacar una versión previa con el modo pre de changesets. SHALL publicarla con la etiqueta de npm de su sufijo, y `latest` no SHALL cambiar.

#### Scenario: PR de versión de una beta
- **WHEN** `main` está en modo pre y hay un changeset
- **THEN** se abre la PR de versión con `1.0.0-beta.0`

#### Scenario: Publicar la beta
- **WHEN** se fusiona esa PR y se aprueba la publicación
- **THEN** los paquetes salen con la etiqueta `beta`, y `bun add @jotis-me/react` sigue dando la última estable
