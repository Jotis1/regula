# Spec Delta

## MODIFIED Requirements

### Requirement: Gráficas con la paleta de series
LineChart, BarChart, PieChart, RadarChart y ActivityGauge SHALL asignar por defecto, en este orden, `utility-brand-600`, `utility-pink-500`, `utility-sky-500`, `utility-orange-500` y `utility-purple-400`, y SHALL mostrar leyenda por defecto cuando haya dos series o más. ActivityGauge SHALL mostrarla solo si se pide.

#### Scenario: Tres series
- **WHEN** se pinta un `LineChart` con tres series sin `legend`
- **THEN** las líneas usan los tres primeros colores de la paleta y aparece la leyenda

#### Scenario: Una sola serie
- **WHEN** se pinta un `BarChart` con una serie sin `legend`
- **THEN** no aparece la leyenda

#### Scenario: Daltonismo
- **WHEN** se simula protanopia o deuteranopia sobre dos colores vecinos de la paleta, o sobre el último y el primero, en claro y en oscuro
- **THEN** su diferencia es de 8 o más (ΔE en OKLab × 100)

#### Scenario: Color propio
- **WHEN** una serie trae `color`
- **THEN** se pinta con ese color y las demás conservan el de su posición

### Requirement: Estados comunes de interacción
Los controles SHALL mostrar hover cambiando el fondo o el texto un escalón, deshabilitado al 50 % de opacidad en todo el control y foco de teclado con `focus-ring-shadow` (`focus-ring-error-shadow` si hay error), salvo los campos de formulario, cuyo foco es solo el borde de 2px `border-brand` (`border-error` si hay error), como en el Figma, con transiciones de color de 100-150 ms. Cualquier otro movimiento SHALL cumplir `STA-003`, y la entrada y salida de la familia Stream, su requisito propio.

#### Scenario: Foco con teclado
- **WHEN** el usuario llega a un `Input` con Tab
- **THEN** el borde del control pasa a 2px `border-brand` y no hay anillo de foco por fuera, ni con teclado ni con ratón

#### Scenario: Foco con teclado en un botón
- **WHEN** el usuario llega a un `Button` con Tab
- **THEN** el botón muestra el anillo de foco `focus-ring-shadow`

#### Scenario: Deshabilitado
- **WHEN** un `Button` tiene `disabled`
- **THEN** se pinta al 50 % de opacidad, no responde a clics y no recibe foco

## ADDED Requirements

### Requirement: Recorrer los datos de una gráfica
`BarChart`, `LineChart` y `RadarChart` SHALL enseñar, al pasar el ratón, tocar o recorrer con las flechas, una burbuja con la etiqueta y el valor de cada serie visible en esa posición. La burbuja SHALL quedar dentro del ancho de la gráfica.

#### Scenario: Pasar el ratón por un mes
- **WHEN** el puntero está sobre octubre en un `LineChart` con dos series, lejos de las líneas
- **THEN** se ven la guía vertical en octubre y una burbuja con el valor de las dos series

#### Scenario: Tocar en el móvil
- **WHEN** se toca una barra a 360 px
- **THEN** la burbuja aparece y sigue visible al levantar el dedo, hasta tocar fuera

#### Scenario: Total de una pila
- **WHEN** se recorre un `BarChart` apilado con varias series visibles
- **THEN** la burbuja termina con el total

### Requirement: Gráficas con teclado
Cada gráfica interactiva SHALL poder usarse entera con teclado: las flechas, Inicio y Fin recorren, Intro o Espacio seleccionan y Escape quita la burbuja y la selección. Lo recorrido SHALL anunciarse a los lectores de pantalla.

#### Scenario: Recorrer y seleccionar
- **WHEN** el foco entra en un `BarChart` y se pulsan flecha izquierda e Intro
- **THEN** queda seleccionada la penúltima barra, y su etiqueta y sus valores se anuncian

#### Scenario: Medir con teclado
- **WHEN** en un `LineChart` se pulsa Mayúsculas y flecha izquierda tres veces
- **THEN** queda medido un tramo de tres pasos

#### Scenario: Circular sin leyenda
- **WHEN** un `PieChart` lleva `legend={false}`
- **THEN** sus porciones se pueden recorrer y seleccionar igualmente con teclado

