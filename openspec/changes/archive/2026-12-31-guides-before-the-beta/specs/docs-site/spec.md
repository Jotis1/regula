## ADDED Requirements

### Requirement: Guía para actualizar de versión
Empezar SHALL tener una guía que diga, en orden, cómo saber la versión instalada, dónde leer lo que cambia desde ella, con qué comando se sube y qué se comprueba después. SHALL decir cómo se instala una beta y cómo se vuelve a la estable. SHALL NOT copiar la lista de cambios de cada versión.

#### Scenario: Pasar de una menor a la siguiente antes de la 1.0
- **WHEN** se abre `/start/update/` con la 0.30.0 instalada
- **THEN** dice que `bun update` no pasa de la 0.30 y da el comando que sí

#### Scenario: Probar la beta
- **WHEN** se busca en la guía cómo instalar la beta
- **THEN** da el comando con la etiqueta `beta` y el que devuelve a la estable

### Requirement: Guía para poner tu marca
Empezar SHALL tener una guía que diga cómo poner el color, el nombre, el logo, el favicon y la letra de una app. SHALL decir hasta dónde asegura el contraste `brandCss`. La referencia de color SHALL enlazarla y no repetirla.

#### Scenario: Poner el color
- **WHEN** se abre `/start/brand/`
- **THEN** trae el código para un color fijo y para uno distinto por cliente

#### Scenario: Llegar desde las normas
- **WHEN** se abre la referencia de color
- **THEN** enlaza la guía, y el código de `brandCss` no está en las dos
