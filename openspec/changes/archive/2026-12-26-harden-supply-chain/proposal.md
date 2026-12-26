# Proposal

## Why

La auditoría de seguridad del 2026-12-24 encontró que el CI y la publicación aún confían de más en las dependencias. No hay nada crítico, pero conviene cerrarlo antes de la beta. Dos fallos están comprobados con Bun 1.5.0: `bun.lock` puede cambiar un paquete por otro sin que `SEC-013` avise.

## What Changes

- **Lockfile:** `SEC-013` se comprueba antes de instalar nada y detecta un paquete con otro nombre, un bloque repetido, un tarball local y un registro que no es el de npm.
- **Auditoría:** corre también antes de instalar.
- **Acciones de terceros:** el CI comprueba que el SHA fijado es el de la versión que dice el comentario.
- **Scripts de instalación:** `trustedDependencies` queda declarado y vacío. Sin declararlo, Bun confía en una lista propia de 367 paquetes, y uno de los nuestros (`sharp`) está en ella.
- **Token de la caché de Turbo:** lo recibe solo el paso que lo usa, no todo el job.
- **Caché de Turbo firmada:** una vista previa de Vercel no podrá dejar archivos que use producción.
- **PR de versión:** el job que ejecuta dependencias deja de tener permiso de escritura.
- **Publicación en npm:** el job que publica deja de usar Bun, que hoy sale de una caché compartida, y comprueba que las versiones son las del commit.
- **Dependabot:** espera 7 días antes de proponer una versión nueva.
- **Normas:** cambian `INT-006`, `AGT-006`, `AGT-007`, `SEC-004`, `SEC-007`, `SEC-013` y un ejemplo de `STK-002`.

Fuera de este cambio: una dependencia comprometida que altere el paquete mientras se construye. Lo reducen el lockfile, la espera y la auditoría, pero no lo evitan.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `standards-compliance`: normas de CI, caché remota, procedencia de las dependencias, acciones y scripts de instalación.
- `engineering-standards`: las normas de la lista de arriba.
- `package-distribution`: permisos de la PR de versión y de la publicación.

## Impact

- `.github/`, `scripts/`, `turbo.json`, `package.json` y cuatro archivos de normas. Ningún paquete cambia.
- Las apps de la suite que usan la caché remota tienen que mover el token al paso para seguir cumpliendo `INT-006`.
- Las vistas previas de Vercel construyen sin caché remota y tardan algo más.
- Hace falta una clave nueva en GitHub y en Vercel, que pone el dueño del repo.
