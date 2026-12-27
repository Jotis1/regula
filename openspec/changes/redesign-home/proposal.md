# Una portada que enseña lo que Regula hace

## Why

La primera pantalla de la portada funciona: el buscador, los componentes vivos y el puntero que los usa. Lo de debajo no cuenta lo que hace distinto a Regula: las piezas para directos, sacar una marca entera de un color y el servidor MCP para que una IA siga las normas. Tampoco dice qué hay de nuevo: hay que ir al historial y a veces no hay nada.

## What Changes

- **La primera pantalla se queda como está.** Solo gana un aviso encima del titular: un `BadgeGroup` con «Nuevo» y «Qué trae Regula 0.22.0», que lleva a esa versión en el historial. Sale los 10 días siguientes a la fecha de la versión, y solo con versiones que traen novedades.
- **Instálalo en un minuto:** sigue igual.
- **Piezas para un directo de verdad:** una escena con chat, meta y alertas. Se lanza un evento y se ve qué pasa.
- **Un color, y toda la marca:** se elige un color y una pantalla de ejemplo cambia, en claro y en oscuro a la vez.
- **Tu IA lee las normas, no las adivina:** tres casos contados como una conversación, con las respuestas reales del servidor MCP. `Spotlight` señala cada parte y la explica, y avanza sola, con unas rayas que se llenan.
- **Por dónde seguir:** Normas, Componentes, Iconos e Historial.
- **`PaginationDots`:** con `fillMs`, la raya actual se va llenando. `onFilled` avisa al completarse y `paused` la detiene.

**Lo que se va de la portada:**

- Las cinco reglas contadas en pasos.
- La comparación de claro y oscuro con la línea que se arrastra. Ese papel lo hace la sección del color.
- La lista de las seis apps de la suite, que sigue en el pie.

## Capabilities

### Modified Capabilities

- `docs-site`: secciones nuevas en la portada, y cada versión del historial lleva su fecha.
- `component-library`: las rayas de `PaginationDots` que se llenan.

## Impact

- `apps/docs`: la portada, sus piezas y sus pruebas. Se borran las piezas que dejan de usarse.
- El paso que prepara cada versión escribe su fecha en el historial de los paquetes.
- `@jotis-me/react`: changeset menor por `PaginationDots`. Sin las props nuevas se ve como siempre.

## Fuera de este cambio

- Enseñar la fecha en la página del historial. El dato quedará guardado por si se quiere después.
- Cerrar el aviso a mano, o recordar quién lo ha visto. Se va solo.
- Degradados.
