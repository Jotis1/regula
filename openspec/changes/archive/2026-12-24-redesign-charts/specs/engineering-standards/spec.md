# Spec Delta

## MODIFIED Requirements

### Requirement: Movimiento al presentar el producto
`STA-003` SHALL prohibir el movimiento de adorno fuera de los componentes y SHALL permitir, donde se presenta el producto (una portada, una página de presentación, una demo o un onboarding), componentes reales de muestra que se usan solos, con cuatro condiciones: no se desplazan, con movimiento reducido nada cambia solo, la muestra no recibe el foco ni se anuncia, y no compite con la acción principal. En una pantalla de trabajo SHALL NOT valer.

#### Scenario: Portada con componentes que se usan solos
- **WHEN** una portada enseña un interruptor de muestra que un puntero enciende y apaga, y lo deja quieto con movimiento reducido
- **THEN** cumple `STA-003`

#### Scenario: Demo en un onboarding
- **WHEN** el primer paso de un onboarding enseña cómo se filtra una tabla con una muestra que se usa sola
- **THEN** cumple `STA-003`

#### Scenario: Pantalla de trabajo
- **WHEN** la lista de gastos de una app lleva tarjetas que cambian solas
- **THEN** incumple `STA-003`

#### Scenario: Adorno que se desplaza
- **WHEN** una portada lleva componentes que cruzan la pantalla de un lado a otro
- **THEN** incumple `STA-003`

## ADDED Requirements

### Requirement: Movimiento dentro de los componentes
`STA-003` SHALL permitir que un componente se anime al usarlo o cuando cambian sus datos, con cuatro condiciones: no retrasa la acción ni aparta del puntero lo que se pulsa; responde a una acción o a un dato nuevo, sin bucles salvo los que indican una carga; dura 300 ms como mucho y se puede interrumpir; y con movimiento reducido el cambio es inmediato. Los cambios de color SHALL seguir entre 100 y 150 ms.

#### Scenario: Ocultar una serie de una gráfica
- **WHEN** al ocultar una serie las demás barras crecen hasta la escala nueva en 260 ms
- **THEN** cumple `STA-003`

#### Scenario: Botón que responde
- **WHEN** un botón se hunde un poco al pulsarlo y la acción ocurre al momento
- **THEN** cumple `STA-003`

#### Scenario: Brillo en bucle
- **WHEN** un botón lleva un brillo que se repite sin parar
- **THEN** incumple `STA-003`

#### Scenario: Animación al cargar
- **WHEN** las barras de una gráfica crecen desde cero al abrir la página
- **THEN** incumple `STA-003`

#### Scenario: Imagen que rebota
- **WHEN** una página anima una foto o un icono suelto por adorno
- **THEN** incumple `STA-003`
