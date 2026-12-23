# Design

## Context

La motivación está en proposal.md. Lo que condiciona el diseño:

- En una PR de una rama del repo, GitHub usa el `ci.yml` de esa rama y le da los secretos. Las PR desde forks no los reciben.
- Hoy los jobs de navegador restauran de la caché 5 de 6 construcciones y tardan entre 81 y 122 segundos en ese paso.
- `release.ts` empaqueta, publica y etiqueta en el mismo proceso, con todo el repo instalado.
- npm liga el editor de confianza al archivo `release.yml`, no al job.

## Goals / Non-Goals

**Goals:** que el código sin fusionar y las dependencias no tengan a mano credenciales que no necesitan.

**Non-Goals:** defenderse de alguien con permiso de escritura en el repo, que ya puede cambiar el propio workflow. Hoy solo escribe una persona.

## Decisions

**1. Condición en el `env` del job.** `${{ github.ref == 'refs/heads/main' && secrets.TURBO_TOKEN || '' }}`. Vale para el push y para las capturas a mano. La alternativa, un entorno de GitHub limitado a `main`, protege también de quien edita el workflow, pero añade configuración fuera del repo para un riesgo que hoy no existe.

**2. Sin firma de la caché.** Las vistas previas de Vercel también construyen el código de las PR y tienen su propio acceso a la caché del equipo. Cerrarlo pide una clave de firma en GitHub y otra solo en la producción de Vercel. Queda apuntado como riesgo, y este cambio quita lo principal: que el token se pueda leer desde una PR.

**3. En `main` no se compara nada.** El paso de detección recibe la base solo en las PR. Sin base, el script ya decide comprobarlo todo, así que el arreglo es quitar una expresión.

**4. `git diff --no-renames`.** Un archivo movido sale con sus dos rutas, y la de origen manda correr el código.

**5. Las direcciones de `bun.lock`.** En cada paquete, el segundo valor está vacío si viene del registro. Hoy lo está en los 1.061. La comprobación falla si alguno no lo está. `overrides` se recorre entero, porque admite anidados.

**6. Tres jobs en `release.yml`.**

| Job | Permisos | Hace |
| --- | --- | --- |
| Versión | escribir en el repo y en las PR | Instala y abre o actualiza la PR de versión |
| Paquetes | leer | Instala, construye y guarda los `.tgz` |
| Publicación | `id-token` y escribir etiquetas | Descarga los `.tgz`, publica con `--ignore-scripts` y etiqueta |

Los dos últimos corren solo si no quedan changesets. `release.ts` se parte igual: `pack.ts` hace los `.tgz`, y `release.ts` publica los que recibe. Las etiquetas las crea con `git tag`, con el nombre y la versión de cada paquete, porque `changeset tag` obliga a instalar.

**7. Un test vigila `release.yml`.** Falla si un job con `id-token: write` instala o construye.

## Risks / Trade-offs

- [La publicación nueva solo se prueba de verdad al publicar] → Antes, `release.ts --dry-run` con los `.tgz` en local. El primer estreno es la 0.16.2; si falla, no se publica nada y se corrige, porque el script se salta lo ya publicado.
- [Etiquetas distintas a las de hoy] → Un test compara el nombre con el de las etiquetas existentes, como `@jotis-me/react@0.16.1`.
- [PR más lentas] → Se mide en la primera PR y se apunta en ella.
- [Una dependencia comprometida al construir aún puede alterar el paquete] → Este cambio no lo evita. Lo cubren el lockfile, la auditoría y no ejecutar scripts de instalación.

## Migration Plan

Una sola PR. Para volver atrás se revierte: no hay configuración fuera del repo.
