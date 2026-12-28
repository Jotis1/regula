---

name: Table
description: "Tabla de datos en tarjeta con cabecera, columnas, pie opcional, los tipos de celda del Figma, orden, selección y filas alternas."
interactive: true
---

**Props.** `columns` [{`key`, `label`, `primary`, `align`, `render(row)`, `type`, `sortable`, `sortValue(row)`, `help`}], `sort` / `defaultSort` / `onSortChange`, `selection` (`checkbox` - `radio` - `toggle`), `selectedKeys` / `defaultSelectedKeys` / `onSelectionChange`, `striped`, `labels`, `rows`, `empty` (lo que se ve sin filas; por defecto, «Sin datos»), `title`, `aria-label` (su nombre cuando no lleva `title`), `count`, `description`, `actions`, `footer` (p. ej. `Pagination`), `size` (`md` filas de 72px - `sm` 56px).

**Tipos de celda.** Los del Figma (`Table cell`, `1222:107305`): con `type`, el valor de la columna toma una forma y la tabla pinta la plantilla. `text` (texto o título y subtítulo), `avatar`, `file` (icono de `FileIcon`, de `@untitledui/file-icons`), `payment` (logo de `@jotis-me/assets/payments`), `badge`, `badges` (con «+N»), `trend` (valor y cambio en verde o rojo, con flecha), `avatar-group`, `select` (la lista de `Select`, con el punto de la opción), `progress`, `rating` (estrellas, con «4,5 de 5» para lectores), `actions` (botones de texto), `action-icons` (botones de icono con nombre) y `menu` (tres puntos, o el nodo que pases). `render` sigue mandando sobre `type`.

**Orden, ayuda y selección.** Una columna `sortable` tiene un botón en la cabecera y `aria-sort` (`none`, `ascending`, `descending`); la tabla ordena las filas y avisa con `onSortChange`. La flecha apunta hacia arriba de menor a mayor. `help` pone un `HelpIcon` junto al título. `selection` añade una primera columna: casilla con la de cabecera (marca todas las visibles y se queda a medias si solo hay algunas), radio (una sola fila) o interruptor. `striped` pinta las filas alternas.

**Qué ordena.** Lo que se lee en cada celda: el texto en castellano, los números como números y las fechas por fecha. En las celdas con `type`, el nombre en `avatar`, la etiqueta en `badge`, la cifra en `trend` y así con cada una. Las filas sin dato van siempre al final. Pasa `sortValue(row)` si el valor ya viene escrito («1.234 €», «28 dic») o es un elemento de React: devuelve el número, la fecha (`Date`) o el texto por el que se ordena.

**Datos que faltan.** Una celda sin dato se queda vacía. Una fecha (`Date`) no se puede pintar tal cual: escríbela con `render`.

**Reglas del archivo.** Mínima: nada que no sea dato ([CMP-002](/standards/components/#cmp-002)). Una columna principal, la primera, en `text-primary` medium; el resto en `text-tertiary`. Las filas se separan con una línea `border-secondary`. La cabecera de columnas va en `bg-secondary`, `text-xs-semibold`, `text-quaternary`. Las acciones (buscar, exportar, seleccionar) deben verse sin buscarlas. Números a la derecha.

**Muchas columnas.** Si no caben (ocho columnas en 1280px con barra lateral), junta dos datos en una celda `text` con título y subtítulo en lugar de darles columna propia: el nombre con el correo, el importe con la fecha, el concepto con la referencia. La tabla pierde anchura y no se pierde nada. La columna que más importa, como el estado, va antes de las que se pueden juntar. Por ejemplo, la columna `socio` con `type: "text"` y, en cada fila, `socio: { title: "Arthur Dent", subtitle: "ana@club.es" }`; la de `cuota`, `{ title: "45,00 €", subtitle: "1 oct. 2026" }`.

**Detalles.** Funciona sin JavaScript (Server Component en Next, sin directiva en Astro). La tabla se llama como su título (`aria-labelledby`); sin título, dale nombre con `aria-label`. Si es más ancha que su tarjeta, se desplaza en horizontal dentro de una caja que recibe el foco, así que también se recorre con el teclado. Cada fila usa `row.id` como clave, o su posición si no tiene.
