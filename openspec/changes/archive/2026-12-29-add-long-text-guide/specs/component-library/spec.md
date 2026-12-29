## ADDED Requirements

### Requirement: Estilos para textos largos
`@jotis-me/react/styles.css` SHALL ofrecer la clase `prose`, que da estilo al HTML que sale de un Markdown: títulos, párrafos, listas, tareas, enlaces, citas, código, teclas, tablas, imágenes con pie, separadores y los avisos de GitHub (`> [!NOTE]`) ya convertidos, con los tokens y en los dos temas. Una app que no la usa SHALL NOT cargar su CSS. Lo que va dentro de `not-prose` SHALL quedar como si estuviera fuera.

#### Scenario: Markdown convertido
- **WHEN** una app pone el HTML de un Markdown dentro de un elemento con `prose`
- **THEN** cada elemento lleva el estilo de Regula sin añadir clases

#### Scenario: Aviso de GitHub
- **WHEN** el HTML lleva un aviso con las clases `markdown-alert` y `markdown-alert-warning`
- **THEN** sale como un aviso, con su título y el color de su tipo, sin JavaScript

#### Scenario: Componente dentro del texto
- **WHEN** un `Button` va dentro de `not-prose`, en medio de un texto
- **THEN** se ve igual que fuera

#### Scenario: Clase propia en un elemento
- **WHEN** un título del texto lleva `mt-0`
- **THEN** gana `mt-0`

#### Scenario: App que no la usa
- **WHEN** ningún archivo de la app usa `prose`
- **THEN** su CSS no trae esos estilos
