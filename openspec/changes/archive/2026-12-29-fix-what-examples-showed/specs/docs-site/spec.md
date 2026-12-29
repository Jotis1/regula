## ADDED Requirements

### Requirement: El código de los avisos y de los bloques de código se puede copiar
El código del ejemplo interactivo de `ToastProvider` SHALL incluir el componente que llama a `useToast()`. El de `CodeSnippet` SHALL escribir en varias líneas un código de varias líneas.

#### Scenario: Copiar el de los avisos
- **WHEN** se copia el código del ejemplo de `ToastProvider` en una app y se pulsa el botón
- **THEN** sale el aviso, sin añadir nada

#### Scenario: Un código de varias líneas
- **WHEN** en el ejemplo de `CodeSnippet` se elige «Un componente»
- **THEN** el código para copiar no contiene `\n` escrito