### Requirement: Seleccionar en una gráfica
`BarChart` SHALL permitir seleccionar una o varias posiciones, `LineChart` un tramo, y `PieChart` y `ActivityGauge` una parte. Cada una SHALL avisar del cambio con `onSelect` y admitir la selección desde fuera con `selected` o de inicio con `defaultSelected`.

#### Scenario: Dos gráficas conectadas
- **WHEN** se seleccionan agosto y octubre en un `BarChart` cuyo `onSelect` cambia los datos de un `PieChart`
- **THEN** el `PieChart` pasa a repartir la suma de esos dos meses

#### Scenario: Selección desde fuera
- **WHEN** el padre pasa `selected` y no lo cambia al recibir `onSelect`
- **THEN** la gráfica sigue enseñando la selección que dice el padre

#### Scenario: Parte fija
- **WHEN** se pulsa una porción de un `PieChart` y se aparta el puntero
- **THEN** su nombre, su valor y su porcentaje siguen en el centro hasta pulsarla otra vez

### Requirement: Resumen de la selección
`BarChart` y `LineChart` SHALL describir la selección con texto debajo del dibujo, con un botón para quitarla, y SHALL reservar su sitio para que la página no salte.

#### Scenario: Un mes
- **WHEN** se selecciona octubre, con 1.005 €, y septiembre suma 940 €
- **THEN** el resumen dice el total de octubre y que son 65 € más que en septiembre

#### Scenario: Varios meses
- **WHEN** se seleccionan dos meses que suman 2.128 €
- **THEN** el resumen dice cuántos meses son, su suma y su media

#### Scenario: Serie oculta
- **WHEN** se oculta una serie con un mes seleccionado
- **THEN** el resumen se recalcula sin esa serie

### Requirement: Medir y ampliar un tramo
`LineChart` SHALL medir la diferencia de cada serie visible entre dos posiciones al arrastrar de una a otra, en valor y en porcentaje, y SHALL ofrecer ampliar ese tramo y volver a verlo todo. En táctil, arrastrar en vertical SHALL seguir desplazando la página.

#### Scenario: Medir
- **WHEN** se arrastra de febrero, con 880 €, a agosto, con 1.240 €
- **THEN** el resumen dice +360 € y +41 %

#### Scenario: Partir de cero
- **WHEN** el valor del principio del tramo es 0
- **THEN** el resumen enseña la diferencia sin porcentaje

#### Scenario: Ampliar
- **WHEN** se amplía el tramo de febrero a agosto
- **THEN** solo se ven esos meses, la escala se ajusta a ellos y hay un botón para ver todos

### Requirement: Leyenda que controla las series
En `BarChart`, `LineChart` y `RadarChart`, la leyenda SHALL ocultar o mostrar una serie al pulsar su nombre y resaltarla al pasar o al recibir el foco. Siempre SHALL quedar una serie visible, y ninguna SHALL cambiar de color al ocultar otra. `ChartLegend` suelta SHALL ser una lista sin botones salvo que reciba `onToggle`.

#### Scenario: Ocultar una serie
- **WHEN** se pulsa «Hogar» en la leyenda de un `BarChart`
- **THEN** la serie desaparece, la escala se ajusta a las demás y el botón queda sin marcar para los lectores de pantalla

#### Scenario: Última serie
- **WHEN** se pulsa la única serie visible
- **THEN** sigue visible

#### Scenario: Leyenda suelta
- **WHEN** se pinta `ChartLegend` sin `onToggle`
- **THEN** es una lista de nombres con su color, sin nada que reciba el foco

### Requirement: Animación de los datos
Las gráficas SHALL animar el paso de los valores anteriores a los nuevos al ocultar una serie, cambiar entre apiladas y agrupadas, ampliar un tramo o recibir datos nuevos, en 300 ms como mucho. Una acción nueva SHALL partir de lo que se ve en ese momento. Nada SHALL moverse al cargar ni sin una acción o un dato nuevo.

#### Scenario: Cambio a mitad de animación
- **WHEN** se oculta una serie y se vuelve a mostrar antes de que termine
- **THEN** la gráfica vuelve desde donde estaba, sin saltos

#### Scenario: Movimiento reducido
- **WHEN** el sistema pide movimiento reducido
- **THEN** cada cambio aparece de golpe en su estado final

#### Scenario: Burbuja y resaltado
- **WHEN** el puntero cambia de mes
- **THEN** la burbuja y la guía cambian al instante, sin transición

