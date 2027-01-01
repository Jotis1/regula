## MODIFIED Requirements

### Requirement: Guía para poner tu marca
Empezar SHALL tener una guía que diga cómo poner el color, el gris, el nombre, el logo, el favicon y la letra de una app. Para el color SHALL enseñar, por este orden, un color de Tailwind ya hecho, los tonos propios en la hoja de estilos y `brandCss` para quien solo tiene un color. SHALL decir qué contrastes asegura cada forma y cuáles hay que mirar. La referencia de color SHALL enlazarla y no repetirla.

#### Scenario: Poner el color
- **WHEN** se abre `/start/brand/`
- **THEN** lo primero que trae es una línea para usar un color de Tailwind, y después el código para los tonos propios, para un solo color y para uno distinto por cliente

#### Scenario: Llegar desde las normas
- **WHEN** se abre la referencia de color
- **THEN** enlaza la guía, y el código de `brandCss` no está en las dos
