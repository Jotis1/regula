## ADDED Requirements

### Requirement: Colores de un texto largo
`prose` SHALL leer de variables el color del texto, los títulos, la negrita, los enlaces, los puntos y los números de una lista, las citas, el código y los separadores. Sin ponerlas, SHALL verse como antes, en claro y en oscuro. SHALL poder cambiarse para toda la app o para un solo texto.

#### Scenario: Puntos y números de la marca
- **WHEN** una app pone `--prose-bullets` y `--prose-counters` con `var(--text-brand-tertiary)`
- **THEN** los puntos y los números de las listas salen en ese color, y el texto no cambia

#### Scenario: Un solo artículo
- **WHEN** solo un elemento con `prose` pone `--prose-headings`
- **THEN** los títulos de los demás textos siguen igual

### Requirement: La manita en lo que se pulsa
`@jotis-me/react/styles.css` SHALL poner el cursor de la mano en los botones y en los títulos de un desplegable nativo, de Regula o de la app. Un botón desactivado MUST NOT llevarla por esta regla, y una clase `cursor-*` SHALL ganar.

#### Scenario: Botón propio de la app
- **WHEN** el ratón pasa por un `<button>` que ha escrito la app, sin clases
- **THEN** sale la mano

#### Scenario: Botón desactivado
- **WHEN** ese botón lleva `disabled`
- **THEN** no sale la mano
