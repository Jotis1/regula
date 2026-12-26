# Un formato fijo para el historial de cambios, con enlaces

## Why

Cada entrada del historial está escrita a su manera: unas son una frase, otras un párrafo largo con diez componentes dentro. Nombran componentes y paquetes, pero no llevan a ellos. Y la página cuelga de Empezar sin aparecer en su navegación: al abrirla, el lateral enseña «Qué es Regula», «Instalación» y «Servidor MCP», y ninguno está marcado.

## What Changes

**Formato** (se amplía `VER-003`). Toda entrada nueva se escribe igual:

1. Una frase que resume el cambio para quien usa el paquete.
2. Una lista con un punto por componente, que empieza por su nombre: «`Select`: ...».
3. Si rompe algo, empieza por «**Cambio que rompe:**» y dice qué hay que cambiar.

`check:dev` comprueba lo que se puede comprobar: que haya una frase antes de la lista y que un cambio `major` diga cómo migrar.

**Página**:

- El nombre de un componente lleva a su página.
- Cada versión enseña los paquetes que se actualizan, con enlace a esa versión en npm.
- Vale también para las versiones antiguas, sin reescribir los `CHANGELOG.md` que ya están publicados.

**Sitio**: «Historial de cambios» pasa a ser una página más de Empezar, marcada en la cabecera y en el lateral. Su dirección no cambia.

## Capabilities

### Modified Capabilities

- `docs-site`: el historial enlaza lo que nombra y está en Empezar.
- `engineering-standards`: `VER-003` fija el formato de una entrada.

## Impact

- `apps/docs/src/pages/changelog.astro`, `src/lib/changelog.ts`, `src/nav.ts`, `versioning.yaml`, `scripts/check-dev.ts` y el README de `.changeset`, que aún habla de `@jotis-me/icons`.
