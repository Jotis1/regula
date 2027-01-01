---
name: Card
description: "La tarjeta genérica: una caja con fondo, borde, radio y relleno, con imagen, cabecera, contenido y pie opcionales."
interactive: false
---

**Cuándo no.** Si basta el espacio para separar dos grupos ([`LAY-007`](/standards/layout/#lay-007)), sobra la caja. Dentro de una tarjeta, mejor espacio o una línea que otra tarjeta. Y si todo lo de la pantalla va en tarjetas, ninguna separa nada.

**Cuándo.** Para una cosa entera que va junto a otras parecidas: una tarea en un tablero, un bloque de un panel. Si la tarjeta lleva a un sitio, [`LinkCard`](/components/link-card/). Si es una cifra, un plan, una persona o un artículo, ya tiene la suya: [`MetricCard`](/components/metric-card/), [`PricingCard`](/components/pricing-card/), [`TeamMemberCard`](/components/team-member-card/) o [`BlogPostCard`](/components/blog-post-card/).

**Visual.** Fondo `bg-primary` y borde `border-secondary`, sin sombra: está en la página, no encima. En `md`, 24px de relleno y `radius-2xl`. En `sm`, 16px y `radius-xl`, para las que van en fila o en una columna.

**Sus partes.** [`CardImage`](/components/card-image/), [`CardHeader`](/components/card-header/), [`CardBody`](/components/card-body/) y [`CardFooter`](/components/card-footer/) van dentro, en el orden que quieras y solo las que necesites. Cada una toma el relleno de la tarjeta, así que quedan alineadas en los dos tamaños. Con una parte, el texto suelto se queda sin relleno: ponlo en `CardBody`. Sin ninguna, la tarjeta pone el suyo a lo que lleve dentro.

**Menú de tres puntos.** Va en `CardHeader`, en `menu`.

**Mover de una columna a otra.** Regula no trae un tablero: se hace con tarjetas y listas. Hacen falta dos formas de mover ([ACC-002](/standards/accessibility/#acc-002)). Con ratón, el arrastre del navegador: `draggable` en la tarjeta, y `onDragOver` y `onDrop` en la columna. Con el dedo y con teclado ese arrastre no sirve: pon un [`Dropdown`](/components/dropdown/) «Mover» en cada tarjeta, con las columnas como opciones.

```tsx
<Card
	as="li"
	size="sm"
	id={`card-${task.id}`}
	tabIndex={-1}
	draggable
	onDragStart={(event) => event.dataTransfer.setData("text/plain", task.id)}
	className="flex flex-col gap-3"
>
	<a href={task.href} draggable={false}>{task.title}</a>
	<Dropdown
		triggerVariant="link"
		label="Mover"
		triggerLabel={`Mover ${task.title}`}
		items={columns.map((column) => ({ value: column.id, label: column.label }))}
		value={task.column}
		onChange={(column) => move(task.id, column)}
	/>
</Card>
```

Después de mover, lleva el foco a la tarjeta, que ahora está en otra columna: para eso es `tabIndex={-1}`. Si la columna solo enseña las primeras, enseña también la que llega. Di dónde ha quedado en un texto `sr-only` con `role="status"`: «Revisar la portada: ahora en Hecho». Si falla, devuélvela a su sitio y dilo en un aviso. Para una lista con niveles, [`TreeView`](/components/tree-view/) ya trae las dos formas.

**Accesibilidad.** Es solo una caja: no se pulsa ni recibe el foco. Lo que se pulsa va dentro, con su propio botón o enlace. Con `as="li"` es un elemento de lista, y con `as="article"` o `as="section"`, una parte de la página, que necesita un título.

**Detalles.** Funciona sin JavaScript. Los atributos nativos, como `id`, `draggable` o `tabIndex`, pasan a la raíz, y `className` también: sin partes, sirve para colocar el contenido (`flex flex-col gap-3`). Una palabra más ancha que la tarjeta se parte. La prop `header` está obsoleta: pon `CardHeader` dentro, con el resto en `CardBody`. Se quita en la 2.0.
