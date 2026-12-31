---
name: RegulaMessages
description: "Cambia los textos que traen los componentes: para poner una app en otro idioma o cambiar una palabra en toda ella."
interactive: true
astroNote: "El contexto no pasa de una isla a otra: envuelve con él lo que hay dentro de cada isla."
---

**Cuándo.** Cuando la app está en otro idioma, o cuando quieres otra palabra en todas partes («Descartar» en lugar de «Cerrar»). Si toda la app está en español, no hace falta: los componentes ya traen sus textos. En inglés, el paquete trae el catálogo hecho: `<RegulaMessages messages={en}>`. Para cambiar un texto en un solo sitio, `labels` o la prop de ese texto en el componente.

**Cómo se usa.** Una vez, en la raíz de la app: `<RegulaMessages messages={{ close: "Close", next: "Next" }}>`. Las claves son las del catálogo `es`, que exporta el paquete con su tipo `Messages`: TypeScript avisa si una no existe. Algunas van en grupos, como `colorPicker` o `table`, y ahí también basta con las que cambian. Los textos con datos son funciones que devuelven la frase entera, con su plural.

**En Next.** Un catálogo con funciones no puede pasar de un Server Component a uno de cliente: pon `RegulaMessages` y su catálogo en un componente propio con `"use client"`, y úsalo en el layout. Lo que hay debajo sigue su idioma aunque lo pinte un Server Component.

**Quién manda.** Primero `labels`, luego el `RegulaMessages` más cercano y, al final, el español.

**Fechas y números.** Con `locale` («en-GB»), los calendarios, `DatePicker`, `NumberInput` y `ColorPicker` escriben en ese idioma los meses, los días y los decimales, y los componentes del directo, sus cifras.

**Los eventos del directo, aparte.** Las frases de `StreamAlert` y `StreamEvents` («Raid entrante») están en otro catálogo, para que no pesen en quien no las usa. Se pasan en cada uno: `labels={streamEventsEn}`.
