# Diseño

## Avisos sobre un modal

Una capa abierta esconde el resto de la página a los lectores de pantalla y cierra al pulsar fuera. React Aria deja aparte lo que lleva `data-react-aria-top-layer`: ni lo esconde ni cuenta como pulsar fuera. La región de avisos lo lleva, y se pinta por encima de las capas. Sigue dejando pasar los clics donde no hay aviso.

El foco no se mueve al aviso cuando sale. Con el teclado se puede llegar a él desde el modal si el navegador y React Aria lo permiten; si no, basta con cerrar la capa, porque un aviso con botones no se cierra solo. Se comprueba al aplicar y se cuenta en la ficha.

## Cambiar un aviso

`update(id, props)` mezcla las props nuevas con las que tenía: `update(id, { progress: 60 })` basta. Si el aviso ya no está o se está yendo, no hace nada, como `dismiss`.

Un aviso con `progress` menor que 100 no se cierra solo, porque lo que cuenta no ha terminado. Al cambiar un aviso, su tiempo empieza de nuevo: el texto es otro y hay que poder leerlo. Un cambio de color a `error` se anuncia al momento, como un error nuevo.

## El foco al cerrar

Solo se mueve si estaba dentro del aviso que se cierra. Va al botón de cerrar del aviso siguiente, o del anterior si era el último. Sin más avisos, vuelve al elemento que lo tenía antes de entrar en la región, si sigue en la página.

## Una pila alta

La región no pasa del alto de la ventana. El aviso más nuevo queda a la vista, y los demás se alcanzan desplazando. No se cierra ninguno por no caber: puede tener botones sin contestar.

## Porcentajes

Se redondea lo que se ve y lo que se anuncia, no el ancho de la barra. Es lo que hace `ProgressCircle` con su texto.

## La burbuja

Se desplaza lo justo para no salirse de la barra. Cerca de los extremos deja de estar centrada sobre el final.
