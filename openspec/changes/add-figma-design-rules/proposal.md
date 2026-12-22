# Proposal

## Why

El archivo de Figma (Untitled UI 8.0) trae recomendaciones de diseño que Regula no recoge, o que solo están en la ficha de un componente. Quien diseña con Regula, persona o IA, tiene que volver al Figma para conocerlas. Con este cambio deja de hacer falta: lo que vale queda en Normas y llega a Claude Design, y lo que se descarta queda anotado con su motivo.

## What Changes

- **Diez normas nuevas**, con palabras propias:
  - Componentes: `CMP-004` a `CMP-009` (borrados, vacíos, cargas, avisos, controles de elección y modales).
  - Iconografía: `ICN-004` a `ICN-006` (icono con texto, dibujo conocido y tamaño máximo).
  - Accesibilidad: `ACC-009` (16 px en los campos en pantallas táctiles).
- **`CNT-006` nombra la página 404**, que también dice qué ha pasado y por dónde seguir.
- **Los campos de `@jotis-me/react` se escriben a 16 px en pantallas táctiles**, también en `size="sm"`. Hoy varios van a 14 px, e iOS hace zoom al enfocarlos.
- **`ACC-009` entra en la guía del artefacto**, que es lo que lee Claude Design. Las de Componentes e Iconografía ya entran solas.
- **El repaso completo del `.fig` queda en `design.md`**: cada recomendación, con la norma que la recoge o el motivo para dejarla fuera.

## Capabilities

### New Capabilities

(ninguna)

### Modified Capabilities

- `engineering-standards`: las diez normas nuevas y la página 404 en `CNT-006`.
- `component-library`: tamaño del texto de los campos en pantallas táctiles.
- `design-system-artifact`: la guía incluye `ACC-009`.

## Impact

- **Web:** `components.yaml`, `iconography.yaml`, `accessibility.yaml` y `content.yaml`, sus dibujos y los tests que cuentan normas (de 198 a 208).
- **Paquete:** los campos de `@jotis-me/react` que hoy bajan de 16 px, con su changeset. Con ratón no cambia nada.
- **Artefacto:** `scripts/artifact/src/guide.ts`. Hay que regenerarlo y publicarlo para que Claude Design vea las normas.
- **Fuera de alcance:** normas para páginas de marketing y de acceso, y quitar las menciones al Figma de las fichas.
