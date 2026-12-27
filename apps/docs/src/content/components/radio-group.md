---

name: RadioGroup
description: "Grupo de opciones excluyentes con etiqueta y apoyo por opción, en lista o en tarjetas."
interactive: true
astroNote: "`onChange` es una función y no cruza de Astro a una isla: envuélvelo en un `.tsx` y úsalo con `client:load`."
---

**Cuándo usarlo.** Elegir una sola opción entre pocas, con todas a la vista. Con más de cinco, `Select`; si se pueden elegir varias, `Checkbox`.

**Props.** `label`, `labelAside`, `hint`, `error` y `required` (como `Input`), `disabled` (todo el grupo), `name` (sin él, no se envía), `options` [{`value`, `label`, `hint`?, `supporting`?, `media`?, `disabled`?}], `value` / `defaultValue`, `onChange(value)`, `size`, `appearance` (`default` o `card`), `indicator` (`radio` o `checkbox`, solo en tarjetas) y `aria-label`, solo si no hay `label`. Hasta cinco opciones; más, `Select`.

**Tarjetas.** Con `appearance="card"` cada opción es una tarjeta (`rounded-xl`, relleno de 16px, borde `border-secondary`) con el indicador arriba a la derecha; la elegida pasa a borde de 2px `border-brand` y el indicador se rellena en `bg-brand-solid`. `media` va delante del texto, a 32px: un `FeaturedIcon` (planes), un `Avatar` (personas) o un logo de pago. `supporting` va en línea tras la etiqueta, en `text-tertiary` («20 €/mes»), y `hint` debajo. `indicator="checkbox"` cambia el círculo por la casilla con check, como en algunas tarjetas del Figma; sigue siendo una elección única. `supporting` y `media` solo se ven en tarjetas; `disabled` vale también en la lista.

**Teclado.** Tab entra en el grupo por la opción elegida y las flechas cambian de opción, también en tarjetas.

**Cómo se lee.** Al entrar se dice el título del grupo y su pista o su error, y después la opción. Con `required` y nada elegido, el formulario no se envía y el mensaje del navegador sale bajo el grupo.

**Icono, avatar y pago.** `appearance="icon-simple"` es la tarjeta con un delantero por opción: `icon` (en una caja de 32px con borde y sombra), `avatar` (`src`, `initials` o sin nada para el icono de usuario; un avatar redondo de 32px) o `paymentIcon` (un logo de `@jotis-me/assets/payments`, en una caja de 46×32px; el paquete no los importa). Manda `media`, luego `paymentIcon`, `avatar` e `icon`; `card` también los admite. Con `size="md"` el delantero mide 40px (58×40 el logo), el texto 16px y el indicador 20px. El delantero es decorativo: el nombre accesible de la opción es solo su texto.

**Norma.** Para elegir una opción entre varias ([CMP-008](/standards/components/#cmp-008)).
