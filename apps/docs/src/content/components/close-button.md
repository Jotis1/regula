---

name: CloseButton
description: "Botón cuadrado con la X, para cerrar modales, alertas y notificaciones."
interactive: false
astroNote: "Para que cierre algo necesita `onClick`: úsalo dentro del componente interactivo que lo contiene."
---

**Cuándo.** Para cerrar o descartar algo que está encima o que avisa: un modal, un panel, una notificación. Va arriba a la derecha, a `spacing-xl` del borde. Los componentes que se cierran, como `Modal`, `Alert` o `Banner`, ya lo traen. Para quitar una etiqueta usa `Tag`, y para cancelar una acción, un `Button` con su texto.

**Props.** `onClick`, `label` (por defecto "Cerrar"), `size` (`sm` 36px - `md` 40px - `lg` 44px con X de 24), `onDark` (X clara y fondo blanco translúcido al pasar por encima, para fondos de color u oscuros) y `disabled`.

**Visual.** Icono en `fg-quaternary`; al pasar el ratón, fondo `bg-primary_hover`. Deshabilitado, al 50 %.

**Accesibilidad.** Es un `<button>` que se lee «Cerrar». Si hay varios a la vista, di qué cierra cada uno: `label="Cerrar aviso"`.
