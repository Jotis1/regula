## ADDED Requirements

### Requirement: Quién habla en Terminal
En `Terminal`, lo que alguien le pide a un agente SHALL ir en una banda con fondo, y lo que dice el agente, en el color principal del texto, más fuerte que la salida de un programa. Un lector de pantalla SHALL saber de quién es cada una de esas líneas.

#### Scenario: Una petición y su respuesta
- **WHEN** las líneas son `> Pon un campo` y `● Miro si ya hay uno`
- **THEN** la primera va en una banda, la segunda se lee con el mismo color que la primera, y un lector dice «Tú» y «Agente»

#### Scenario: Una sesión sin agente
- **WHEN** las líneas son comandos y su salida
- **THEN** se ve igual que antes

### Requirement: Icono del agente en Terminal
Con `agentIcon`, `Terminal` SHALL pintar ese icono en lugar del punto en cada línea del agente, sin mover el texto. Sin ella SHALL pintar el punto.

#### Scenario: Con el logo de Claude
- **WHEN** se pasa `agentIcon` con un logo
- **THEN** el logo sale delante de cada línea del agente, y el texto empieza en la misma columna que sin él
