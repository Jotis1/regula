# Todos los iconos en el ejemplo interactivo

## Why

En la página de un componente, el selector de icono ofrece 82 iconos: los que usan los propios componentes. Los componentes aceptan los 1.181 de Untitled UI y también un logo, pero quien prueba uno en la web cree que solo existen esos. Se dejó así para que cada página no cargara el set entero.

## What Changes

- El selector de icono ofrece todos los iconos, y los logos de `@jotis-me/assets`, entre ellos los de redes sociales.
- Lo que falta se carga al abrir el selector, no con la página.
- Es un panel con buscador y una rejilla de iconos, que se filtra al escribir.
- El código que se copia lleva el import que toca, también con un logo.

## Capabilities

### Modified Capabilities

- `docs-site`: qué iconos ofrece el ejemplo interactivo.

## Impact

- Solo `apps/docs`. Ningún paquete cambia y no hay changeset.
- Sin abrirlo, las páginas pesan lo mismo que hoy.

## Fuera de este cambio

- Subir un SVG propio desde el ejemplo.
