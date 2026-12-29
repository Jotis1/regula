## ADDED Requirements

### Requirement: Búsqueda con frases
Cuando ningún resultado contiene todas las palabras, las búsquedas del servidor SHALL devolver los que contienen más, sin contar las palabras de menos de cuatro letras. Entre los que coinciden por su texto, SHALL ir antes el que empieza por lo buscado.

#### Scenario: Frase
- **WHEN** se llama a `search` con «elegir una fecha»
- **THEN** `DatePicker` está entre los componentes

#### Scenario: Nombre en español
- **WHEN** se llama a `search` con «botón»
- **THEN** `Button` es el primer componente

#### Scenario: Nada parecido
- **WHEN** ninguna palabra está en el catálogo
- **THEN** la respuesta sale vacía
