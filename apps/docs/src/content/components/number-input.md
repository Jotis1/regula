---

name: NumberInput
description: "Campo numérico con botones para restar y sumar, mínimo, máximo y paso, con el formato del idioma."
interactive: true
astroNote: "Los botones y las flechas necesitan JavaScript: úsalo en una isla con `client:load`. `onChange` es una función, así que envuélvelo en un `.tsx`."
---

**Cuándo usarlo.** Cantidades pequeñas que se ajustan de una en una o de un paso fijo: invitados, noches, horas. Para un rango continuo, `Slider`; para importes en los que hay que elegir la divisa, `Input` con su desplegable.

**Llevar el foco.** `ref` llega al campo de texto: `ref.current.focus()` sirve para ir al primer campo con error.

**Estados.** Los del marco de `Input`: borde `border-primary`, foco de 2px `border-brand` sin anillo exterior, error con `border-error_subtle` y mensaje en `text-error-primary`, deshabilitado al 50%. Los botones pasan a `bg-primary_hover` al pasar el ratón y se deshabilitan solos en el mínimo y en el máximo.

**Teclado.** Flechas arriba y abajo suman y restan el paso; Inicio y Fin van al mínimo y al máximo; Re Pág y Av Pág, diez pasos. Los botones no entran en el orden de tabulación: con teclado basta el campo.

**Formato.** El del idioma de `RegulaMessages`, sea cual sea el del navegador. Por defecto, `es-ES`: se escribe y se ve con coma decimal (`12,5`) y punto de miles desde cinco cifras (`10.800`). Un punto que no puede ser de miles cuenta como coma: `12.50` es 12,5. La rueda del ratón no cambia el valor.

**Importes.** Con `format={{ style: "currency", currency: "EUR" }}` se ve en euros, con sus céntimos. Los importes que se escriben enteros no llevan `step`: con él, al salir del campo se ajustan al paso.

**Valor fuera de un paso.** El campo enseña siempre el `value` que recibe, aunque no caiga en un paso, y los botones van al siguiente. Lo que se escribe a mano sí se ajusta, salvo si ese valor no cae en ningún paso.

**Reglas.** Etiqueta siempre visible. Pon `min` y `max` cuando existan de verdad: así el botón se deshabilita en el límite y no hace falta un error.
