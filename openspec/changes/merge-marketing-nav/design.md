# Diseño

## De `MarketingNav` a `HeaderNav`

| `MarketingNav` | `HeaderNav` |
| --- | --- |
| `items` con `panel` | Igual |
| `menu` | Igual |
| `floating` | Igual, con cualquier `type` |
| `previewItem` | Igual |
| `type` (catorce) | `panel.width` y `panel.asideLeft` |
| `mobileLinks` | `mobile.footerItems` |
| `actions`, al pie en el móvil | `mobileActions="menu"` |
| `NavMenu.*` | Igual |

## Por qué sobran los catorce tipos

`type` solo hacía dos cosas: dar el ancho del panel (336, 640, 768 u 800 px) y poner la columna aparte a la izquierda. El resto lo decide lo que se mete en `columns`, `aside` y `footer`. Además, `HeaderNav` ya usa `type` para la forma de la barra. Los veinte tipos del Figma siguen en la ficha como ejemplos.

## Un elemento es una de tres cosas

Un enlace, una sección con `children` o un botón con `panel`. El tipo no deja mezclar `panel` con `children`.

## El aspecto

Los elementos con panel se ven como los demás de la barra, con una flecha. Mantener el alto de 72 px y los enlaces de `MarketingNav` como un sexto `type` se descarta: sería guardar dos cabeceras dentro de una.

## En el móvil

Un elemento con `panel` es una fila con flecha. Al abrirla salen sus columnas, una debajo de otra, y después la tarjeta y el pie. Sus elementos se ven como las subsecciones normales, sin descripción: un menú, un estilo. Si el menú no tiene nada dentro, no hay botón de menú.

## El peso

`HeaderNav` pasa a llevar el código de los paneles aunque no se usen. Se mide y se anota en su límite. Separarlo en un componente aparte se descarta: volvería a haber dos cosas que elegir.
