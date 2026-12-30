## MODIFIED Requirements

### Requirement: El repo es la fuente de verdad
Los tokens, iconos, iconos de app, adornos, componentes, fichas y la guía SHALL definirse solo en el repo. El artefacto "Jotis.me" SHALL ser una salida generada. La importación original SHALL quedar en el historial de Git, con una etiqueta que la señala, y no en la rama principal.

#### Scenario: Sin lecturas de reference
- **WHEN** se buscan en el código fuente, los scripts y los tests de `packages/`, `apps/` y `scripts/` rutas que lleguen a la carpeta `reference/` de la raíz
- **THEN** no aparece ninguna, porque la carpeta ya no está, y los comentarios de procedencia se resuelven con la etiqueta

#### Scenario: Consultar la guía original
- **WHEN** alguien necesita un archivo de la importación original
- **THEN** lo encuentra en el commit de la etiqueta `reference-original`

#### Scenario: Cambio en el artefacto a mano
- **WHEN** alguien abre el artefacto "Jotis.me" en Claude
- **THEN** la página está en solo lectura e indica que se cambia en el código
