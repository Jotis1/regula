# Diseño

## El alto de `Modal`

El panel es una columna con el alto máximo de la ventana menos su margen. Con `contained`, que es para vistas previas, no hay límite: no hay ventana que respetar. Solo se desplaza `children`. Así la X y los botones se ven siempre. `media` va con la cabecera y no se encoge; en una ventana muy baja, donde ni la cabecera ni el pie caben, se desplaza el panel entero.

La zona que se desplaza tiene que poder usarse con teclado aunque no lleve ningún control dentro, y no debe recortar el anillo de foco de un campo pegado al borde.

## Botones que no caben

Se decide por el espacio que hay, no por el ancho de la ventana: un `Modal` estrecho en el ordenador tiene el mismo problema. Los botones pasan a otra línea cuando no caben, y cada uno ocupa el ancho entero.

El principal se escribe el último y se ve arriba, que es donde se espera en el móvil. El orden con Tab sigue siendo el del código, primero el secundario. Se acepta: son dos o tres botones juntos, y cambiar el orden del código cambiaría también el del ordenador.

## Ayuda al tocar

`HelpIcon` solo sirve para abrir su ayuda, así que tocarlo tiene que abrirla. Sigue siendo un `Tooltip`: mismo aspecto y mismo anuncio en los lectores de pantalla. Con ratón y teclado no cambia nada. Se cierra al tocar otra vez, al tocar fuera, al desplazar la página o con Escape.

El icono se ve de 16 px, pero su zona para tocar pasa a 24 px sin mover lo que tiene alrededor.

## Título y X

La cabecera deja libre el sitio de la X cuando hay `onClose`. Con la cabecera centrada, el hueco va a los dos lados para que el título siga en el centro.
