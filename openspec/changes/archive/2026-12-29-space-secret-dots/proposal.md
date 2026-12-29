# Una clave se tapa siempre igual

## Why

Scaena escribe a mano los puntos que tapan una clave. Salen juntos, se leen mal y no se pueden copiar. `Input` ya sabe hacerlo, pero sus puntos también van muy juntos y nada dice que haya que usarlo.

## What Changes

- `Input` con `type="password"` va en Geist Mono y separa los puntos. Al enseñar lo escrito sigue en mono, sin la separación.
- Norma nueva, `CMP-017`: un secreto va en ese campo, nunca con puntos escritos a mano.
- La ficha de `Input` explica cómo enseñar una clave que se copia y no se edita.

## Capabilities

### Modified Capabilities

- `component-library`: el aspecto de un campo con un secreto.

## Impact

- `packages/react`, con changeset menor. Cambia cómo se ven las contraseñas en todas las apps.
- Una norma más en la guía y en el MCP.

## Fuera de este cambio

- Un componente para claves. `Input` con `readOnly` y `trailingButton` ya lo es.
- Enseñar los últimos caracteres. Un campo de contraseña del navegador no puede.
