# Design

## Decisions

### D1. Popover sobre `Floating`

`Popover` recibe `trigger` (el botón), `children`, `title`, `placement`, `width`, `open`, `defaultOpen` y `onOpenChange`. Es un diálogo no modal: se cierra con Escape o al pulsar fuera, y el foco vuelve al botón. Sin `title`, exige `aria-label`.

### D2. HoverCard

Se abre a los 300 ms de pasar por encima y se cierra a los 200 ms de salir, para que dé tiempo a llevar el ratón hasta ella. Al llegar con el teclado se abre igual, Tab entra en ella y Escape la cierra. Se hace sobre `PreviewTrigger` de React Aria, que ya resuelve el camino del ratón hasta la tarjeta. Cumple el criterio 1.4.13 de WCAG: se puede cerrar, se puede pasar el ratón por encima y no desaparece sola.

### D3. En pantallas táctiles

No existe pasar por encima y un toque sigue el enlace. Por eso `HoverCard` no se abre al tocar (sí al mantener pulsado), y su ficha dice que nada de lo que enseña puede estar solo ahí. Lo que haga falta en el móvil va en un `Popover`.

### D4. Dos componentes, no uno

Uno con `openOn="hover"` sería más corto, pero tienen distinto rol, foco y reglas de uso, y elegir mal sería fácil.

## Risks

- Una tarjeta que se abre al rozar un enlace molesta. Mitigación: la espera de 300 ms, y un e2e que cruza por encima sin que se abra.
