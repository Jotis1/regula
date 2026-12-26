## ADDED Requirements

### Requirement: Fichas de Stream con todo lo que admiten
La ficha de `ChatBadge` SHALL enseñar todas las insignias por familias, y la de `StreamAlert`, todos los eventos con su icono y sus tres tamaños. La de `ChatBox` SHALL enseñar un chat con dos plataformas y emotes, y SHALL explicar cómo se cargan los de 7TV y qué datos de quien mira llegan a 7TV. Los emotes de los ejemplos SHALL ser propios de la web, sin pedir nada a otros servidores.

#### Scenario: Todas las insignias
- **WHEN** se abre `/components/chat-badge/`
- **THEN** se ven las 29 insignias con su nombre, en cuatro familias

#### Scenario: Chat con emotes
- **WHEN** se abre `/components/chat-box/`
- **THEN** el ejemplo enseña emotes y los logos de Twitch y YouTube, y la página no pide nada a 7TV
