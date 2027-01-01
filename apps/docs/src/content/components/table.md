---

name: Table
description: "Tabla de datos en tarjeta con cabecera, columnas, pie opcional, los tipos de celda del Figma, orden, selección y filas alternas."
interactive: true
---

**Tipos de celda.** Los del Figma (`Table cell`, `1222:107305`): con `type`, el valor de la columna toma una forma y la tabla pinta la plantilla. `text` (texto o título y subtítulo), `avatar`, `file` (icono de `FileIcon`, de `@untitledui/file-icons`), `payment` (logo de `@jotis-me/assets/payments`), `badge`, `badges` (con «+N»), `trend` (valor y cambio en verde o rojo, con flecha), `avatar-group`, `select` (la lista de `Select`, con el punto de la opción), `progress`, `rating` (estrellas, con «4,5 de 5» para lectores), `actions` (botones de texto), `action-icons` (botones de icono con nombre) y `menu` (tres puntos, o el nodo que pases). `render` sigue mandando sobre `type`.

**Orden, ayuda y selección.** Una columna `sortable` tiene un botón en la cabecera y `aria-sort` (`none`, `ascending`, `descending`); la tabla ordena las filas y avisa con `onSortChange`. La flecha apunta hacia arriba de menor a mayor. `help` pone un `HelpIcon` junto al título. `selection` añade una primera columna: casilla con la de cabecera (marca todas las visibles y se queda a medias si solo hay algunas), radio (una sola fila) o interruptor. `striped` pinta las filas alternas.

**Orden y páginas.** La tabla ordena solo las filas que recibe. Con `Pagination`, guarda el orden con `sort` y `onSortChange`, ordena todas las filas y corta la página después. `compare` es tuya: compara dos filas por esa columna, con números como números y textos con `localeCompare`. Al buscar, filtrar u ordenar, vuelve a la primera página.

```tsx
const [sort, setSort] = useState<TableSort>({ key: "date", direction: "descending" });

const sorted = expenses
	.filter(matches)
	.toSorted((a, b) => compare(a, b, sort.key) * (sort.direction === "ascending" ? 1 : -1));
const rows = sorted.slice((page - 1) * SIZE, page * SIZE);

<Table columns={columns} rows={rows} sort={sort} onSortChange={setSort} />
```

**Qué ordena.** Lo que se lee en cada celda: el texto en castellano, los números como números y las fechas por fecha. En las celdas con `type`, el nombre en `avatar`, la etiqueta en `badge`, la cifra en `trend` y así con cada una. Las filas sin dato van siempre al final. Pasa `sortValue(row)` si el valor ya viene escrito («1.234 €», «28 dic») o es un elemento de React: devuelve el número, la fecha (`Date`) o el texto por el que se ordena.

**Datos que faltan.** Una celda sin dato se queda vacía. Una fecha (`Date`) no se puede pintar tal cual: escríbela con `render`.

**Reglas del archivo.** Mínima: nada que no sea dato ([CMP-002](/standards/components/#cmp-002)). Una columna principal, la primera, en `text-primary` medium; el resto en `text-tertiary`. Las filas se separan con una línea `border-secondary`. La cabecera de columnas va en `bg-secondary`, `text-xs-semibold`, `text-quaternary`. Las acciones (buscar, exportar, seleccionar) deben verse sin buscarlas. Números a la derecha.

**En un móvil.** Di en cada columna qué pasa cuando la tabla mide menos de 576 px: `narrow="hide"` la quita y `narrow="below"` pone su valor bajo el de la primera. Deja a la vista la primera, la que más importa y las acciones. Una columna que se esconde o baja pierde ahí su botón de ordenar. Sin `narrow`, la tabla se desplaza. `wrap` deja partir en líneas un texto largo.

```tsx
const columns = [
	{ key: "concept", label: "Concepto", primary: true, wrap: true },
	{ key: "category", label: "Categoría", narrow: "hide" },
	{ key: "date", label: "Fecha", narrow: "below" },
	{ key: "amount", label: "Importe", align: "right" },
	{ key: "actions", label: "Acciones", type: "action-icons", align: "right" },
];
```

**Elegir filas.** Sus acciones salen encima de la tabla, con cuántas hay elegidas. Al cambiar de página o de filtro, lo elegido se vacía: nadie debe actuar sobre algo que ya no ve ([CPS-013](/standards/composition/#cps-013)).

**Muchas columnas.** Si no caben (ocho columnas en 1280px con barra lateral), junta dos datos en una celda `text` con título y subtítulo en lugar de darles columna propia: el nombre con el correo, el importe con la fecha, el concepto con la referencia. La tabla pierde anchura y no se pierde nada. La columna que más importa, como el estado, va antes de las que se pueden juntar. Por ejemplo, la columna `socio` con `type: "text"` y, en cada fila, `socio: { title: "Arthur Dent", subtitle: "ana@club.es" }`; la de `cuota`, `{ title: "45,00 €", subtitle: "1 oct. 2026" }`.

**Título y casillas.** El título es un `h3`: cámbialo con `headingLevel` para que siga al de la página. Cada casilla se llama como la primera columna de su fila («Seleccionar Alquiler»).

**Detalles.** Funciona sin JavaScript (Server Component en Next, sin directiva en Astro). La tabla se llama como su título (`aria-labelledby`); sin título, dale nombre con `aria-label`. Si es más ancha que su tarjeta, se desplaza en horizontal dentro de una caja que recibe el foco, así que también se recorre con el teclado. Cada fila usa `row.id` como clave, o su posición si no tiene.
