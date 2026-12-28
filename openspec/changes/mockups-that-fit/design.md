# Diseño

## ScaledPreview

Sin `box`, la escala sale del ancho del contenedor con CSS: `scale(min(1, tan(atan2(100cqw, <ancho>px))))`. En una prueba dio el ancho exacto en Chromium, Firefox y WebKit. No mide nada con JavaScript y sale bien desde el servidor.

El alto es el del contenedor. Si el contenedor no tiene, como en una columna, `contentHeight` le da la proporción.

Con `box` funciona como hoy.

## Maquetas de dispositivos

La pantalla recorta sin poder desplazarse (`overflow: clip`). Así Tab no mueve el dibujo. Un botón que no cabe sigue siendo un botón que no se ve, y por eso la ficha pide `inert` para una muestra. Los ejemplos de la web lo llevan.

No se pone `inert` por defecto: rompería a quien tenga dentro algo que se usa.

`srcDark` pinta dos imágenes y cada tema enseña la suya, como los logos. La escondida solo se ahorra la descarga con `loading="lazy"`, y la ficha lo dice.

## BackgroundPattern

El SVG ocupa todo el contenedor y el dibujo se repite con un `<pattern>`. El origen va en el centro, para que las casillas de `grid-check` sigan centradas y la cuadrícula no baile al cambiar el ancho.

`tech-grid` repite un trozo de 24 por 24 puntos. Hoy es más denso arriba. Un trozo repetido no puede serlo, así que ese efecto lo da un fundido hacia abajo.

Con `width` y `height` se dibuja a esa medida, como hoy. `circles` y `squares` no cambian.

## CreditCard

El ancho pasa a ser un máximo. El alto no cambia. Los colores se imprimen con `print-color-adjust: exact`.

En los temas con banda vertical, los grupos ocultos del número llevan menos puntos y la empresa se corta antes de la banda.

## BKG-003

La norma nació para que una pantalla enseñada no se quede vieja. En un marco de navegador se cumple sin esfuerzo, porque dentro cabe la interfaz real. Una maqueta de portátil o de teléfono sirve para presentar la app, a veces una que no es web, y ahí la captura es lo normal. La norma pide entonces lo que evita sus dos problemas: que siga el tema y que tenga al menos el doble de píxeles que su hueco.
