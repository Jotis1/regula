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
Con más de cinco porciones sin color propio, `PieChart` SHALL enseñar las cuatro mayores y juntar el resto en «Otros». Al seleccionarla, `onSelect` SHALL dar `data.length`. La tabla para lectores SHALL llevar todas.

#### Scenario: Siete porciones
- **WHEN** `PieChart` recibe siete porciones sin color
- **THEN** se ven cinco colores distintos y la quinta es «Otros», con la suma de las tres menores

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

### Requirement: Gráfica sin datos
Sin datos, `LineChart`, `BarChart`, `PieChart` y `RadarChart` SHALL enseñar «Sin datos» o el contenido de `empty`, sin una escala inventada y con el mismo alto.

#### Scenario: Sin etiquetas
- **WHEN** `LineChart` recibe `labels` vacío
- **THEN** se lee «Sin datos» y no hay números en el eje

#### Scenario: Circular a cero
- **WHEN** todas las porciones de `PieChart` valen 0
- **THEN** se ve un anillo gris y se lee «Sin datos»
