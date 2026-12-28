## MODIFIED Requirements

### Requirement: Escala de las gráficas
`BarChart` y `LineChart` SHALL usar una escala que incluye el cero y baja de él si hay negativos, con marcas redondas que no se repiten. `RadarChart` con `max` a cero o menos SHALL usar la misma escala que sin `max`. En `PieChart` y `ActivityGauge`, un dato que no es un número SHALL contar como cero. `LineChart`, `BarChart` y `RadarChart` SHALL mantener el texto a 12 px o más en cualquier ancho una vez activas y SHALL saltarse etiquetas del eje antes que solaparlas.

#### Scenario: Negativos
- **WHEN** los valores van de -240 a 180
- **THEN** las barras negativas bajan desde la línea del cero y el eje enseña números negativos

#### Scenario: Máximo pequeño
- **WHEN** el mayor valor es 1
- **THEN** cada marca del eje enseña un número distinto

#### Scenario: Móvil
- **WHEN** una gráfica con doce meses se ve a 360 px
- **THEN** el texto mide 12 px y las etiquetas no se solapan

#### Scenario: Radar sin datos
- **WHEN** un `RadarChart` recibe `max={0}` y todos sus valores son cero
- **THEN** su escala es la misma que sin `max`, sin marcas repetidas

#### Scenario: Dato que no es un número
- **WHEN** un anillo de `ActivityGauge` con `format` recibe `NaN`
- **THEN** se lee el cero con ese formato y en ningún sitio «NaN»

## ADDED Requirements

### Requirement: Barras horizontales
`BarChart` con `orientation="horizontal"` SHALL pintar una fila por etiqueta, con el nombre a la izquierda y la barra desde el cero. SHALL recorrerse, seleccionarse y resumirse igual que en vertical, también con las flechas arriba y abajo. Sin `height`, SHALL reservar 44 px por fila.

#### Scenario: Categorías en un móvil
- **WHEN** se ven cinco categorías a 320 px
- **THEN** se leen los cinco nombres y nada se sale de la gráfica

#### Scenario: Con el teclado
- **WHEN** el foco está en la última fila y se pulsan flecha arriba e Intro
- **THEN** queda seleccionada la penúltima

#### Scenario: Negativos
- **WHEN** una categoría vale -40
- **THEN** su barra sale del cero hacia la izquierda

### Requirement: Datos que faltan en una gráfica
En `LineChart`, `BarChart` y `RadarChart`, un valor `null`, sin definir o que no es un número SHALL ser un hueco: no se pinta ni cuenta para la escala o la suma. En la burbuja, el resumen y la tabla SHALL leerse «Sin datos».

#### Scenario: Un mes sin datos
- **WHEN** un `LineChart` recibe 40, `null` y 61
- **THEN** la línea no baja a cero y al recorrer el segundo mes se lee «Sin datos»

#### Scenario: Un cero de verdad
- **WHEN** un mes vale 0
- **THEN** la línea baja a cero y se lee «0»

### Requirement: Resumen de barras agrupadas
Con `stacked={false}` y dos series o más, el resumen de `BarChart` SHALL dar cada serie por separado, sin sumarlas entre ellas.

#### Scenario: Ingresos y gastos
- **WHEN** se selecciona marzo, con 2.200 € de ingresos y 1.400 € de gastos
- **THEN** se leen los dos valores y no se lee «3.600 €»

### Requirement: Más porciones que colores
`PieChart` SHALL usar para sus porciones sin color propio los cinco colores de la paleta y un gris, sin repetir. Con más de seis porciones SHALL enseñar las cinco mayores y juntar el resto en «Otros». La tabla para lectores SHALL llevar todas.

#### Scenario: Nueve porciones
- **WHEN** `PieChart` recibe nueve porciones sin color
- **THEN** se ven seis colores distintos y la sexta es «Otros», con la suma de las cuatro menores

#### Scenario: Seis porciones
- **WHEN** recibe seis
- **THEN** se ven las seis con su nombre y no hay «Otros»

### Requirement: Abrir «Otros»
Al pulsar «Otros», con el puntero o el teclado, `PieChart` SHALL enseñar solo sus porciones, con los colores de la paleta y su porcentaje del total, y un botón para volver. Abrir no SHALL llamar a `onSelect`; fijar una porción de dentro SHALL dar su posición en `data`.

#### Scenario: Abrir y volver
- **WHEN** se pulsa «Otros» y después «Volver»
- **THEN** se ven primero sus cuatro porciones y luego las seis de antes, con el foco en «Otros»

#### Scenario: Fijar una de dentro
- **WHEN** con «Otros» abierto se pulsa la porción que está en la posición 7 de `data`
- **THEN** `onSelect` recibe 7

### Requirement: Cambio de estado animado en las gráficas
Seleccionar o soltar una barra, una porción o un anillo, y abrir «Otros», SHALL animarse en 260 ms desde lo que se ve en ese momento. Con movimiento reducido SHALL ser inmediato, y al cargar no SHALL animarse nada.

#### Scenario: Seleccionar una barra
- **WHEN** se pulsa una barra de `BarChart`
- **THEN** las demás se atenúan poco a poco y acaban en 260 ms

#### Scenario: Movimiento reducido
- **WHEN** el sistema pide reducir el movimiento
- **THEN** el cambio se ve en el acto

### Requirement: Gráficas en un sitio estrecho
A 320 px, ninguna gráfica SHALL salirse de su caja ni cortar un nombre que no se pueda leer en otra parte. La leyenda a la derecha SHALL pasar debajo si no quedan 320 px para el dibujo. El texto del centro de `PieChart` y `ActivityGauge` no SHALL pisar el anillo.

#### Scenario: Leyenda a la derecha
- **WHEN** un `LineChart` con `legend="right"` se ve a 320 px
- **THEN** el dibujo ocupa todo el ancho y la leyenda va debajo

#### Scenario: Radar con nombres largos
- **WHEN** un eje de `RadarChart` se llama «Relación calidad y precio» a 320 px
- **THEN** se lee entero y la página no se ensancha

#### Scenario: Cifra larga en el centro
- **WHEN** el centro de un `PieChart` es «1.234.567 €»
- **THEN** cabe dentro del hueco

### Requirement: Lista compacta en las gráficas circulares
Cada fila de la lista de `PieChart` y `ActivityGauge` SHALL medir 28 px con un nombre de una línea, también en pantallas táctiles.

#### Scenario: Seis porciones en un móvil
- **WHEN** se ve un `PieChart` con seis porciones a 360 px
- **THEN** la lista mide 168 px de alto

### Requirement: Gráfica sin datos
Sin datos, `LineChart`, `BarChart`, `PieChart` y `RadarChart` SHALL enseñar «Sin datos» o el contenido de `empty`, sin una escala inventada y con el mismo alto.

#### Scenario: Sin etiquetas
- **WHEN** `LineChart` recibe `labels` vacío
- **THEN** se lee «Sin datos» y no hay números en el eje

#### Scenario: Circular a cero
- **WHEN** todas las porciones de `PieChart` valen 0
- **THEN** se ve un anillo gris y se lee «Sin datos»
