## ADDED Requirements

### Requirement: Una animación llega a su sitio sin saltos
El área de estados SHALL fijar, con nivel DEBERÍA y para todos los proyectos, una norma `STA-006` que diga cómo se anima algo:
- se mueve lo que cambia, con 260 ms y frenada al final como referencia;
- una acción nueva a medias sigue desde donde está;
- lo que se va se quita al acabar su transición, no con un temporizador;
- en lo que se pliega, el relleno va dentro;
- lo que sigue al puntero no se anima.

#### Scenario: Panel que se quita con un temporizador
- **WHEN** una app quita un panel con un `setTimeout` de la misma duración que su salida
- **THEN** incumple `STA-006`

#### Scenario: Interrumpir a medias
- **WHEN** alguien cierra una sección mientras se está abriendo
- **THEN** cumple `STA-006` si se cierra desde el alto que tenía en ese momento

### Requirement: Una animación se mide fotograma a fotograma
El área de tests SHALL fijar, con nivel DEBERÍA y para todos los proyectos, una norma `TST-007`: una animación propia se comprueba midiendo cada fotograma, con ratón, con toque e interrumpida a medias. Una captura del final SHALL NOT bastar.

#### Scenario: Solo la captura del final
- **WHEN** una PR añade una animación y su única prueba es una captura del estado final
- **THEN** incumple `TST-007`

### Requirement: Leer el resultado de una comprobación
`AGT-009` SHALL decir que el resultado de una comprobación se lee de su código de salida, y no de un resumen recortado. SHALL decir también que, si falla la herramienta de medir y no el producto, se arregla dos veces como mucho y después se propone cerrar con lo que falta por escrito. Un fallo del producto SHALL arreglarse siempre.

#### Scenario: Salida recortada
- **WHEN** un agente da por buenos unos tests porque las últimas líneas no enseñan fallos, sin mirar el código de salida
- **THEN** incumple `AGT-009`

#### Scenario: La herramienta falla por tercera vez
- **WHEN** el script que mide el rendimiento falla otra vez por su propia configuración, tras dos arreglos
- **THEN** el agente propone cerrar y dice qué queda sin comprobar

### Requirement: Un componente de Regula, con su aspecto de serie
`AGT-013` SHALL decir que un componente de Regula se usa con su aspecto de serie y que no se le pone un disparador propio si el suyo sirve.

#### Scenario: Desplegable con botón propio
- **WHEN** una app usa `Dropdown` con un botón hecho a mano y el botón de serie servía
- **THEN** incumple `AGT-013`

### Requirement: Un test actúa cuando la página responde
`TST-004` SHALL decir que un test de navegador no pulsa ni escribe hasta que la parte de la página que usa responde, es decir, hasta que ha hidratado.

#### Scenario: Pulsar antes de hidratar
- **WHEN** un e2e pulsa un botón en cuanto lo ve, antes de que hidrate, y a veces no pasa nada
- **THEN** incumple `TST-004`

### Requirement: Turbo declara lo que una tarea lee de fuera
`INT-004` SHALL decir que los `inputs` de una tarea de Turbo incluyen los archivos que lee de fuera de su paquete.

#### Scenario: Test que lee otro paquete
- **WHEN** un test lee un archivo de otro paquete que no está en sus `inputs`, y ese archivo cambia
- **THEN** la caché puede dar por bueno un resultado viejo, y se incumple `INT-004`

## MODIFIED Requirements

### Requirement: Movimiento dentro de los componentes
`STA-003` SHALL permitir que un componente se anime al usarlo o cuando cambian sus datos, con cuatro condiciones: no retrasa la acción ni aparta del puntero lo que se pulsa; responde a una acción o a un dato nuevo, sin bucles salvo los que indican una carga; dura 300 ms como mucho y se puede interrumpir; y con movimiento reducido el cambio es inmediato o un fundido corto, sin desplazar ni escalar nada. Los cambios de color SHALL seguir entre 100 y 150 ms.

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

#### Scenario: Movimiento reducido
- **WHEN** un panel aparece con un fundido corto y sin desplazarse, con movimiento reducido
- **THEN** cumple `STA-003`
