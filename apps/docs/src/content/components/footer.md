---

name: Footer
description: "Pie de una web de marketing: los veinte tipos del Figma, en el tema por defecto y en el de marca."
interactive: false
---

**Tipos.** Los del Figma (`Footer`, `1517:334473`): columnas con la marca abajo (`large-01`), marca al lado y banda de pie (`02`), columnas fuertes con la app (`03`) o con la suscripción (`04`), boletín arriba (`05`) o en banda (`06`, `12`), fila de enlaces con la app (`07`) o la suscripción (`08`), llamada centrada (`09`, `11`, `13`) o a los lados (`10`), lema en el pie (`14`), centrados (`15`, `16`) y cuatro de una línea (`small-01` a `04`). Lo que un tipo no usa no se pinta.

**Enlaces.** Cada uno lleva `href`, o `onClick` si no lleva a otra página, como «Preferencias de cookies»: entonces es un botón con el mismo aspecto. En Astro, `onClick` no cruza a una isla: monta el pie en un `.tsx`.

**Visual.** Contenido a 1280 con los márgenes de `Container`: 32, y 16 en menos de 1024 px; títulos de columna en `text-sm` `text-quaternary` (o `text-primary` con enlaces de marca en `large-03` y `04`), enlaces en `text-md` seminegrita `text-tertiary`, divisor `border-secondary` y bandas `bg-secondary`. En `brand`, fondo `bg-brand-section` con los textos `*_on-brand`, divisor `border-brand_alt` y bandas `bg-brand-section_subtle`. Las columnas miden al menos su palabra más larga, y las que no caben bajan. En un contenedor de menos de 1024 px (1152 con marca, columnas y algo a la derecha), los bloques van uno debajo de otro; en uno de menos de 768, las columnas van de dos en dos, como el Figma en móvil.

**Accesibilidad.** Un `footer` (región de información de contenido). Los títulos de columna son `h2`; los iconos de redes necesitan su nombre (`aria-label`).
