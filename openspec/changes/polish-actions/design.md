# Diseño

## Cargar sin perder el foco

`Button` se puede pintar en un Server Component, y ahí no caben manejadores de eventos. Parar la pulsación necesita uno, así que el `<button>` de un `Button` con la prop `loading` (sea `true` o `false`) lo pinta una pieza interna de cliente. Es la misma antes, durante y después de cargar: si cambiara, React montaría otro botón y el foco se perdería igual. Sin `loading`, el HTML y el coste son los de ahora.

Parar el `click` basta para el formulario: Intro en un campo dispara un `click` en su botón de enviar.

**Descartado:** dejar `disabled` y devolver el foco al terminar. Se movería el foco de quien ya está en otro sitio, y mientras carga no estaría en ninguno.

## El aviso de `CopyValue`

`CopyTooltip` ya anuncia cada copia. `CopyValue` tiene su propio aviso invisible, que solo habla si nadie más escucha las copias: así no se oye dos veces.

## `ButtonGroup` en una caja estrecha

El desplazamiento va en una capa interior, para que el borde siga quieto y entero. Esa capa recorta el anillo de foco, así que dentro del grupo el anillo tiene que seguir viéndose entero, también en el primer botón y en el último. Al enfocar una opción con el teclado, se desplaza hasta verse.
