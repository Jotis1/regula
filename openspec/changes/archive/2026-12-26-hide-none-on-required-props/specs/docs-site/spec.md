## ADDED Requirements

### Requirement: Quitar el contenido de una prop en el ejemplo interactivo
El control de un icono o de un contenido SHALL ofrecer «Ninguno» solo si su prop es opcional. Una prop obligatoria SHALL tener siempre un valor, y así ninguna elección deja el ejemplo vacío ni roto.

#### Scenario: Contenido obligatorio
- **WHEN** en el ejemplo de `ContextMenu` se abre el control de `items`, que es obligatoria
- **THEN** ofrece los contenidos preparados y no «Ninguno»

#### Scenario: Contenido opcional
- **WHEN** en el ejemplo de `Button` se abre el control de `iconLeading`, que es opcional
- **THEN** ofrece «Ninguno» y, al elegirlo, el botón se queda sin icono
