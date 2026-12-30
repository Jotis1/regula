# Lo que encontró la auditoría de seguridad

## Why

La auditoría de la 0.26.0 no encontró nada crítico ni alto, pero sí un hallazgo medio y dos bajos. El medio importa antes de la beta: la comprobación que para las dependencias falsas da por bueno un registro falso.

## What Changes

- **`check:lockfile` (media)**: falla si el repo guarda un `.npmrc`, un `bunfig.toml` o un `.env`. Hoy lee los dos primeros y busca en cada línea la dirección de npm, y `https://registry.npmjs.org.evil.example/` pasa. Regula no tiene ninguno.
- **Publicar en npm (baja)**: solo se puede desde `main` y con el visto bueno de Jotis en GitHub. Lo pide solo cuando hay una versión nueva, no en cada PR fusionada.
- **`/mcp` (baja)**: una petición lleva como mucho 3 mensajes, no 10. El peor caso baja de 1,15 MB a unos 350 kB, y un test avisa si vuelve a crecer.
- **CSP de la web**: cada página prohíbe también los plugins (`object-src`), cambiar la dirección base (`base-uri`) y enviar formularios a otra web (`form-action`).
- **Normas**: `SEC-005` pide publicar solo desde la rama principal y con aprobación, y `SEC-012`, esas tres directivas. Valen para las demás apps, no solo para Regula.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `standards-compliance`: la comprobación de procedencia no admite archivos que cambien el registro, y el e2e comprueba las tres directivas.
- `package-distribution`: publicar exige la rama principal y una aprobación.
- `mcp-server`: el máximo de mensajes por petición y el tamaño de la respuesta.
- `engineering-standards`: `SEC-005` y `SEC-012`.

## Impact

- `scripts/check-lockfile.ts`, `.github/workflows/release.yml`, `apps/docs/astro.config.mjs`, `apps/docs/src/features/mcp/` y `security.yaml`, con sus tests.
- El contrato del MCP sube a 0.13.0. Un agente que mande más de 3 mensajes en una petición recibe un error que dice el límite.
- Los paquetes de npm no cambian: no hay versión nueva por esto.
- **Lo que tiene que hacer Jotis:** aprobar cada publicación en GitHub y, una vez, pedir el entorno `npm` en los tres paquetes de npmjs.com. Tocar los ajustes de GitHub y de Vercel también espera su permiso.

## Out of scope

- Las mejoras menores de la auditoría: errores internos de `/mcp`, acciones `actions/*` por SHA, `turbo` fuera del lockfile en Vercel, los siete avisos de dependencias y comparar más campos de los `.tgz` antes de publicar.
- Acortar `list_changes`. Un agente que actualiza una app necesita leer todos los cambios, y su respuesta entera (110 kB) pesa menos que `/components.json` (774 kB), que es público.
