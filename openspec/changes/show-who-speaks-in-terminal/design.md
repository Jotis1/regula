# Diseño

La persona dueña del repo eligió la versión C de una maqueta con tres, el 2026-12-28.

## La banda

Va de borde a borde del texto y sobresale 8 px a cada lado, lo mismo que el marco de `Spotlight`, para que lo escrito siga alineado con las demás líneas. Varias líneas `> ` seguidas forman una sola banda. Con `step`, la banda no se sale del marco.

## El icono

`agentIcon` admite un componente o un nodo, como las demás props de icono del paquete. Mide 14 px y ocupa la columna de dos letras que hoy ocupa el punto, así que el texto no se mueve al ponerlo. Es decorativo.

Vale para toda la terminal: en una sesión habla un solo agente. El logo se importa de `@jotis-me/assets/logos`, y el paquete de componentes no depende de él.

## Quién habla

Hoy el signo está oculto para los lectores de pantalla, y nada dice de quién es cada línea. Dos textos nuevos en el catálogo, que se cambian con `labels`: «Tú» y «Agente». Van delante de la línea, como «Hecho» o «Error».

## Líneas con palabras

Los signos hay que saberlos, y el editor no ayuda a escribirlos. Con palabras, el editor las propone y explica cada una. La persona dueña del repo lo aprobó el 2026-12-28 y pidió que cubriera todo lo que puede salir en una consola.

- Un objeto lleva una sola palabra. Un texto con saltos de línea ocupa varias líneas y solo la primera lleva el signo.
- Un texto suelto es para pegar una sesión copiada de una consola, y se interpreta como hasta ahora.
- `info` lleva una «i» y el azul de los datos. `question` lleva un signo de interrogación, y sin `answer` sigue esperando.
- `content` cubre lo que no está en la lista. Lo que lleva dentro no se teclea con `typing`: sale de golpe.

Los colores salen de los tokens de cada tema. No hay una prop de color por línea: para eso está `content`.

## El logo de la portada

El de Claude, porque el comando que la portada enseña para conectar el servidor es el de Claude Code. El título de la ventana sigue siendo «tu agente»: el servidor vale para cualquiera.
