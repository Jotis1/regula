# Diseño

## El panel de fechas en una pantalla estrecha

Con menos de 640 px, los atajos pasan a una fila que se desplaza encima del calendario, y las horas, a otra debajo. Las celdas reparten el ancho y no pasan de 40 px. En escritorio no cambia nada.

Abrirlo siempre como modal en el móvil se descarta: cambiaría dónde aparece en todas las apps, y el panel ya cabe junto a su campo.

## Un rango obligatorio

`DatePicker` con `range` sigue sin enviar nada en el formulario. Con `required` impide enviarlo vacío y escribe el error, igual que `MultiSelect`, con la misma pieza interna. «Quitar» solo sale cuando hay fechas y el rango no es obligatorio, y se confirma con Aplicar, como todo lo del panel.

## Colores cortos

Las props y las muestras admiten tres o seis cifras. Mientras se escribe en el campo, tres cifras pueden ser el principio de seis, así que las cortas se toman al salir o con Enter. `onChange` siempre recibe seis.

## Lo que la app no sabía

`onGradientChange` recibe la forma como segundo argumento y `onImageAdjust` recibe el relleno, también como segundo. Así, quien ya los usa no cambia nada. `defaultGradientKind` pone la forma inicial.

## Direcciones seguras

Una función interna decide si una dirección vale: `http`, `https`, `mailto`, `tel`, o una ruta de la misma web (`/`, `#`). Las imágenes, solo `http`, `https` o una ruta. Si no lleva protocolo y parece un dominio, se añade `https://`. Todo lo demás se rechaza, en vez de tener una lista de lo prohibido que siempre se queda corta.

Es una ayuda para quien escribe, no una limpieza: la app sigue teniendo que limpiar el HTML antes de guardarlo o pintarlo.

## Pegar

Lo pegado o soltado se lee en un documento aparte, que no ejecuta nada. De ahí se copian párrafos, saltos, negrita, cursiva, subrayado, listas y enlaces seguros, sin atributos. Las imágenes solo se conservan si la barra tiene el botón de imagen y su dirección vale. Se inserta como una edición más, así que Deshacer funciona.

Pegar solo texto se descarta: perdería las listas y los enlaces, que es lo que más se copia de un documento.
