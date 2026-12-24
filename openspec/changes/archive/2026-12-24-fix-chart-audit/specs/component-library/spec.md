# Spec Delta

## MODIFIED Requirements

### Requirement: Seleccionar en una gráfica
`BarChart` SHALL permitir seleccionar una o varias posiciones, `LineChart` un tramo, y `PieChart` y `ActivityGauge` una parte. Cada una SHALL avisar del cambio con `onSelect` y admitir la selección desde fuera con `selected` o de inicio con `defaultSelected`. En `BarChart` y `LineChart`, una posición que ya no existe SHALL NOT contar: ni atenúa las demás ni sale en `onSelect`.

#### Scenario: Dos gráficas conectadas
- **WHEN** se seleccionan agosto y octubre en un `BarChart` cuyo `onSelect` cambia los datos de un `PieChart`
- **THEN** el `PieChart` pasa a repartir la suma de esos dos meses

#### Scenario: Selección desde fuera
- **WHEN** el padre pasa `selected` y no lo cambia al recibir `onSelect`
- **THEN** la gráfica sigue enseñando la selección que dice el padre

#### Scenario: Parte fija
- **WHEN** se pulsa una porción de un `PieChart` y se aparta el puntero
- **THEN** su nombre, su valor y su porcentaje siguen en el centro hasta pulsarla otra vez

#### Scenario: Cambiar a un periodo más corto
- **WHEN** está seleccionada la barra 12 y la gráfica pasa a tener tres barras
- **THEN** las tres se ven sin atenuar, y al seleccionar la primera `onSelect` recibe solo su posición

### Requirement: Leyenda que controla las series
En `BarChart`, `LineChart` y `RadarChart`, la leyenda SHALL ocultar o mostrar una serie al pulsar su nombre y resaltarla al pasar o al recibir el foco. Siempre SHALL quedar una serie visible, y ninguna SHALL cambiar de color al ocultar otra. Una serie oculta SHALL seguir oculta por su nombre cuando cambian las series; sin nombre, o con uno repetido, por su posición. `ChartLegend` suelta SHALL ser una lista sin botones salvo que reciba `onToggle`.

#### Scenario: Ocultar una serie
- **WHEN** se pulsa «Hogar» en la leyenda de un `BarChart`
- **THEN** la serie desaparece, la escala se ajusta a las demás y el botón queda sin marcar para los lectores de pantalla

#### Scenario: Última serie
- **WHEN** se pulsa la única serie visible
- **THEN** sigue visible

#### Scenario: Leyenda suelta
- **WHEN** se pinta `ChartLegend` sin `onToggle`
- **THEN** es una lista de nombres con su color, sin nada que reciba el foco

#### Scenario: Llegan otras series
- **WHEN** «Ocio» está oculta entre «Hogar», «Ocio» y «Viajes», y la app quita «Hogar»
- **THEN** «Ocio» sigue oculta y «Viajes» sigue visible

### Requirement: Escala de las gráficas
`BarChart` y `LineChart` SHALL usar una escala que incluye el cero y baja de él si hay negativos, con marcas redondas que no se repiten. `RadarChart` con `max` a cero o menos SHALL usar la misma escala que sin `max`. Un dato que no es un número SHALL contar y escribirse como cero. `LineChart`, `BarChart` y `RadarChart` SHALL mantener el texto a 12 px o más en cualquier ancho una vez activas y SHALL saltarse etiquetas del eje horizontal antes que solaparlas.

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

### Requirement: Número animado
La librería SHALL exportar `AnimatedNumber`, que pinta `value` con `format` (una función u opciones de `Intl.NumberFormat`) y, cuando cambia, pasa por los valores intermedios en 260 ms. Un valor nuevo a mitad SHALL partir del que se ve, y desde algo que no es un número SHALL salir al momento. Un lector de pantalla SHALL encontrar solo el valor final.

#### Scenario: Cambiar de periodo
- **WHEN** el valor de un `MetricCard` es un `AnimatedNumber` que pasa de 184,60 a 1.246,35 euros
- **THEN** la cifra sube hasta «1.246,35 €» y en ningún momento un lector encuentra un valor intermedio

#### Scenario: Página de servidor
- **WHEN** una página de servidor de Next.js pinta `AnimatedNumber` con `format={{ style: "currency", currency: "EUR" }}`
- **THEN** el HTML ya lleva la cifra final, sin errores de hidratación

#### Scenario: Primer dato
- **WHEN** el valor pasa de `NaN` a 5
- **THEN** se lee «5» al momento, sin pasar por «NaN»
