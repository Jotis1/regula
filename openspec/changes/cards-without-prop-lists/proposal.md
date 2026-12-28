# Fichas sin la lista de props repetida

## Why

Cada ficha tiene una tabla con sus props y, debajo, un párrafo «Props.» que las vuelve a listar. Está en las 145 fichas y casi siempre dice lo mismo que la tabla. Además hay que mantenerlo a mano, y el MCP lo envía dos veces a cada agente.

## What Changes

- Desaparece el párrafo «Props.» de todas las fichas.
- Lo que solo estaba ahí pasa a su sitio: a la descripción de la prop si habla de una, como cuánto mide cada tamaño de `Button`, o a otro apartado de la ficha si habla del aspecto.
- Las 48 props de la tabla que hoy no tienen descripción pasan a tenerla. Un test falla si aparece otra sin ella.
- El índice `/components/` pierde el desplegable «Ir a un grupo», que hacía lo mismo que las tarjetas de debajo. El número de componentes de cada tarjeta pasa a un badge.

## Capabilities

### Modified Capabilities

- `docs-site`: la ficha de cada componente.

## Impact

- `apps/docs`: las 145 fichas, su página y sus tests. Las respuestas del MCP pesan menos.
- `@jotis-me/react`: solo comentarios de los tipos, que se ven al programar. Changeset `patch`.

## Fuera de este cambio

- Pasar todas las descripciones a un solo idioma.
