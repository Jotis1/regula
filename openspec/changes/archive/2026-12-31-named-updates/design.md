# Design

## Context

Las versiones salen de los CHANGELOG de los paquetes (`lib/changelog.ts`) y se pintan en `pages/[...lang]/changelog/[...major].astro` con `ChangeVersion`, que es un `Disclosure`. Las tres primeras empiezan abiertas. El aviso de la portada es `ReleaseNotice.astro`. La imagen de Open Graph es una sola, `og.png`, sacada de `/visual/og/` con `scripts/capture-og.ts`.

## Goals / Non-Goals

**Goals:** que añadir el nombre de una versión sea una entrada en una lista y un dibujo.

**Non-Goals:** un sistema de plantillas para los dibujos. Cada uno cuenta una cosa distinta.

## Decisions

**D1. El nombre vive en la web, no en el changeset.** Una lista en `lib/named-updates.ts`, por versión, con el nombre y la frase en los dos idiomas. Lo publicado en npm no se puede corregir, y así la 1.0.0-beta.0 lo lleva sin publicar otra vez. Un test falla si una versión de la lista no está en el historial ni es más nueva que la última: así un número mal escrito no deja la franja sin salir en silencio, y se puede preparar antes de publicar.

**D2. Debajo del número, dentro de lo que se pliega.** Lo pidió Jotis: con la versión plegada, una franja encima quedaba suelta. Así el número sigue siendo lo primero y los enlaces a una versión llegan donde siempre, sin márgenes nuevos. Plegada, el nombre pasa junto al número, y abierta no se repite. Se decide con CSS, por el estado del `details`.

**D3. Piezas a medio montar, sobre la marca.** Fondo `bg-brand-solid` con puntos que se desvanecen detrás del dibujo, nunca detrás del texto (BKG-001): Jotis prefirió los puntos de una maqueta con el color de la otra, y la rejilla no convenció. Una gráfica, un botón y un interruptor ya puestos, y un hueco con borde discontinuo donde falta una pieza. La frase es «La 1.0, casi montada.» y «1.0, almost built.». El dibujo cuenta lo que es una beta y solo puede ser de un sistema de diseño (CPS-009).

**D4. El dibujo son componentes pintados en el servidor**, con `aria-hidden` e `inert`. Sigue el tema, no pesa como una foto y no lleva JavaScript.

**D5. El índice, con `[scrollbar-width:none]`**, como ya hacen `Tabs`, `HeaderNav` y `ButtonGroup`. Medido en la web: en la 0.x el índice mide 1514 px en un hueco de 852, su barra ocupa 15 px y los enlaces pasan de 208 a 193 de ancho. En la 1.x no hay barra. Reservarle el sitio con `scrollbar-gutter` quitaría el cambio de ancho, pero no que aparezca la barra.

**D6. La imagen al compartir se captura.** Una página `/visual/update/` pinta la franja a 1200 por 630, y `capture-og.ts` la guarda junto a `og.png`. `Base` admite una imagen y su texto alternativo.

**D7. La marca se quita al pintar, no en el changeset.** `VER-003` la pide porque `isBreaking` y quien lee el CHANGELOG en npm la necesitan, y lo ya publicado no se puede corregir. Solo se quita al principio de una entrada mayor.

**Lo consultado en Regula.** Normas: CPS-003 (manda el texto y el dibujo lo apoya), CPS-004 (fondo vivo: un mensaje), CPS-007 y CPS-009, COL-002, SEO-007. Componentes que se usan: `BackgroundPattern`, `Disclosure`, `BarChart`, `Button`, `Toggle`, `BadgeGroup`. Descartados: `Banner` es un aviso con acción y botón de cerrar, y `ChannelBanner` es la cabecera de un canal, con su horario. Pieza propia: la franja y el hueco con borde discontinuo, porque ningún componente es una portada de versión. Vive en la web y no en el paquete.

## Risks / Trade-offs

- **Cada nombre pide un dibujo nuevo** → solo lo llevan las versiones con un tema claro. Sin dibujo no hay nombre.
- **Sin barra se nota menos que el índice sigue** → la lista se corta en el borde de la ventana y se mueve con la lectura.
- **La imagen capturada puede quedarse vieja** → igual que `og.png`: se vuelve a capturar al cambiar el dibujo.
