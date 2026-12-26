## ADDED Requirements

### Requirement: Herramienta de cambios entre versiones
El servidor SHALL tener `list_changes`, que recibe la versión de Regula que usa una app y devuelve los cambios de cada versión posterior, de la más nueva a la más antigua, y cuáles de ellas rompen algo. SHALL aceptar la versión con `^`, `~` o `v` delante. Con un componente, SHALL dejar solo las entradas que lo nombran y decir cuántas ha dejado fuera.

#### Scenario: App desactualizada
- **WHEN** se llama a `list_changes` con `from: "0.16.2"` y la última es la 0.19.0
- **THEN** devuelve los cambios de la 0.17.0, la 0.18.0, la 0.18.1 y la 0.19.0, no los de la 0.16.2, y nombra la 0.19.0 entre las que rompen algo

#### Scenario: App al día
- **WHEN** `from` es la última versión publicada
- **THEN** devuelve una lista vacía y dice cuál es la última, sin error

#### Scenario: Un solo componente
- **WHEN** se llama con `from: "0.18.0"` y `component: "multiselect"`
- **THEN** devuelve la entrada de la 0.19.0 que lo nombra y cuántas entradas ha dejado fuera

#### Scenario: Rango de package.json
- **WHEN** `from` es `^0.16.2`
- **THEN** responde lo mismo que con `0.16.2`

#### Scenario: Versión que no se entiende
- **WHEN** `from` es `latest`, o es mayor que la última publicada
- **THEN** devuelve un error de herramienta que dice cuál es la última y qué formato espera

### Requirement: Historial en JSON
La web SHALL publicar `/changes.json` con todas las versiones, sus paquetes y sus entradas, cada una con su tipo, su texto en Markdown y si rompe algo. SHALL salir de los mismos CHANGELOG que `/changelog/`, y `list_changes` SHALL leer de él. Una entrada SHALL contar como que rompe solo si es de una versión mayor o lleva la marca «Cambio que rompe».

#### Scenario: Versión nueva
- **WHEN** se publica una versión y se despliega la web
- **THEN** `/changelog/`, `/changes.json` y `list_changes` la traen con las mismas entradas

#### Scenario: Entrada marcada
- **WHEN** una entrada empieza por «**Cambio que rompe:**»
- **THEN** en el JSON lleva `breaking: true`

### Requirement: Instrucciones para actualizar
Las instrucciones que el servidor manda al conectarse SHALL pedir al agente que, antes de actualizar Regula en una app, mire la versión instalada y llame a `list_changes` con ella.

#### Scenario: Instrucciones al conectar
- **WHEN** un cliente MCP envía `initialize`
- **THEN** las `instructions` nombran `list_changes` y dicen de dónde sacar la versión instalada
