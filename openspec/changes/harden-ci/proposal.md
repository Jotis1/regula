# Proposal

## Why

La auditoría del 2026-12-23 encontró cinco sitios donde el CI y la publicación confían más de lo que deben. Ninguno es crítico y todos se cierran con cambios pequeños en los workflows y en las comprobaciones.

## What Changes

- **Caché de Turbo:** el token solo llega a los jobs que corren sobre `main`. Las PR construyen sin caché remota. Cambia `INT-006`.
- **CI de `main`:** un push a `main` comprueba siempre todo. Hoy puede saltárselo comparando solo con el push anterior, aunque aquel fallara o se cancelara.
- **Archivos movidos:** mover código a una carpeta que el CI se salta cuenta como cambio de código.
- **Dependencias:** `SEC-013` vigila también `optionalDependencies`, `overrides`, las direcciones SSH de Git y las direcciones escritas en `bun.lock`. Bun descarga lo que diga esa dirección, comprobado con la 1.5.0, y hoy nada la mira.
- **Publicación:** se reparte en tres jobs. El que puede publicar en npm solo recibe los paquetes ya hechos: no instala dependencias ni construye.
- **Caché de los tests de la web:** se vuelven a pasar si cambia un archivo de la raíz que leen, como `biome.json` o `ci.yml`.

Fuera de este cambio: firmar la caché de Turbo, fijar de dónde lee sus datos el MCP y la herramienta que sincroniza el artefacto de Claude Design.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `engineering-standards`: `INT-002`, `INT-006` y `SEC-013`.
- `standards-compliance`: detección de cambios, normas de CI comprobadas, caché remota y procedencia de las dependencias.
- `package-distribution`: permisos de la publicación.

## Impact

- `.github/workflows/ci.yml` y `release.yml`, `scripts/` con sus tests, `turbo.json` y dos archivos de normas.
- Las apps de la suite que usan la caché remota tienen que cambiar una línea de su CI para seguir cumpliendo `INT-006`.
- El CI de una PR tarda algo más, porque cada job construye los paquetes. El de `main` corre también cuando solo se archiva un cambio.
- Sin cambios en los paquetes ni en npm: el editor de confianza sigue siendo `release.yml`.
