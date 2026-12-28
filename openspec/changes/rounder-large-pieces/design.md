# Diseño

## Los encajes

El radio de fuera es el de dentro más el padding (`LAY-006`), y la escala nueva lo respeta en los casos de siempre:

- Un ítem de menú de 8 px con 6 de padding da 14, el radio del menú.
- Un botón de 10 px con 4 de padding da 14, el de una tarjeta.
- El código de `CodeSnippet` vertical, de 18 px con 8 de padding, da 26.

## Las casillas

La casilla `md` usa hoy `radius-md`. Se queda en 6 px escritos en el propio componente: con 8 en una caja de 20 px empieza a parecer un botón de opción.

## Comprobar que nada se mueve

Las capturas cambian solo en las esquinas. Antes de aceptarlas se compara el resto de cada imagen con la anterior.
