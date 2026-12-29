# Diseño

## Si bajar es bueno

`trend` dice hacia dónde va la cifra y `goodWhen` dice qué lado es el bueno. Por defecto es `"up"`, así que nada cambia para quien no la pase. Se descarta una prop de color (`trendColor="success"`), porque obligaría a la app a calcularlo en cada tarjeta. `flat` sigue en gris. El color va también a la mini gráfica, al icono y a la insignia, que ya salen de la misma tabla.

## El solape de los avatares

Hoy es de 8 px en todos los tamaños. En `xs` y `sm` eso es un tercio o un cuarto del avatar, y tapa la segunda letra. Pasa a depender del tamaño: menos en los pequeños, igual en los grandes. El valor exacto se fija midiendo con «MM», que es el par de letras más ancho.

## La burbuja y la leyenda

La burbuja sale encima del punto y, si el punto está arriba del todo, invade la leyenda. Con `legend="top"` y `marker` se deja entre las dos el alto de la burbuja. Se descarta ponerla debajo del punto, porque taparía la línea que se quiere señalar.

## El alto de `Textarea`

El mínimo fijo de 104 px (86 en `sm`) se cambia por el de una línea. El alto de salida lo ponen las filas, que por defecto siguen siendo 4. Al estirarlo con el ratón se podrá encoger hasta una línea.

## La línea de `PageHeader`

Las pestañas `underline` ya pintan una línea de lado a lado. Se marcan con un atributo, y la cabecera esconde la suya con CSS cuando lo encuentra dentro. Sin JavaScript y sin saltos al cargar. Con otras pestañas, o sin ellas, la línea de la cabecera sigue.

## El botón de tres puntos

`onMenu` ya dice que se quiere el botón. `menu={true}` se sigue aceptando, y un nodo en `menu` sigue ganando. `menu={false}` lo esconde aunque haya `onMenu`.

## Los tamaños de los fondos

| Dibujo                 | `sm` | `md` | `lg` |
| ---------------------- | ---- | ---- | ---- |
| `grid` y `grid-check`  | 80   | 96   | 128  |
| `grid-dot`             | 24   | 32   | 40   |
| `tech-grid`            | 8    | 12   | 16   |

`md` no cambia en ninguno. El Figma repite 96 en `lg`, y así la prop no servía de nada.
