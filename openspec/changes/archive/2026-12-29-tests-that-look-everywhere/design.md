# Diseño

## La batería

Amplía `playground-canvas.spec.ts`, que ya recorre los 146 componentes a 1440 px, en vez de añadir otro recorrido. Cada página se abre una vez por ancho y se miran varias cosas. El mensaje de un fallo dice el componente, el ancho, la clase de fallo y el elemento.

| Clase de fallo | Dónde |
| --- | --- |
| Se sale por cualquiera de los dos lados | 320, 390, 768 y 1280 px, tres navegadores |
| Un panel no cabe ni se desplaza | 320 x 568 y 1040 x 600, tres navegadores |
| Dos textos o controles se pisan | Los cuatro anchos, Chromium |
| Algo salta al hidratar o al elegir | 390 y 1280 px, Chromium |
| El foco no vuelve al cerrar | Un ancho, tres navegadores |
| Un icono pierde su proporción | Los cuatro anchos, Chromium |

Lo que se corta o se pisa a propósito va en una lista corta de excepciones con su motivo. Un test comprueba que cada excepción siga haciendo falta.

## Orden

Primero la batería avisa sin bloquear dentro de la propia rama, se limpian los avisos falsos y se arreglan los fallos de verdad. Luego bloquea. Solo entonces se borran los tests viejos.

## Lo que se queda como está

El teclado, los valores, el envío de un formulario, los gestos y el movimiento son de cada componente. Sus tests se quedan.

## Repetir los tests nuevos

Se repiten los archivos de test que cambian en la PR, con un tope de tiempo. Si cambia algo común a todos, no se repite todo: se dice en el registro.

## Riesgos

- Firefox y WebKit con una muestra: un fallo de la web en Safari puede verse ya en `main`. Se acepta porque `main` lo pasa todo antes de publicar.
- Los minutos son cálculos. Se mide después con la mediana de veinte ejecuciones y se cuenta.
- El tiempo de abrir cada panel no está medido.
