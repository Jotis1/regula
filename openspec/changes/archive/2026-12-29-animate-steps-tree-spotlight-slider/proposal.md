# Movimiento en Spotlight, TreeView, ProgressSteps, Slider y PaginationDots

## Why

Estos cinco componentes cambian de golpe. En los demás, el movimiento explica qué ha cambiado (`STA-003`), y al lado de ellos estos parecen sin terminar.

## What Changes

La referencia es la maqueta «Terminal y movimiento».

- **`Spotlight`:** el marco se dibuja desde la esquina de arriba a la izquierda y, justo después, sale la nota. Al quitarlo, se van con un fundido.
- **`TreeView`:** al abrir una carpeta, sus hijos se despliegan y la flecha gira. Al cerrarla, lo mismo al revés.
- **`ProgressSteps`:** al avanzar, la línea se llena y entonces cambia la marca. Al volver, se vacía.
- **`Slider`:** con un clic en la pista o con las flechas, el mando se desliza hasta su sitio. Al arrastrarlo va pegado al puntero.
- **`PaginationDots`:** al pulsar otra página, la marca viaja hasta ella. Con `fillMs`, las rayas que ya han pasado se quedan llenas, y al saltar se llenan o se vacían.

No cambia ninguna prop. Con movimiento reducido, todo es inmediato.

## Capabilities

### Modified Capabilities

- `component-library`: el movimiento de los cinco componentes.

## Impact

- `@jotis-me/react`: changeset menor. No rompe nada.
- `apps/docs`: las fichas de los cinco y el e2e de movimiento, que los mide fotograma a fotograma.
- Va en la misma PR que `redesign-home`.

## Fuera de este cambio

- La franja que alcanza al mando por detrás, como en un videojuego. Encaja mejor en barras que suben solas, no en un control.
- Un marco que viaje de una zona a otra.
