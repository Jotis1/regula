---

name: Footer
description: "Pie de una web de marketing: diecinueve tipos, en el tema por defecto y en el de marca."
interactive: false
---

**Tipos.** Los del Figma (`Footer`, `1517:334473`): columnas con la marca abajo (`columns`), con redes (`columns-social`), con la app (`columns-app`), con la suscripción (`columns-newsletter`) o con un lema en el pie (`columns-tagline`); boletín arriba (`newsletter-top`); fila de enlaces con la app (`links-app`) o la suscripción (`links-newsletter`); llamada en banda (`cta-band`), a los lados (`cta-split`) o centrada (`cta-centered`, `cta-centered-columns`, `cta-centered-links`); centrados (`centered`, `centered-newsletter`); y cuatro pequeños (`compact`, `compact-links`, `compact-social`, `compact-app`). Lo que un tipo no usa no se pinta, y si no hay nada para la franja de abajo, tampoco sale su raya.

**Enlaces.** Cada uno lleva `href`, o `onClick` si no lleva a otra página, como «Preferencias de cookies»: entonces es un botón con el mismo aspecto. En Astro, `onClick` no cruza a una isla: monta el pie en un `.tsx`.

**Visual.** Contenido a 1280 con los márgenes de `Container`: 32, y 16 en menos de 1024 px; títulos de columna en `text-sm` `text-quaternary` (o `text-primary` con enlaces de marca en `columns-app` y `columns-newsletter`), enlaces en `text-md` seminegrita `text-tertiary`, divisor `border-secondary` y bandas `bg-secondary`. En `brand`, fondo `bg-brand-section` con los textos `*_on-brand`, divisor `border-brand_alt` y bandas `bg-brand-section_subtle`. Las columnas miden al menos su palabra más larga, y las que no caben bajan. En un contenedor de menos de 1024 px (1152 con marca, columnas y algo a la derecha), los bloques van uno debajo de otro; en uno de menos de 768, las columnas van de dos en dos, como el Figma en móvil.

**Accesibilidad.** Un `footer` (región de información de contenido). Los títulos de columna son `h2`; los iconos de redes necesitan su nombre (`aria-label`).
