# Cambiar de página sin parpadeos

## Why

Al ir de una página a otra desde el lateral se ven dos cosas raras, medidas en regula.jotis.me:

- **El buscador del lateral desaparece y vuelve.** Se oculta hasta que carga el JavaScript, para que no lo vea quien no lo tiene. En cada página el menú sube y vuelve a bajar.
- **El contenido se apaga y se enciende.** El navegador pinta la página a trozos según llega: primero la cabecera y el lateral con el contenido vacío, luego el contenido a todo el ancho y al final el índice «En esta página», que lo estrecha. Con la red lenta se cuentan hasta 10 cambios de pantalla.

## What Changes

- El buscador del lateral se ve desde el primer momento. Solo se oculta si el navegador no tiene JavaScript, con la regla de CSS que existe para eso.
- El navegador espera a tener el contenido y su índice antes de pintar la página nueva. Mientras, sigue a la vista la anterior.
- El lateral pasa de 296 a 344 px, para que ningún grupo con icono ocupe dos líneas.
- El panel de controles del ejemplo interactivo pasa de 368 a 320 px, para que el lateral no le quite sitio a la vista previa en pantallas de 1280 px.

Probado con la web construida y servida a trozos: de 10 cambios de pantalla a 1, y ningún salto.

## Capabilities

### Modified Capabilities

- `docs-site`: cómo se pinta una página al llegar a ella y el ancho del lateral.

## Impact

- `apps/docs`: `SideNav.astro`, `Base.astro`, `Playground.tsx` y sus pruebas. Los paquetes no cambian y no hay versión nueva.
- La espera (`<link rel="expect">`) es de Chrome y Edge. Los navegadores que no la conocen la ignoran y pintan como hasta ahora, ya sin el salto del buscador.
- Con una red lenta la página anterior se queda más tiempo a la vista: en la prueba, unos 0,4 s, lo que tarda en llegar el HTML entero.
