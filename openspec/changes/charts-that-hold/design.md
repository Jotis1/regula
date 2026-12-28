# Diseño

## Las barras horizontales

Una prop, `orientation`, como en `Tabs` y `ProgressSteps`; por defecto, `vertical`. Todo lo demás funciona igual: apiladas o agrupadas, negativos, leyenda, burbuja, selección, resumen y títulos de los ejes.

- El nombre va a la izquierda, en dos líneas como mucho, y ocupa hasta el 40 % del ancho. Lo que no quepa se corta, y entero se lee en la burbuja, en el resumen y en la tabla para lectores.
- La escala va debajo, y las líneas de referencia son verticales. Si sus números no caben, se saltan algunos.
- Sin `height`, el alto sale de cuántas barras hay: 44 px por barra, para poder tocarlas con el dedo. Con `height`, manda la app.
- El orden es el de `labels`, de arriba abajo. No se ordena por tamaño: eso lo decide la app.
- Las flechas arriba y abajo recorren las barras. Izquierda y derecha también, como hasta ahora.
- `marker` pone su burbuja en la punta de la barra, sin línea.

No cambia sola de vertical a horizontal en un móvil. El alto es distinto y la página saltaría, y las barras por meses se leen mejor en vertical. La ficha recomienda la horizontal para categorías.

## El dato que falta

`null`, `undefined`, `NaN` y una serie más corta que sus etiquetas son lo mismo: falta el dato. No cuenta para la escala ni para la suma.

- `LineChart`: la línea y su relleno se cortan. Un punto suelto entre dos huecos se ve como un punto.
- `BarChart`: no hay barra. El total de una pila suma lo que hay.
- `RadarChart`: el polígono se salta ese eje.
- En la burbuja, en lo que se anuncia, en el resumen y en la tabla se lee «Sin datos». Al medir un tramo que empieza o acaba en un hueco, también.

Un cero escrito por la app sigue siendo un cero. En `PieChart` y `ActivityGauge`, un dato que no es un número sigue contando como cero: ahí un hueco no se puede dibujar.

## El resumen de las barras agrupadas

Apiladas, las series son partes de un total y se suman. Agrupadas, son cosas que se comparan: se lee cada una con su valor y cuánto cambia frente a la barra anterior. Con varias barras seleccionadas, cada serie da su suma.

## «Otros»

La paleta tiene cinco colores, y «Otros» lleva un gris: seis en total, sin repetir. Con más de seis porciones se quedan las cinco mayores, en su orden, y el resto se junta en «Otros», al final. Con seis justas no se junta nada: la menor va en gris con su nombre. Solo pasa si alguna de las que sobran no lleva color propio.

Al pulsar «Otros», en el dibujo o en la lista, se abre: las demás se encogen hasta desaparecer y las suyas ocupan todo el anillo, con los colores de la paleta desde el primero. La lista enseña solo esas, con el porcentaje del total, y su primera fila es un botón «Volver». Escape también vuelve. La lista guarda su alto, para que la página no salte. Si dentro hay más de seis, hay otro «Otros».

Abrir no es seleccionar: no llama a `onSelect`. Dentro, cada porción se fija como siempre y da su posición en `data`. Si `selected` señala una que está dentro, la gráfica sale ya abierta. El foco pasa a «Volver» al abrir y a «Otros» al volver.

Con `interactive={false}` y sin JavaScript, «Otros» no se abre: es una porción más. La tabla para lectores lleva siempre todas.

En las líneas, las barras y el radar no se agrupa: sumar series puede no tener sentido. Se avisa al desarrollar.

## El cambio de estado

Lo que cambia por un clic, un toque o una tecla se anima con el mismo tiempo que los datos: 260 ms, frenando al final. Al seleccionar una barra, las demás se atenúan poco a poco; al soltarla, vuelven. Lo mismo hacen las porciones, los anillos y las series que se resaltan. Al abrir «Otros» se mueven los números, así que es la misma tarta la que se transforma.

Un clic nuevo parte de lo que se ve en ese momento. Con movimiento reducido el cambio es inmediato, y al cargar no se anima nada. La burbuja y el fondo de lo que se mira aparecen y se van con un fundido, y se deslizan de un sitio a otro en 160 ms (pedido el 2026-12-28, al probarlo). Qué se elige y qué valor se lee sigue siendo inmediato.

## La leyenda a la derecha

Se resuelve con el ancho de la propia gráfica, en CSS: al lado si caben 320 px de dibujo, y si no, debajo. No hace falta JavaScript, así que no salta al cargar.

## Los nombres bajo las barras verticales

Con sitio para 40 px o más por barra salen todos, en dos líneas y cortados si hace falta. Con menos, se saltan algunos, como hasta ahora. En `LineChart` no cambia: ahí las etiquetas son fechas.

## El texto del centro

Se mide y se reduce hasta caber dentro del anillo, sin bajar de 12 px. Si es un texto, el tamaño se calcula ya en el servidor para que no cambie al cargar.

## Las filas de la lista

Hoy miden 36 px, y 44 en pantallas táctiles: con seis porciones, la lista ocupa el doble que el dibujo. Pasan a 28 px en todas partes. Cumple el mínimo de 24 px de la norma, y la porción también se puede tocar en el dibujo. Siguen siendo botones, sin borde ni fondo hasta pasar por encima.

## Sin datos

No hay datos si no hay etiquetas o porciones, si faltan todos los valores o, en la circular, si suman cero. Entonces no se pinta la escala, que sería inventada, y el alto no cambia. Todo a cero en barras y líneas sí son datos y se pinta.
