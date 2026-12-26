---

name: ToggleButton
description: "Botón que se queda pulsado, para activar y desactivar una herramienta o una marca."
interactive: true
---

**Props.** `children`, `iconLeading`, `iconOnly` (exige `label`), `selected` / `defaultSelected`, `onChange(selected)`, `hierarchy` (`secondary` por defecto - `tertiary`, sin fondo, para barras de herramientas), `size` (`md` 40px - `sm` 36px), `disabled` y `className`.

**Cuándo.** Para algo que se activa y se desactiva donde se usa: negrita, favorito, silenciar. Un ajuste con su etiqueta al lado va en `Toggle`; varias herramientas juntas, en `ButtonGroup` con `selection="multiple"` ([CMP-008](/standards/components/#cmp-008)).

**No.** No cambies el texto al pulsarlo: «Silenciar» que pasa a «Silenciado» se lee como «Silenciado, pulsado».

**Accesibilidad.** Su estado va en `aria-pressed` y su nombre no cambia.
