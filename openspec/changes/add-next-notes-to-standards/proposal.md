# Proposal

## Why

Al construir una app Next.js con Regula (issue #81), cuatro normas se quedaron cortas en Next. Hubo un despliegue fallido y dudas sin respuesta:
- **`SEO-007`:** Next fusiona los metadatos por arriba. Un `openGraph` en una página sustituye entero al del layout, y la página pierde la imagen de la tarjeta.
- **`SEO-002`:** leer `metadataBase` de una variable obligatoria del entorno validado rompe el 404 prerenderizado en una vista previa sin esa variable. Además, el canonical de la raíz sale sin barra final y parece un error, pero no lo es.
- **`SEO-003`:** pide un sitemap «generado a partir de las páginas», y el App Router no descubre las páginas solo, así que no se sabe qué cumple la norma.
- **`AGT-001` y `AGT-002`:** no dicen qué hacer con el `AGENTS.md` que escribe `next dev` (Next ≥ 16). Medido en `next` 16.5: `next dev` mete un bloque entre marcadores (`<!-- BEGIN:nextjs-agent-rules -->`) en el `AGENTS.md` de la carpeta de la app. Si no existe, lo crea, y si se borra el bloque, lo vuelve a escribir. Solo se apaga con `agentRules: false` en `next.config`.

## What Changes

- **`SEO-002` (DEBE):** en Next, `metadataBase` es el dominio de producción escrito en el código, o una variable con ese valor por defecto, nunca una variable obligatoria. La norma dice también que el canonical de la raíz sin barra final (`https://dominio`) es correcto. Gana un ejemplo bueno de Next y uno malo (`metadataBase` de `env.SITE_URL` sin valor por defecto).
- **`SEO-003` (DEBE):** en Next, «generado a partir de las páginas» significa un `app/sitemap.ts` construido desde una lista de rutas públicas que comparten el sitemap y los metadatos, no un XML escrito a mano. Gana el ejemplo de Next.
- **`SEO-007` (DEBERÍA):** en Next, una página que define su `openGraph` parte del común del layout (`...sharedOpenGraph`) para no perder la imagen. Gana un ejemplo bueno y uno malo.
- **`AGT-001` y `AGT-002` (DEBE):** el bloque que escribe `next dev` se versiona (decisión del usuario):
  - si la app está en la raíz, el bloque convive con el resto del `AGENTS.md` de la raíz;
  - si está en una subcarpeta, esa carpeta puede tener un `AGENTS.md` con solo los bloques de Next y un `CLAUDE.md` con solo `@AGENTS.md`, para que Claude Code lo lea;
  - no se admite ningún otro `AGENTS.md` fuera de la raíz.
- **`check:dev` lo comprueba:** fuera de la raíz, un `AGENTS.md` solo puede traer bloques de Next entre sus marcadores y tiene que tener al lado su `CLAUDE.md` con `@AGENTS.md`.

## Capabilities

### New Capabilities

(ninguna)

### Modified Capabilities

- `engineering-standards`: notas de Next en el área de SEO y el `AGENTS.md` de Next en el área de agentes.
- `standards-compliance`: `check:dev` comprueba los `AGENTS.md` que no están en la raíz.

## Impact

- **Normas:** `apps/docs/src/content/standards/seo.yaml` (`SEO-002`, `SEO-003` y `SEO-007`) y `agents.yaml` (`AGT-001` y `AGT-002`). Los IDs y los niveles no cambian.
- **Scripts:** `scripts/check-dev.ts` y su test.
- **Regula:** hoy no tiene ningún `AGENTS.md` fuera de la raíz. Si alguien arranca `next dev` en `examples/next`, el que aparezca tiene que cumplir la norma.
- **Paquetes publicados y contrato del MCP:** sin cambios. Sin changeset.
- **Fuera de alcance:** los bloques opcionales de Next (`agentUpgrade` y `agentFeedback`). La norma admite cualquier bloque entre marcadores de Next, pero no exige activarlos.
