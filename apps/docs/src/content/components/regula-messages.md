---
name: RegulaMessages
description: "Cambia los textos que traen los componentes: para poner una app en otro idioma o cambiar una palabra en toda ella."
interactive: true
astroNote: "El contexto no pasa de una isla a otra: envuelve con él lo que hay dentro de cada isla."
---

**Props.** `messages` (los textos que cambian: un catálogo entero o solo algunas claves) y `children`.

**Cuándo.** Cuando la app está en otro idioma, o cuando quieres otra palabra en todas partes («Descartar» en lugar de «Cerrar»). Si toda la app está en español, no hace falta: los componentes ya traen sus textos. Para cambiar un texto en un solo sitio, `labels` o la prop de ese texto en el componente.

**Cómo se usa.** Una vez, en la raíz de la app: `<RegulaMessages messages={{ close: "Close", next: "Next" }}>`. Las claves son las del catálogo `es`, que exporta el paquete con su tipo `Messages`: TypeScript avisa si una no existe. Algunas van en grupos, como `colorPicker` o `table`, y ahí también basta con las que cambian. Los textos con datos son funciones que devuelven la frase entera, con su plural.

**En Next.** Un catálogo con funciones no puede pasar de un Server Component a uno de cliente: pon `RegulaMessages` y su catálogo en un componente propio con `"use client"`, y úsalo en el layout.

**Quién manda.** Primero la prop del texto (`closeLabel`), luego `labels`, luego el `RegulaMessages` más cercano y, al final, el español.

**Fechas y números.** Con `locale` («en-GB»), los calendarios, `DatePicker`, `NumberInput` y `ColorPicker` escriben en ese idioma los meses, los días y los decimales.

**Los que no lo ven.** Estos componentes también se pintan en el servidor, donde no hay contexto de React, así que siguen en español aunque estén dentro. Sus textos se cambian en cada uno, con `labels` o con su prop: `ActivityFeed`, `ActivityGauge`, `Alert`, `Avatar`, `AvatarGroup`, `AvatarProfilePhoto`, `Badge`, `BarChart`, `BlogPostCard`, `Breadcrumbs`, `CamFrame`, `CardHeader`, `ChannelBanner`, `ChatBadge`, `ChatBox`, `CloseButton`, `CreditCard`, `ExampleCard`, `FilterBar`, `InlineCTA`, `JobPostCard`, `LineChart`, `Message`, `MetricCard`, `NowPlaying`, `PageHeader`, `Pager`, `PaginationDots`, `PieChart`, `ProgressSteps`, `RadarChart`, `Rating`, `SectionLabel`, `SocialButton`, `Spinner`, `StreamEvents`, `StreamGoal`, `StreamPinnedMessage`, `StreamPoll`, `StreamScene`, `StreamStatus`, `Tag` y `Testimonial`.
