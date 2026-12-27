# Highlight

## Why

Para destacar unas palabras, hoy solo hay negrita, color o subrayado. Falta una forma con más carácter, que sirva en un titular o en una frase clave: el texto marcado como si alguien lo hubiera seleccionado.

## What Changes

La referencia es la maqueta «Texto destacado».

- **`Highlight`, componente nuevo:** envuelve unas palabras y las pinta como una selección, con un tirador arriba al principio y otro abajo al final.
- **Vale para una palabra, un titular o varias líneas.** Los tiradores crecen con la letra y solo salen al principio y al final.
- **Se puede marcar en directo:** al pasar `active` a verdadero, la selección avanza de principio a fin en 300 ms. Al cargar la página no se mueve nada.
- **La selección normal, la que se hace con el ratón, lleva el mismo color** en todas las apps que usan los estilos de Regula. Sale de la marca: si una app cambia la suya, cambian las dos.

## Capabilities

### Modified Capabilities

- `component-library`: `Highlight`.

## Impact

- `@jotis-me/react`: componente nuevo, con changeset menor.
- `@jotis-me/tokens`: el color de la selección, en los estilos base.
- `apps/docs`: ficha, ejemplo y capturas.
- Va en la misma PR que `redesign-home`.

## Fuera de este cambio

- Otros estilos, como rotulador, círculo o subrayado a mano.
- Elegir un color distinto del de la marca.
- Mover los tiradores: es un adorno, no una selección de verdad.
