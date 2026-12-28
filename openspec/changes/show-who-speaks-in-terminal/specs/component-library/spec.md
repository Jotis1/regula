## ADDED Requirements

### Requirement: Quién habla en Terminal
En `Terminal`, lo que alguien le pide a un agente SHALL ir en una banda con fondo, y lo que dice el agente, en el color principal del texto, más fuerte que la salida de un programa. Un lector de pantalla SHALL saber de quién es cada una de esas líneas.

#### Scenario: Una petición y su respuesta
- **WHEN** las líneas son `> Pon un campo` y `● Miro si ya hay uno`
- **THEN** la primera va en una banda, la segunda se lee con el mismo color que la primera, y un lector dice «Tú» y «Agente»

#### Scenario: Una sesión sin agente
- **WHEN** las líneas son comandos y su salida
- **THEN** se ve igual que antes

### Requirement: Líneas de Terminal con palabras
`Terminal` SHALL admitir líneas que dicen con una palabra qué son: un comando, su salida, algo que va bien, un error, un aviso, un dato, una pregunta con su respuesta, lo que se pide a un agente, lo que dice, la herramienta que usa y lo que le contesta. SHALL admitir también contenido propio en el lugar de una línea, y un texto copiado de una consola.

#### Scenario: Un error de varias líneas
- **WHEN** una línea es `{ error: "Sin permiso\nPide una clave" }`
- **THEN** salen dos líneas de error, y solo la primera lleva el signo y se anuncia como «Error»

#### Scenario: Una pregunta sin contestar
- **WHEN** una línea es `{ question: "¿Seguir? (s/n)" }`
- **THEN** sale la pregunta sin respuesta

#### Scenario: Copiar los comandos
- **WHEN** hay líneas `{ command }` y se pulsa el botón de copiar
- **THEN** se copian esos comandos, sin el `$`

### Requirement: Icono del agente en Terminal
Con `agentIcon`, `Terminal` SHALL pintar ese icono en lugar del punto en cada línea del agente, sin mover el texto. Sin ella SHALL pintar el punto.

#### Scenario: Con el logo de Claude
- **WHEN** se pasa `agentIcon` con un logo
- **THEN** el logo sale delante de cada línea del agente, y el texto empieza en la misma columna que sin él
