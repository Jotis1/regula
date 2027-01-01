# design-system-artifact

## MODIFIED Requirements

### Requirement: Procedencia y publicación
El artefacto SHALL registrar de qué repo y commit sale y SHALL republicarse desde el repo después de cada versión publicada de los paquetes, sin borrar los assets ya subidos que sigan en uso. Cada versión publicada SHALL dejar un aviso que siga a la vista hasta que el artefacto esté al día.

#### Scenario: Commit de origen
- **WHEN** se abre el índice del artefacto publicado
- **THEN** `lastChange` indica `GitHub - Jotis1/regula@<sha>` y `tokens.json` lleva `meta.source` `github` con el mismo commit

#### Scenario: Versión nueva
- **WHEN** se publica una versión nueva de `@jotis-me/react`
- **THEN** el artefacto se regenera desde ese commit y su `lastChange` apunta a él

#### Scenario: Artefacto atrasado
- **WHEN** se empieza una sincronización y el `lastChange` publicado no apunta al commit de la última versión de los paquetes
- **THEN** el procedimiento avisa de qué versiones se quedaron sin sincronizar antes de publicar

#### Scenario: Aviso de versión nueva
- **WHEN** una versión nueva de los paquetes termina de publicarse en npm
- **THEN** queda abierta una issue que pide sincronizar el artefacto con esa versión y enlaza el procedimiento

#### Scenario: Dos versiones sin sincronizar
- **WHEN** se publica otra versión y la issue de la anterior sigue abierta
- **THEN** esa misma issue pasa a pedir la versión nueva, con un comentario, y no se abre otra

## ADDED Requirements

### Requirement: Huellas de las imágenes publicadas
El artefacto SHALL llevar el sha256 de cada imagen que sale del repo, por el id de la imagen publicada, para que una sincronización sepa cuáles han cambiado sin listar las imágenes. Una imagen sin huella SHALL tratarse como cambiada.

#### Scenario: Cambia un comentario
- **WHEN** cambia el código que genera las imágenes y las imágenes salen iguales
- **THEN** la sincronización no pide subir ninguna

#### Scenario: Cambia una imagen
- **WHEN** una sola imagen sale distinta de la publicada
- **THEN** la sincronización pide subir esa y ninguna más
