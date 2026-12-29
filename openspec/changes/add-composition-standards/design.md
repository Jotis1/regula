# Diseño

## Receta, no plato

El dueño pidió normas generales: qué falla de verdad y por qué, para que quien compone lo aplique a su caso. Por eso ninguna nombra un componente, un número de elementos ni un color. Los casos concretos van en los dibujos y en las recetas.

## De dónde salen

- Las correcciones que el dueño ha dado desde noviembre.
- La prueba a ciegas del 2026-12-29.
- Dos investigaciones, con libros y sistemas de diseño conocidos. Se escribe con palabras propias. No se cita una cifra que no se haya leído en su fuente.
- La lista la cerró un segundo modelo, que miró las capturas antes de leer nada. De veinte pasaron a ocho. Se añadieron la 9 y la 10: la preocupación por las webs iguales y la corrección que más se repite.

## La norma 4 y `COL-002`

`COL-002` dice cuánto color de marca hay en una vista. La 4 dice qué pasa dentro de un bloque de color. Se enlazan y no se juntan.

## La norma 10 y las de estados

`STA-003` y `STA-006` dicen cómo se anima. La 10 dice que lo de alrededor se queda quieto, haya animación o no. No vale para lo que crece porque alguien lo pide, como un acordeón: ahí lo de abajo tiene que bajar.

## Nivel

Las diez son «debería». Se comprueban mirando, y dos personas pueden verlo distinto. Una web puede saltarse una con motivo.

## Las recetas

Cada receta cabe en una pantalla: a qué viene quien entra, qué se ve primero, un orden de partida, qué suele sobrar y con qué piezas de Regula se hace. La de portada añade las preguntas que hay que contestar antes: quién entra, qué tiene que recordar, qué se puede enseñar de verdad, qué tiene que no tenga otro y qué no se puede inventar. Lo que no se sepa se pregunta (`AGT-015`).

Están en `/recipes/`, dentro de «Empezar». Se descartó ponerlas en Normas: son un punto de partida, y como normas fabricarían la plantilla que se quiere evitar.

## Una sola llamada

`get_guide` con el nombre de una receta devuelve la receta y, al final, las diez normas con su enunciado. Las instrucciones del servidor dicen que antes de componer una página se pida la suya, o la norma de composición si no hay receta.

## El índice ligero

`list_standards` sin `area` devuelve, por área, su identificador, su título, su dirección y una línea por norma: identificador y título. El nivel solo se escribe si no es «debe». Sin sangrado. Se mide en un test: con todas las normas, menos de 25.000 caracteres.

## Antes de publicar

Se repite la prueba a ciegas con las normas ya escritas, y con una pantalla de app además de una portada. Si el dueño no nota diferencia, no se publican.

Resultado, el 2026-12-29: notó diferencia, pero no siempre a favor. En la portada prefirió la hecha sin las normas, porque el dibujo de la otra le quitaba sitio al texto; de la hecha con ellas eligió el precio y, por poco, la pantalla de app. Con una prueba de cada no se puede concluir más. Decidió publicarlas como recomendaciones, con dos retoques sacados de sus comentarios (`CPS-003` y la receta del panel), y no repetir la prueba.

## Riesgos

- Que las recetas igualen las webs que quieren distinguir. Por eso van con preguntas y con la norma 9.
- Que un agente no pida la receta. La prueba lo enseña: se mira qué ha llamado cada uno.
