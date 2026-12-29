# Diseño

## El hueco del código

`onChange` da el código sin huecos, así que el padre no puede devolver dónde está el hueco. El componente guarda sus casillas y las usa mientras digan lo mismo que `value`; si `value` dice otra cosa, manda `value`. El contrato de `onChange` no cambia.

## `required` en `MultiSelect`

El campo es un botón y un botón no valida. Un campo nativo invisible, fuera del orden de tabulación, lleva `required` y está vacío mientras no hay nada elegido. Si el navegador le da el foco al enviar, lo pasa al botón. El mensaje es el del navegador, como en los demás campos.

## Archivos no admitidos

El aviso sale bajo la zona, en rojo y como `role="status"`, y se va con la siguiente elección. Su texto es nuevo en el catálogo y se puede cambiar con `labels`. `onFiles` sigue recibiendo solo los admitidos.

## El foco al quitar un archivo

La lista es del padre: el foco se mueve cuando la lista ya ha cambiado. Va al botón del archivo que ocupa ese sitio, si no hay, al anterior, y sin archivos, a la zona de subir. Si el padre no quita el archivo, el foco no se mueve.
