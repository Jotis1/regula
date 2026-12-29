# Tasks

## 1. Procedencia de las dependencias

- [ ] 1.1 `check:lockfile` falla si encuentra un `.npmrc` o un `bunfig.toml`; los dos registros falsos de la auditoría, en `check-lockfile.test.ts`
- [ ] 1.2 Comprobar con un proyecto de prueba si un `.env` cambia el registro de `bun install`; si lo cambia, `check:lockfile` falla también con un `.env` subido al repo, con su test

## 2. Publicación

- [ ] 2.1 `version` dice si la versión ya está etiquetada, y `pack` y `publish` corren solo si no; comprobado con un test en `release.test.ts` y con las dos situaciones en local
- [ ] 2.2 `environment: npm` en `publish`, con un test que falla si se quita, y el comentario de `release.yml` al día
- [ ] 2.3 Con permiso de Jotis, crear en GitHub el entorno `npm`, solo para `main` y con Jotis de revisor; comprobado leyendo sus reglas con la API
- [ ] 2.4 `SEC-005` con el entorno, su porqué y su ejemplo; comprobado con los tests de normas

## 3. MCP

- [ ] 3.1 Máximo de 3 mensajes, con su test y el de los 500 kB con los datos reales
- [ ] 3.2 Contrato 0.13.0 y su línea en el historial; comprobado con `mcp-contract.test.ts`
- [ ] 3.3 Con permiso de Jotis, comprobar en Vercel la regla de 100 peticiones por minuto de `/mcp`, y crearla si no está

## 4. CSP

- [ ] 4.1 Las tres directivas en `astro.config.mjs`, con un test que las busca en cada página construida
- [ ] 4.2 `SEC-012` con las tres directivas y su ejemplo; comprobado con los tests de normas

## 5. Cierre

- [ ] 5.1 Tests, tipos, lint, normas y e2e de la web en los tres navegadores

## Workflow follow-up

- Tras fusionar, Jotis pide el entorno `npm` en los tres paquetes de npmjs.com, y se comprueba en la siguiente publicación.
- Mirar en regula.jotis.me que las páginas traen las tres directivas.
