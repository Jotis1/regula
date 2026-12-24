# Design

## Context

- El repo es público. El ruleset de `main` pide PR y el check «CI», con cero aprobaciones. Solo escribe una persona.
- `check:dev` corre después de `bun install` y de Biome, y lanza `tsc`: los tres ejecutan código que sale del lockfile que se quiere comprobar.
- Probado con Bun 1.5.0 y `--frozen-lockfile`: con `"clsx": ["is-number@7.0.0", ...]` instala `is-number`. Con dos bloques `packages`, Bun usa el primero y `Bun.JSONC.parse` devuelve el último.

## Goals / Non-Goals

**Goals:** que el código de las dependencias no tenga credenciales que no necesita, y que un lockfile manipulado no pase en verde.

**Non-Goals:** defenderse de quien puede cambiar los workflows en una PR que una persona aprueba.

## Decisions

**1. `scripts/check-lockfile.ts`, en el job «Cambios».** Ese job no instala nada y la puerta «CI» depende de él, así que ningún código del lockfile puede alterar el resultado. La parte de `SEC-013` sale de `check-dev.ts` y se borra de allí. Solo importa módulos de Bun y de Node. La auditoría se mueve al mismo job: tampoco necesita instalar.

**2. Qué mira en `bun.lock`.**
- El nombre del paquete es el final de su clave. Solo puede ser otro si un manifiesto o una dependencia lo declara con `npm:<nombre>@`. Hoy hay tres: `react-18`, `react-dom-18` y `path-to-regexp-updated`.
- El texto tiene un solo bloque `packages` y tantas líneas de paquete como claves leídas. Hoy son 1.068 y 1.068. Así cae también una clave repetida dentro del bloque, sin escribir otro analizador.
- Una ruta local o un `.tgz` no valen, y tampoco un `.npmrc` o `bunfig.toml` con otro registro.

**3. SHA de las acciones con `git ls-remote`.** Un paso del mismo job pide la etiqueta del comentario al repo de la acción y la compara con el SHA. Necesita red, por eso no va en `check:dev`. Alternativa descartada: el ajuste de GitHub que obliga a fijar por SHA, porque no comprueba de qué versión es.

**4. Token de Turbo en el `env` del paso.** `check-ci.ts` lo exige ahí y lo rechaza en el job y en el workflow. Al aplicar se comprueba si las tareas que lanza Turbo ven la variable. Si la ven, se dice en la PR.

**5. Firma de la caché.** `remoteCache.signature: true` en `turbo.json`, con la clave `TURBO_REMOTE_CACHE_SIGNATURE_KEY` en el paso de Turbo de `main` y en el entorno Production de Vercel. La vista previa no la tiene, así que no puede dejar nada que otros acepten. Según la documentación de Turbo, lo que no pasa la firma cuenta como si no estuviera en la caché.

**6. La PR de versión, en dos jobs.**

| Job | Permisos | Hace |
| --- | --- | --- |
| Versión | leer | Instala, calcula las versiones y guarda el diff como artifact |
| PR de versión | escribir en el repo y en las PR | Aplica el diff y abre o actualiza la PR con `git` y `gh`. No instala nada |

El segundo job rechaza un diff que toque algo más que `.changeset/`, `bun.lock` y el `package.json` y el `CHANGELOG.md` de cada paquete. `changesets/action` desaparece, porque solo sabe hacerlo todo en un job. La rama sigue siendo `changeset-release/main`.

**7. Publicar con Node.** `node scripts/release.ts`: Node 24 ya está en ese job y lee TypeScript. Se quita `setup-bun` y con él la caché. Alternativa: `no-cache: true` en `setup-bun`, una línea, pero deja una acción de terceros en el único job que puede publicar.

**8. Versiones del commit.** `release.ts` compara nombre y versión de cada `.tgz` con los `package.json` de su checkout, y para antes de publicar si no son los mismos tres.

**9. Dependabot con `cooldown` de 7 días.** GitHub ya espera 3 por defecto desde julio de 2026. Las actualizaciones de seguridad no esperan.

## Risks / Trade-offs

- [El flujo de publicación nuevo solo se prueba de verdad al publicar] → `release.ts --dry-run` con Node en local y un test de `release.yml`. Si falla, no se publica nada y se corrige.
- [Turbo puede fallar en vez de construir cuando hay firma y falta la clave] → Se prueba en la vista previa de la PR antes de fusionar. Si falla, la firma sale de este cambio.
- [Con la clave sin poner, `main` construye sin caché] → Más lento, pero no falla. Las claves se ponen antes de fusionar.
- [Un cambio de formato de `bun.lock`] → La comprobación falla y lo dice. Se adapta en la PR que sube Bun.

## Migration Plan

Una PR. Antes de fusionarla, el dueño pone la clave en GitHub y en Vercel. Para volver atrás se revierte la PR.
