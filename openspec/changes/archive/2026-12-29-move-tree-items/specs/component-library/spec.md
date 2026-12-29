## ADDED Requirements

### Requirement: Mover elementos del árbol
`TreeView` SHALL aceptar `onMove`. Con ella, cada fila SHALL llevar un asa que la mueve antes, después o dentro de otra, con ratón, con el dedo y con el teclado, y el componente SHALL avisar con el elemento, el destino y la posición. Sin `onMove` SHALL NOT haber asa. Usar el asa SHALL NOT marcar ni elegir la fila.

#### Scenario: Mover a otra carpeta
- **WHEN** alguien arrastra `roadmap.md` por su asa y lo suelta sobre la carpeta «Casa»
- **THEN** `onMove` recibe ese archivo, esa carpeta e `inside`

#### Scenario: Con el teclado
- **WHEN** alguien pulsa Intro en el asa, elige un sitio y vuelve a pulsar Intro
- **THEN** `onMove` recibe lo mismo que con el ratón

#### Scenario: Pulsar el asa en el avanzado
- **WHEN** alguien hace clic en el asa sin arrastrar
- **THEN** la casilla de la fila no cambia

#### Scenario: Carpeta dentro de sí misma
- **WHEN** alguien arrastra una carpeta sobre algo que lleva dentro
- **THEN** no se puede soltar ahí

#### Scenario: Sin onMove
- **WHEN** un `TreeView` avanzado no lleva `onMove`
- **THEN** no enseña el asa
