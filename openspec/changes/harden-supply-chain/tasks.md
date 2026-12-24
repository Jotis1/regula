# Tasks

## 1. Dependencias

- [ ] 1.1 `scripts/check-lockfile.ts` con la parte de `SEC-013` de `check-dev.ts` y los casos nuevos: otro nombre, bloque o clave repetidos, tarball local y registro ajeno. Verificar con un test por caso que falla sin el arreglo, y que el `bun.lock` de hoy pasa
- [ ] 1.2 Moverlo, con la auditoría, al job «Cambios», antes de cualquier instalación. Verificar que el job no instala y que «CI» falla si falla él
- [ ] 1.3 `scripts/check-action-shas.ts` en el mismo job. Verificar con un SHA de otra versión que falla
- [ ] 1.4 `trustedDependencies: []` en la raíz y su comprobación en `check:dev`. Verificar con una instalación limpia, el build y los tests que `sharp` funciona sin su script
- [ ] 1.5 `cooldown` de 7 días en los dos ecosistemas de `dependabot.yml`

## 2. Caché de Turbo

- [ ] 2.1 Token y equipo en el `env` del paso en todos los jobs de `ci.yml`, y `check-ci.ts` con sus tests. Verificar que un token en el job falla
- [ ] 2.2 Comprobar si las tareas de Turbo ven el token y apuntarlo en la PR
- [ ] 2.3 `remoteCache.signature` y la clave en los pasos de `main`. Verificar en la vista previa que Vercel construye sin la clave
- [ ] 2.4 (Dueño) Crear la clave y guardarla en GitHub y en el entorno Production de Vercel, solo ahí

## 3. Publicación

- [ ] 3.1 Repartir la PR de versión en dos jobs, sin `changesets/action`. Verificar con un test que ningún job con permiso de escritura instala, y que un diff con otro archivo se rechaza
- [ ] 3.2 Publicar con Node, sin `setup-bun`. Verificar con `node scripts/release.ts --dry-run`
- [ ] 3.3 Comparar los `.tgz` con los `package.json` del commit. Verificar con un test que una versión distinta para la publicación

## 4. Normas

- [ ] 4.1 `INT-006`, `AGT-006`, `AGT-007`, `SEC-004`, `SEC-007`, `SEC-013` y el ejemplo de `STK-002`. Verificar con los tests de normas y `get_standard`

## 5. Cierre

- [ ] 5.1 Build, tests, tipos, lint, `check:dev`, `check:ci`, `check:audit` y `openspec validate --strict`, todo en verde

## Workflow follow-up

- Tras fusionar, comprobar que el segundo job de `main` restaura de la caché firmada.
- En la siguiente versión, comprobar que la PR de versión se abre sola y que los tres paquetes salen con procedencia.
