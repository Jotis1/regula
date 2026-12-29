# Diseño

## Enlaces en `Dropdown`

Una opción con `href` es un enlace de verdad: se puede abrir en otra pestaña. `onSelect` se llama también, por si la app quiere cerrar algo. No se combina con `selectedValue`, porque un enlace no es una elección. La dirección la escribe la app, como en `Button`.

## Una opción desactivada

Se ve atenuada, las flechas la saltan y se anuncia como desactivada. Es lo mismo que hace `ContextMenu`.

## Buscar palabras

Una opción sale si contiene todas las palabras escritas, en su etiqueta, su descripción o sus `keywords`. El orden de los resultados no cambia. Buscar con erratas se descarta: con listas cortas trae más ruido que aciertos.

## El atajo de `CommandMenu`

`shortcut` es solo el texto que se ve. El valor por defecto sigue siendo «⌘K», así que nadie nota nada hasta que lo cambia. El atajo lo sigue registrando la app.

## Carpetas abiertas

`open` es la lista de ids abiertos, y `onOpenChange` recibe la lista entera. `defaultOpen` sigue igual. Vale en los dos tipos de árbol. Con `open`, abrir una carpeta desde la app se anima igual que al pulsarla.
