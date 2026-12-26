# Dos tarjetas de la portada, a la medida de lo que llevan

## Why

- **Los botones**: la tarjeta de «Cancelar» y «Guardar» es más ancha que su contenido, para que «Guardar» quepa cuando carga y crece. El resto del tiempo sobra sitio a la derecha.
- **El slider**: su tarjeta mide 99 px de alto, con el contenido pegado arriba y vacía por abajo.

## What Changes

- «Guardar» lleva un icono. Al cargar, el indicador ocupa su mismo hueco y el botón no cambia de ancho. La tarjeta mide lo que mide su contenido.
- El slider deja el mismo margen por encima del mando que por debajo del número.

## Capabilities

### Modified Capabilities

- `docs-site`: las tarjetas de la portada, además de contener su componente, no dejan huecos de sobra.

## Impact

- `apps/docs/src/components/home` y su prueba de navegador. Sin versión nueva.
- El hueco de más bajo el slider viene del propio `Slider` con `label="bottom"`. Se corrige en el paquete más adelante, con la versión de Stream.
