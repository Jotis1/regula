---

name: ToggleButton
description: "Botón que se queda pulsado, para activar y desactivar una herramienta o una marca."
interactive: true
---

**Props.** `children`, `iconLeading`, `iconOnly` (exige `label`), `selected` / `defaultSelected`, `onChange(selected)`, `fill` (`red` - `amber` - `brand`), `hierarchy` (`secondary` por defecto - `tertiary`, sin fondo, para barras de herramientas), `size` (`md` 40px - `sm` 36px), `disabled` y `className`.

**Cuándo.** Para algo que se activa y se desactiva donde se usa: negrita, favorito, silenciar. Un ajuste con su etiqueta al lado va en `Toggle`; varias herramientas juntas, en `ButtonGroup` con `selection="multiple"` ([CMP-008](/standards/components/#cmp-008)).

**Me gusta, favorito, guardado.** Con `fill`, al activarlo el icono se rellena de ese color y no sale el fondo gris: `red` para un corazón, `amber` para una estrella y `brand` para un marcador. Úsalo con iconos de forma cerrada, porque una «B» rellena no dice nada. Un icono solo va sin caja, y al lado puede llevar su contador como texto. El icono crece un momento cuando alguien lo activa, no al cargar la página.

**No.** No cambies el texto al pulsarlo: «Silenciar» que pasa a «Silenciado» se lee como «Silenciado, pulsado».

**Accesibilidad.** Su estado va en `aria-pressed` y su nombre no cambia.
