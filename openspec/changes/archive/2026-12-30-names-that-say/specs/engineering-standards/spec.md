## ADDED Requirements

### Requirement: Norma sobre los nombres de las opciones
El área de nombres SHALL fijar, con nivel DEBERÍA y para los paquetes publicados, que una opción se llama por lo que es y nunca por un número de catálogo, y que cada una dice en una línea qué es. El porqué SHALL explicar que quien elige por el nombre, sea una persona o una IA, no ve el dibujo.

#### Scenario: Valor numerado
- **WHEN** se mira el ejemplo que no cumple la norma
- **THEN** enseña un tipo con valores como `large-01` y `large-02`, y el que cumple, los mismos con un nombre que dice qué llevan

### Requirement: Norma sobre los nombres comunes
El área de nombres SHALL fijar, con nivel DEBERÍA y para los paquetes publicados, que lo mismo se llama igual en todos los componentes, y SHALL dar la lista de nombres comunes con lo que significa cada uno. En Regula, un test SHALL fallar con un nombre descartado, diciendo cuál es el bueno, y con un nombre de prop que no esté en la lista guardada.

#### Scenario: Vuelve un nombre descartado
- **WHEN** un componente añade una prop `appearance`
- **THEN** los tests fallan y dicen que se llama `variant`

#### Scenario: Nombre nuevo
- **WHEN** un componente añade una prop con un nombre que ninguno tenía
- **THEN** los tests fallan hasta que se añade a la lista guardada, y el mensaje manda mirar `NAM-005`
