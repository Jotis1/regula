# Diseño

## La foto que no carga

Saberlo necesita JavaScript, y `Avatar` se puede pintar hoy en el servidor sin él. Solo la foto pasa a ser una pieza de cliente, interna; `Avatar` sigue valiendo en un componente de servidor. Al montarse mira también si la foto ya había fallado, porque el fallo puede llegar antes que React. Si cambia `src`, lo intenta de nuevo.

El nombre accesible no cambia: con `alt`, el avatar sigue llamándose igual con foto o con iniciales. En una página de Astro sin isla, una foto rota se sigue viendo rota.

## Quitar con el teclado

`Badge` y `Tag` no saben si la app quitará la etiqueta, ni cuáles tiene al lado. Al pulsar la X se apunta la X de la etiqueta siguiente, o de la anterior si era la última. Si después el botón ya no está en la página y nadie ha movido el foco, el foco va a la apuntada. Sirve con etiquetas hermanas o dentro de una lista. No mueve nada cuando la app coloca el foco por su cuenta, como `TagInput`.

Al quitar la última etiqueta no hay a dónde ir: lo decide la app. Se dice en la ficha.

## Cortar o pasar de línea

Una etiqueta es una pieza de una línea, así que su texto se corta. El lector de pantalla lo lee entero, y la X lo nombra entero. Solo se corta cuando el contenido es texto: con otros nodos dentro, el hueco entre ellos no cambia. El nombre de una persona, un correo o lo que incluye un plan hay que poder leerlos, así que pasan de línea.

## Las iniciales y «+N»

Se cuentan letras y no bytes, para no partir un emoji. Lo que empieza por «+» se escribe entero, porque así se ponía hasta ahora el resto de un grupo, y sigue valiendo.

`max` cuenta personas: con `max={5}` y 14 personas salen cinco y «+9». El lector de pantalla oye «9 más». Desde 100 se escribe «+99». Sin `max`, el grupo enseña a todos, como hoy.

## El contador a 0

Cero notificaciones no es un aviso. No se pinta la insignia ni se anuncia, y si hay `status`, vuelve su punto.

## El destello en Firefox

Firefox pinta un fotograma con el tamaño final cuando la entrada es una transición desde `@starting-style` que cambia posición o tamaño: 40 de 40 veces en una página aislada. Con `opacity` no pasa, y con `@keyframes` tampoco. Las tres entradas pasan a `@keyframes`, en `styles.css`, con los mismos tiempos y curvas. Las que solo cambian la opacidad se quedan como están, y también las de Stream que se desplazan, porque en ese fotograma son transparentes.

Pasa cuando algo mide la página en el momento de entrar, que es lo que hace el test nuevo en los tres navegadores.

## La X

El área crece con un pseudoelemento de 24 px alrededor del dibujo. El alto de la etiqueta y su aspecto no cambian.
