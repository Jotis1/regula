## MODIFIED Requirements

### Requirement: Área de composición
La guía SHALL tener el área «Composición», con el prefijo `CPS` y dieciséis normas sobre qué manda en una pantalla, en qué orden se lee, qué sobra, qué falta y qué no puede perder quien la usa. Cada norma SHALL decir cuándo se aplica, qué se hace, por qué y cómo se comprueba mirando la pantalla. Su título y su enunciado no SHALL nombrar un componente ni un caso concreto.

#### Scenario: Leer una norma
- **WHEN** alguien abre una norma de «Composición»
- **THEN** ve qué se pide o se recomienda, su porqué y dos dibujos, uno de sí y otro de no

#### Scenario: Aplicarla a un caso nuevo
- **WHEN** un agente compone una pantalla que no sale en ningún ejemplo
- **THEN** la norma le dice qué decidir, sin nombrarle un componente

### Requirement: La letra de la web de un cliente
`TYP-001` SHALL llevar una excepción para las apps y webs con marca propia, la de un cliente o una que no es una app de la suite: pueden cambiar las familias de titulares, cuerpo y código por las suyas, cada una con su papel. La guía de tipografía SHALL explicar cómo, con el código para Next.js y para Astro.

#### Scenario: Un cliente con letra propia
- **WHEN** un agente consulta `TYP-001` para la web de un cliente
- **THEN** la norma le dice que puede cambiar las tres familias y dónde está la guía que lo explica

### Requirement: Movimiento al presentar el producto
`STA-003` SHALL recomendar que no haya movimiento de adorno y decir qué cuidar si lo hay. `STA-007` SHALL permitir, donde se presenta el producto (una portada, una demo o un onboarding), componentes reales que se usan solos si no se desplazan, no reciben el foco ni se anuncian, no compiten con la acción principal, se pueden parar y, con movimiento reducido, no cambian solos. En una pantalla de trabajo SHALL NOT valer.

#### Scenario: Portada con componentes que se usan solos
- **WHEN** una portada enseña un interruptor de muestra que un puntero enciende y apaga, lo deja quieto con movimiento reducido y tiene un botón para pararlo
- **THEN** cumple `STA-007`

#### Scenario: Demo en un onboarding
- **WHEN** el primer paso de un onboarding enseña cómo se filtra una tabla con una muestra que se usa sola y se puede parar
- **THEN** cumple `STA-007`

#### Scenario: Pantalla de trabajo
- **WHEN** la lista de gastos de una app lleva tarjetas que cambian solas
- **THEN** incumple `STA-007`

#### Scenario: Adorno que se desplaza
- **WHEN** una portada lleva componentes que cruzan la pantalla de un lado a otro
- **THEN** incumple `STA-007`

### Requirement: Lo consultado se dice en la propuesta
`AGT-013` SHALL pedir que la propuesta de un cambio de interfaz diga qué normas y componentes de Regula se han consultado, cuáles se usan y, por cada pieza propia, por qué no servía ninguno. Sin propuesta, se dice en la PR.

#### Scenario: Cambio con propuesta
- **WHEN** un cambio de OpenSpec añade una pantalla y su diseño no nombra nada de Regula
- **THEN** la propuesta incumple `AGT-013` y se corrige antes de programar

## ADDED Requirements

### Requirement: Una norma recomienda antes que prohibir
Una norma SHALL ser obligatoria (`must`) solo si saltársela deja fuera a alguien, abre un agujero de seguridad, pierde datos o confunde la marca de una app de la suite. Una norma de diseño que evita algo porque suele quedar mal SHALL ser un consejo (`should`) y decir qué se recomienda, por qué y qué cuidar si se hace otra cosa.

#### Scenario: Un emoji en un texto
- **WHEN** un agente consulta `CNT-007` porque le han pedido un emoji
- **THEN** la norma le dice qué se recomienda, por qué, y cómo ponerlo sin que sea lo único que dice algo

#### Scenario: Contraste
- **WHEN** un agente consulta una norma de accesibilidad como `ACC-005`
- **THEN** la norma se cumple siempre

### Requirement: Una página de presentación no se queda en texto
`CPS-016` SHALL pedir que, en una página que presenta algo, cada parte enseñe lo que cuenta. SHALL ser un consejo (`should`), y SHALL decir cómo se ve que falta algo y que no pide adorno. SHALL dejar fuera las pantallas de trabajo y los textos largos.

#### Scenario: Tres secciones de texto
- **WHEN** una portada tiene tres secciones seguidas de título y párrafo
- **THEN** la norma dice que falta algo que enseñar

#### Scenario: Página legal
- **WHEN** la página es un aviso legal
- **THEN** la norma no se aplica

### Requirement: Color de una marca propia
`COL-009` SHALL permitir cambiar el índigo con `brandCss` en una app o una web con marca propia, sea de un cliente o una que no es una app de la suite. Las apps de la suite SHALL seguir en índigo.

#### Scenario: Web personal
- **WHEN** un agente consulta `COL-009` para una web personal
- **THEN** la norma le dice que puede elegir su color y que lo ponga con `brandCss`

### Requirement: Qué cuenta como mancha de marca
`COL-002` SHALL decir que cada elemento de marca que se ve aparte cuenta como una mancha, también si se repite.

#### Scenario: Seis iconos iguales
- **WHEN** una lista enseña seis iconos de marca a la vez
- **THEN** son seis manchas, y la norma dice que vayan en gris

### Requirement: Tamaño del titular de una portada
`TYP-003` SHALL decir qué estilos de la escala lleva el titular de una portada, en ordenador y en móvil.

#### Scenario: Hacer una portada
- **WHEN** un agente elige el tamaño del titular de una portada
- **THEN** encuentra el estilo en la norma

### Requirement: Entrada de una página de presentación
Como cuidados del movimiento de adorno, `STA-003` SHALL pedir, en una página que se visita una vez, una sola entrada al cargar, de 500 ms como mucho. El titular y la acción principal SHALL verse desde el principio. Con movimiento reducido no SHALL haber entrada.

#### Scenario: Entrada de una portada
- **WHEN** la muestra de una portada entra una vez al cargar, en 400 ms, con el titular ya a la vista
- **THEN** cumple `STA-003`

#### Scenario: Cada sección entra al bajar
- **WHEN** todas las secciones de una portada aparecen al llegar a ellas
- **THEN** incumple `STA-003`