### Requirement: Escala de las gráficas
`BarChart` y `LineChart` SHALL usar una escala que incluye el cero y baja de él si hay negativos, con marcas redondas que no se repiten. `LineChart`, `BarChart` y `RadarChart` SHALL mantener el texto a 12 px o más en cualquier ancho una vez activas y SHALL saltarse etiquetas del eje horizontal antes que solaparlas.

#### Scenario: Negativos
- **WHEN** los valores van de -240 a 180
- **THEN** las barras negativas bajan desde la línea del cero y el eje enseña números negativos

#### Scenario: Máximo pequeño
- **WHEN** el mayor valor es 1
- **THEN** cada marca del eje enseña un número distinto

#### Scenario: Móvil
- **WHEN** una gráfica con doce meses se ve a 360 px
- **THEN** el texto mide 12 px y las etiquetas no se solapan

### Requirement: Dibujo de las gráficas
`BarChart` SHALL redondear solo los extremos de la pila que no tocan el cero y separar los tramos 2 px. `LineChart` SHALL marcar con un punto solo el final y la posición recorrida, medida o señalada con `marker`. `RadarChart` SHALL pintar su escala por encima de los polígonos. `PieChart` SHALL dibujar bien cualquier porción, por pequeña que sea, y omitir las de valor cero.

#### Scenario: Última serie a cero
- **WHEN** la última serie de una pila vale 0 en un mes
- **THEN** esa barra acaba redondeada en la serie anterior

#### Scenario: Porción diminuta
- **WHEN** una porción es el 0,1 % del total
- **THEN** se dibuja sin deformar las demás y su valor se lee en la lista

#### Scenario: Escala del radar
- **WHEN** tres polígonos cubren el eje de arriba
- **THEN** los números de la escala se leen enteros

### Requirement: Valores en la leyenda de la circular
La leyenda de `PieChart` y de `ActivityGauge` SHALL enseñar el nombre, el valor y el porcentaje de cada parte, y SHALL resaltarla en el dibujo al pasar o al recibir el foco. El dato resaltado SHALL ocupar el centro.

#### Scenario: Pasar por la lista
- **WHEN** el puntero está sobre «Ocio» en la lista de un `PieChart`
- **THEN** su porción destaca y el centro dice «Ocio», su valor y su porcentaje

#### Scenario: Sin nada resaltado
- **WHEN** no hay ninguna parte resaltada ni seleccionada
- **THEN** el centro enseña `center`, y en `ActivityGauge` `label` y `value`

### Requirement: Formato serializable en las gráficas
`format` SHALL admitir una función o un objeto con opciones de `Intl.NumberFormat`. Con el objeto, la gráfica SHALL enseñar los mismos textos en una página de servidor de Next.js, en una isla de Astro y en un componente de cliente. Sin `format`, los números SHALL salir con los separadores del idioma del catálogo.

#### Scenario: Página de servidor de Next.js
- **WHEN** una página de servidor pinta `BarChart` con `format={{ style: "currency", currency: "EUR" }}`
- **THEN** compila, los valores salen en euros y la gráfica es interactiva sin avisos en consola

#### Scenario: Isla de Astro
- **WHEN** una página Astro pinta esa gráfica con `client:visible` y se oculta una serie
- **THEN** las marcas nuevas del eje siguen saliendo en euros

### Requirement: Gráficas sin JavaScript
Las gráficas SHALL pintarse en el servidor con su dibujo, su leyenda y su tabla, y activarse sin que cambie el alto de la página. Con `interactive={false}` SHALL quedar como dibujo, sin controles, resumen ni nada que reciba el foco.

#### Scenario: Astro sin directiva
- **WHEN** una página Astro pinta `LineChart` sin directiva `client:*`
- **THEN** se ven las líneas, los ejes y la leyenda

#### Scenario: Activación
- **WHEN** una gráfica se activa a 360 px
- **THEN** ocupa el mismo alto que antes de activarse

#### Scenario: Dentro de una maqueta
- **WHEN** un `LineChart` con `interactive={false}` va dentro de una pantalla de muestra
- **THEN** el tabulador no se detiene en él

### Requirement: Tabla de valores de las gráficas
Las cinco gráficas SHALL llevar sus valores, ya formateados, en una tabla para lectores de pantalla con el nombre de la gráfica, incluidas las series ocultas desde la leyenda.

#### Scenario: Barras
- **WHEN** un lector de pantalla llega a un `BarChart` con doce meses y tres series
- **THEN** encuentra una tabla con una fila por mes y una columna por serie
