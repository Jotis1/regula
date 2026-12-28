## ADDED Requirements

### Requirement: Un texto que no cabe
El área de tipografía SHALL fijar, con nivel DEBERÍA y para todos los proyectos, una norma `TYP-008` con un orden:
- el texto pasa a otra línea si el diseño lo permite;
- una palabra que no cabe sola se parte con guion;
- donde solo hay una línea, se corta con «…», nunca en seco;
- donde hace falta leerlo entero para decidir algo, no se corta.

Cifras, correos, enlaces y código SHALL NOT llevar guion.

#### Scenario: Palabra más ancha que su hueco
- **WHEN** «Suscripciones» no cabe en su columna y hay sitio para dos líneas
- **THEN** cumple `TYP-008` si se lee «Suscrip-» y debajo «ciones»

#### Scenario: Celda de una línea
- **WHEN** un nombre no cabe en una celda de tabla y se corta con «…»
- **THEN** cumple `TYP-008`

#### Scenario: Confirmar un borrado
- **WHEN** un diálogo pregunta si borrar algo y corta su nombre con «…»
- **THEN** incumple `TYP-008`

#### Scenario: Importe partido
- **WHEN** «1.234.567 €» se parte en dos líneas con un guion
- **THEN** incumple `TYP-008`

## MODIFIED Requirements

### Requirement: Una animación llega a su sitio sin saltos
El área de estados SHALL fijar, con nivel DEBERÍA y para todos los proyectos, una norma `STA-006` que diga cómo se anima algo:
- se mueve lo que cambia, con 260 ms y frenada al final;
- una acción nueva a medias sigue desde donde está;
- lo que se va se quita al acabar su transición, sin temporizador;
- en lo que se pliega, el relleno va dentro;
- lo que sigue al puntero libre no se anima; lo que salta de un dato a otro puede deslizarse en 160 ms como mucho, si el valor cambia al momento.

#### Scenario: Panel que se quita con un temporizador
- **WHEN** una app quita un panel con un `setTimeout` de la misma duración que su salida
- **THEN** incumple `STA-006`

#### Scenario: Interrumpir a medias
- **WHEN** alguien cierra una sección mientras se está abriendo
- **THEN** cumple `STA-006` si se cierra desde el alto que tenía en ese momento

#### Scenario: Burbuja de una gráfica
- **WHEN** el puntero pasa de una barra a otra y la burbuja se desliza en 160 ms, con el valor nuevo desde el principio
- **THEN** cumple `STA-006`

#### Scenario: Algo que se arrastra con retraso
- **WHEN** una tarjeta que se arrastra llega a su sitio un momento después que el puntero
- **THEN** incumple `STA-006`
