# Highlight

## Why

Para destacar unas palabras, hoy solo hay negrita, color o subrayado. Falta una forma con más carácter, que sirva en un titular o en una frase clave: el texto marcado como si alguien lo hubiera seleccionado.

## What Changes

La referencia es la maqueta «Texto destacado».

- **`Highlight`, componente nuevo:** envuelve unas palabras y las pinta como una selección, con un tirador arriba al principio y otro abajo al final.
- **Vale para una palabra, un titular o varias líneas.** Los tiradores crecen con la letra y solo salen al principio y al final.
- **Se puede marcar en directo:** al pasar `active` a verdadero, la selección avanza de principio a fin en 300 ms. Al cargar la página no se mueve nada.
- **Mismo color que la selección normal,** la que hace quien lee con el ratón.

## Capabilities

### Modified Capabilities

- `component-library`: `Highlight`.

## Impact

- `@jotis-me/react`: componente nuevo, con changeset menor.
- `apps/docs`: ficha, ejemplo y capturas.
- Va en la misma PR que `redesign-home`.

## Fuera de este cambio

- Otros estilos, como rotulador, círculo o subrayado a mano.
- Elegir el color.
- Mover los tiradores: es un adorno, no una selección de verdad.
