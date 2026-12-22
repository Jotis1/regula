# Proposal

## Why

Una app hecha con Regula para un cliente necesita el color de ese cliente, no el índigo. No hay una forma soportada de hacerlo: en una app real hubo que escribir un script que generase la escala entera y buscar a mano qué tokens cambiar (issue #81). Si cada app lo hace por su cuenta, cada una falla en un sitio distinto: el contraste del texto blanco, el modo oscuro o el anillo de foco.

## What Changes

- **`brandCss(color)` (nuevo), en `@jotis-me/tokens/brand`:** recibe el color del cliente en hexadecimal y devuelve el CSS que sustituye los tokens de marca en claro y en oscuro.
- **Guía:** el fundamento «Color» explica cómo usarlo, con un color fijo y con uno por cliente.
- **Rupturas:** ninguna. Changeset minor.

**Fuera de este cambio:** una herramienta visual en la web para elegir el color, y cambiar otras cosas del tema (tipografías, radios, grises).

## Capabilities

### New Capabilities

(ninguna)

### Modified Capabilities

- `design-tokens`: función que genera los tokens de marca a partir de un color.

## Impact

- `packages/tokens`: `src/brand.ts`, su entrada en `exports`, el build y los tests.
- `apps/docs`: una sección en el fundamento «Color». El MCP la sirve sin cambios.
