---
name: Card
description: "La tarjeta genérica: una caja con fondo, borde, radio y relleno, con cabecera opcional."
interactive: false
---

**Cuándo no.** Si basta el espacio para separar dos grupos ([`LAY-007`](/standards/layout/#lay-007)), sobra la caja. Una tarjeta no va dentro de otra. Y si todo lo de la pantalla va en tarjetas, ninguna separa nada.

**Cuándo.** Para una cosa entera que va junto a otras parecidas: una tarea en un tablero, un bloque de un panel. Si la tarjeta lleva a un sitio, [`LinkCard`](/components/link-card/). Si es una cifra, un plan, una persona o un artículo, ya tiene la suya: [`MetricCard`](/components/metric-card/), [`PricingCard`](/components/pricing-card/), [`TeamMemberCard`](/components/team-member-card/) o [`BlogPostCard`](/components/blog-post-card/).

**Visual.** Fondo `bg-primary` y borde `border-secondary`, sin sombra: está en la página, no encima. En `md`, 24px de relleno y `radius-2xl`. En `sm`, 16px y `radius-xl`, para las que van en fila o en una columna.

**Con cabecera.** Pasa un [`CardHeader`](/components/card-header/) en `header`: va sin relleno, así que su línea llega de lado a lado. El contenido conserva el suyo.

**Accesibilidad.** Es solo una caja: no se pulsa ni recibe el foco. Lo que se pulsa va dentro, con su propio botón o enlace. Con `as="li"` es un elemento de lista, y con `as="article"` o `as="section"`, una parte de la página, que necesita un título.

**Detalles.** Funciona sin JavaScript. Los atributos nativos, como `id`, `draggable` o `tabIndex`, pasan a la raíz, y `className` también: sin cabecera, sirve para colocar el contenido (`flex flex-col gap-3`). Una palabra más ancha que la tarjeta se parte.
