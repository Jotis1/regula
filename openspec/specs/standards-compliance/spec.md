# standards-compliance Specification

## Purpose
Cómo cumple Regula sus propias normas: las comprobaciones de CI y los tests que fallan cuando un paquete, un commit o una norma se salen de lo definido.

## Requirements

### Requirement: Regula cumple las normas verificables
Cada norma cuya verificación sea Biome, CI o test SHALL tener su comprobación funcionando en el repo de Regula y en verde en la rama principal. Una norma SHALL NOT publicarse como automática si su comprobación no existe todavía.

#### Scenario: Norma sin comprobación
- **WHEN** una norma dice que la verifica un paso de CI que no existe en `ci.yml`
- **THEN** los tests de la fuente de normas fallan y nombran la norma

### Requirement: Nombres de paquete comprobados
El CI SHALL comprobar el `name` de cada `package.json` del workspace y SHALL fallar si:
- un paquete privado no está en dominio inverso bajo `me.jotis.regula`;
- un paquete público no usa el scope `@jotis-me`.

Todos los paquetes del repo SHALL cumplirlo: `me.jotis.regula` (raíz), `me.jotis.regula.docs`, `me.jotis.regula.example.astro`, `me.jotis.regula.example.next` y `me.jotis.regula.artifact`, además de los tres `@jotis-me/*` publicados.

#### Scenario: Paquete privado mal nombrado
- **WHEN** una PR añade un paquete privado llamado `example-vite`
- **THEN** el CI falla, nombra el `package.json` y propone `me.jotis.regula.example.vite`

#### Scenario: Repo actual
- **WHEN** corre el CI en la rama principal
- **THEN** la comprobación de nombres pasa

### Requirement: Commits comprobados en las PR
En cada PR, el CI SHALL comprobar que todos los commits que trae la PR siguen Conventional Commits. SHALL fallar nombrando el commit y la regla que incumple. Los commits de fusión que genera GitHub SHALL quedar fuera. Los commits que ya están en la rama principal no se reescriben ni se comprueban.

#### Scenario: Commit sin tipo
- **WHEN** una PR trae un commit `Arreglos en la propuesta`
- **THEN** el CI falla en el job de commits y nombra ese commit

#### Scenario: Commit con cuerpo y coautor
- **WHEN** una PR trae un commit `fix(docs): el historial pinta las tablas`, con un cuerpo y un pie `Co-Authored-By:`
- **THEN** el job de commits pasa

### Requirement: PR de versión con formato
El PR de versión que abre changesets y su commit SHALL llamarse `chore(release): versión de los paquetes`.

#### Scenario: Siguiente versión
- **WHEN** se fusiona en la rama principal una PR con un changeset
- **THEN** el PR de versión que se abre y su commit se llaman `chore(release): versión de los paquetes`

### Requirement: CI de Regula con detección y puerta
El CI de Regula SHALL decidir en un job de detección si hay que comprobar código: SHALL saltarse los jobs pesados solo si todo lo cambiado está en `openspec/changes/archive/**`, `.claude/commands/**`, `.claude/skills/**` o `.agents/skills/**`. Un job puerta llamado «CI» SHALL depender de todos los demás y fallar si alguno falló o se canceló. El ruleset de `main` SHALL exigir solo «CI».

#### Scenario: PR solo de cambios archivados de OpenSpec
- **WHEN** una PR solo cambia archivos de `openspec/changes/archive/`
- **THEN** los jobs de comprobaciones y de navegador salen saltados, «Commits» corre, y «CI» pasa en menos de 5 minutos

#### Scenario: PR que toca el CI
- **WHEN** una PR cambia `openspec/` y `.github/workflows/ci.yml`
- **THEN** corren todos los jobs

#### Scenario: Un job falla
- **WHEN** falla uno de los shards de navegador
- **THEN** «CI» falla y la PR no se puede fusionar

#### Scenario: PR que toca la configuración del agente
- **WHEN** una PR solo cambia `.claude/settings.json`
- **THEN** corren todos los jobs, porque la comprobación de las normas de desarrollo lee ese fichero

### Requirement: Normas de CI comprobadas
El paso «Normas de CI» SHALL fallar, nombrando archivo y norma, si:
- el workflow del CI filtra `pull_request` por rutas o ramas;
- falta el job «CI» con `if: always()` y todos los demás jobs en sus `needs`;
- falta `concurrency` con `cancel-in-progress`;
- un `vercel.json` no usa `turbo query affected` en `ignoreCommand`;
- un paso que ejecuta Turbo no recibe `TURBO_TOKEN` ni `TURBO_TEAM`, o el token llega a otro paso o fuera de `main`;
- la detección de cambios compara un push con el anterior.

#### Scenario: Job nuevo fuera de la puerta
- **WHEN** una PR añade un job al CI y no lo añade a los `needs` de «CI»
- **THEN** el paso «Normas de CI» falla y nombra el job

#### Scenario: Repo actual
- **WHEN** corre el CI en la rama principal
- **THEN** el paso «Normas de CI» pasa

#### Scenario: Token en todas las ejecuciones
- **WHEN** una PR pone `TURBO_TOKEN` en un paso sin la condición de la rama principal
- **THEN** el paso «Normas de CI» falla y nombra el job

#### Scenario: Token en todo el job
- **WHEN** una PR pone `TURBO_TOKEN` en el `env` de un job
- **THEN** el paso «Normas de CI» falla y nombra el job

### Requirement: Navegador repartido
Los e2e de la web SHALL correr en paralelo en varios jobs de Windows, repartidos por navegador: Firefox, WebKit y Chromium en partes. Cada uno que falle SHALL subir sus resultados. Lighthouse, los e2e de tokens y assets, los ejemplos y el artefacto SHALL ir en un job aparte, también en Windows. Ninguno de esos jobs SHALL pasar de 15 minutos en una PR con código.

#### Scenario: PR con código
- **WHEN** una PR cambia un componente
- **THEN** todos los e2e corren repartidos en los jobs, y desde el primero hasta «CI» pasan menos de 15 minutos

### Requirement: Caché remota de Turbo en el CI
En `main`, los pasos del CI que ejecutan Turbo SHALL usar la caché remota del equipo de Vercel con `TURBO_TOKEN` y `TURBO_TEAM`. En una PR no SHALL recibir el token: SHALL construir sin caché remota y no fallar por eso. Los demás pasos del job no SHALL recibirlo. Lo guardado en la caché SHALL ir firmado con una clave que solo tienen `main` y la producción de Vercel, y lo que no lleve esa firma no SHALL usarse.

#### Scenario: Segundo job de la misma ejecución
- **WHEN** en un push a `main` el job de comprobaciones ya construyó los paquetes y un shard de navegador ejecuta `turbo run build`
- **THEN** el shard restaura el build de la caché remota en lugar de construirlo

#### Scenario: PR de una rama del repo
- **WHEN** corre el CI de una PR
- **THEN** ningún job tiene el token de la caché, y todos pasan construyendo en local

#### Scenario: Archivo que deja una vista previa
- **WHEN** la vista previa de una PR guarda en la caché un build que `main` también necesita
- **THEN** `main` y producción no lo usan y construyen el suyo

### Requirement: Web desplegada solo si cambia
El proyecto de Vercel de la web SHALL saltarse el build cuando `me.jotis.regula.docs` no está afectado por el cambio, según `turbo query affected` desde el commit anterior desplegado. Si la historia no basta para compararlo, SHALL construir.

#### Scenario: Fusión solo de OpenSpec
- **WHEN** se fusiona en `main` una PR que solo cambia `openspec/`
- **THEN** Vercel no construye y `regula.jotis.me` sigue sirviendo el despliegue anterior

#### Scenario: Fusión que cambia Turbo
- **WHEN** se fusiona en `main` una PR que cambia `turbo.json`
- **THEN** Vercel construye y despliega la web

### Requirement: Herramientas del stack comprobadas
El paso «Normas de desarrollo» del CI SHALL fallar, nombrando el archivo y la norma, si:
- una app de `apps/` o `examples/` no depende de `next` ni de `astro`;
- `packageManager` no fija una versión exacta de Bun, hay otro lockfile o el CI instala Bun sin `bun-version-file`;
- hay ESLint o Prettier, como dependencia o como configuración.

#### Scenario: Repo actual
- **WHEN** corre el CI en la rama principal
- **THEN** el paso «Normas de desarrollo» pasa

#### Scenario: Prettier añadido
- **WHEN** una PR añade `prettier` a las `devDependencies` de la web
- **THEN** el paso falla y nombra `apps/docs/package.json` y la norma de Biome

### Requirement: Configuración del stack comprobada
El paso «Normas de desarrollo» SHALL fallar, nombrando el archivo y la norma, si:
- a `biome.json` le falta alguna pieza del bloque de la guía, o tiene alguna regla en `warn`;
- el paso «Biome» no usa `--error-on-warnings`;
- un script `build`, `typecheck` o `test` de la raíz no usa `turbo run`;
- una app con `vercel.json` no tiene `engines.node`;
- falta `.github/dependabot.yml`, o no revisa cada semana `bun` y `github-actions` con el prefijo `build`.

#### Scenario: Regla en warn
- **WHEN** una PR pone `noEnum` en `warn`
- **THEN** el paso falla y nombra `biome.json` y la norma de los niveles

#### Scenario: Sangría con espacios
- **WHEN** una PR pone `"indentStyle": "space"` en `biome.json`
- **THEN** el paso falla y nombra `biome.json` y la norma del bloque

### Requirement: Tipografía comprobada
El paso «Normas de desarrollo» SHALL fallar si un archivo de texto que sigue Git, fuera de lo que `LNG-005` deja fuera, tiene un «·», un «—» o un «–» que no sea una cita suelta del carácter. El mensaje SHALL nombrar el archivo, la línea y `LNG-005`.

En cada PR, el paso «Tipografía» del job «Commits» SHALL fallar si un commit de la PR, salvo los de un bot, lleva alguno de esos caracteres en el título o en el cuerpo, y SHALL nombrar el commit.

#### Scenario: Raya en un comentario
- **WHEN** una PR añade a un componente un comentario con una raya («—»)
- **THEN** «Normas de desarrollo» falla y nombra el archivo, la línea y `LNG-005`

#### Scenario: Punto medio en un commit
- **WHEN** una PR trae un commit con «·» en el título
- **THEN** «Tipografía» falla y nombra el commit

#### Scenario: Commit de Dependabot con notas de versión
- **WHEN** Dependabot sube una dependencia y el cuerpo de su commit copia unas notas de versión con «—»
- **THEN** «Tipografía» pasa

### Requirement: Regula cumple la tipografía
Los textos de Regula SHALL cumplir `LNG-005`: la guía, los comentarios, el JSDoc, los tests, las especificaciones de OpenSpec que no están archivadas y los textos que pintan los componentes. Los textos de `@jotis-me/react` que cambian de separador SHALL llevar un changeset `patch`.

#### Scenario: Repo actual
- **WHEN** corre el paso «Normas de desarrollo» en la rama principal
- **THEN** no informa de ningún «·», «—» ni «–»

### Requirement: Normas de código comprobadas
El paso «Normas de desarrollo» SHALL fallar, nombrando el archivo y la norma, si:
- el tsconfig de un workspace, ya resuelto con sus `extends`, no tiene alguno de los flags del área de código;
- un workspace con tsconfig no tiene script `typecheck`;
- el código tiene un `@ts-ignore`, un `@ts-nocheck`, o un `@ts-expect-error` o `biome-ignore` sin motivo;
- un paquete publicado no compila con `NodeNext`.

#### Scenario: Ejemplo sin typecheck
- **WHEN** una PR añade un ejemplo con tsconfig y sin script `typecheck`
- **THEN** el paso falla y nombra el `package.json` y la norma de `typecheck`

### Requirement: Normas de documentación comprobadas
El paso «Normas de desarrollo» SHALL fallar, nombrando el archivo y la norma, si en un paquete publicado, fuera de los `*.generated.*` y de `internal/`:
- un export público, o una propiedad de una interfaz o de un tipo objeto de nivel superior, no lleva JSDoc;
- un `@deprecated` no dice qué usar.

#### Scenario: Prop sin documentar
- **WHEN** una PR añade a `Button` una prop sin JSDoc
- **THEN** el paso falla y nombra el archivo, la prop y la norma

### Requirement: READMEs comprobados
El paso «Normas de desarrollo» SHALL fallar si un paquete publicado no tiene README o no enlaza a `https://regula.jotis.me`, o si el README de la raíz no tiene, en sus bloques de código, los comandos de instalar, arrancar, construir y probar.

#### Scenario: README de la raíz sin comandos
- **WHEN** el README de la raíz solo tiene `bun install`
- **THEN** el paso falla y dice que faltan los comandos de arrancar, construir y probar

### Requirement: Normas de dependencias comprobadas
El paso «Normas de desarrollo» SHALL fallar, nombrando el archivo y la norma, si:
- un paquete publicado tiene un framework compartido en `dependencies`, una dependencia 0.x con rango o no declara `sideEffects`;
- una dependencia tiene rangos distintos en dos workspaces, salvo `typescript` en los workspaces con `@astrojs/check`, `react-docgen-typescript` o `dts-bundle-generator`;
- un job del CI instala sin `--frozen-lockfile`.

#### Scenario: Rango distinto
- **WHEN** una PR sube `react` a `^19.4.0` solo en un ejemplo
- **THEN** el paso falla y nombra los dos `package.json` y la norma de la coherencia

#### Scenario: TypeScript 6 en una app de Astro
- **WHEN** la web de Astro usa `typescript` `^6` y la raíz `^7`
- **THEN** el paso pasa, porque `astro check` necesita TypeScript 6

#### Scenario: TypeScript 6 en una app de Next
- **WHEN** un ejemplo de Next usa `typescript` `^6` y la raíz `^7`
- **THEN** el paso falla y nombra los dos `package.json` y la norma de la coherencia

### Requirement: Changesets comprobados en las PR
En cada PR, el paso «Changesets» SHALL fallar si la PR cambia lo que publica un paquete y no trae un changeset que lo nombre ni uno vacío. Cuenta como publicado:
- `src/`;
- lo que lista `files`, salvo la salida del build;
- el `package.json`, salvo `devDependencies` y `scripts`.

Un archivo que sale de un paquete SHALL contar como cambio de ese paquete. El PR de versión de changesets SHALL quedar fuera.

#### Scenario: Componente cambiado sin changeset
- **WHEN** una PR cambia `packages/react/src/components/Button.tsx` y no trae ningún changeset
- **THEN** el paso falla y nombra `@jotis-me/react`

#### Scenario: Archivo movido fuera
- **WHEN** una PR mueve un archivo de `packages/react/src/` a `apps/docs/src/` y no trae ningún changeset
- **THEN** el paso falla y nombra `@jotis-me/react`

#### Scenario: Solo tests
- **WHEN** una PR solo cambia `packages/react/test/`
- **THEN** el paso pasa sin changeset

#### Scenario: Dependabot sube una devDependency
- **WHEN** una PR de Dependabot solo cambia `devDependencies` de `@jotis-me/react` y `bun.lock`
- **THEN** el paso pasa sin changeset

#### Scenario: Dependabot sube una dependencia publicada
- **WHEN** una PR de Dependabot sube `clsx` en las `dependencies` de `@jotis-me/react`
- **THEN** el paso falla hasta que alguien añade un changeset a la PR

### Requirement: Regula cumple el área de código
Todos los workspaces de Regula SHALL tener los flags del área de código, un script `typecheck` y su `typecheck` en verde en el CI: la web, los dos ejemplos, el artefacto y los paquetes. `biome ci --error-on-warnings .` SHALL pasar con el bloque de la guía. Las únicas supresiones de `noNamespaceImport` SHALL ser las del código que recorre todos los exports de un módulo.

#### Scenario: Ejemplos en el typecheck
- **WHEN** corre `turbo run typecheck` en el CI
- **THEN** incluye `me.jotis.regula.example.astro` y `me.jotis.regula.example.next`, y pasa

#### Scenario: Any nuevo
- **WHEN** una PR añade `as any` en un componente
- **THEN** el paso «Biome» falla

### Requirement: Ejemplos como prueba de los frameworks
Los ejemplos de Next y de Astro SHALL pasar Biome, `typecheck` y «Normas de desarrollo» con el mismo bloque de configuración que se publica en la guía, sin supresiones propias. Si una regla nueva choca con una convención de alguno de los dos frameworks, su excepción SHALL añadirse a la norma y al bloque antes de publicarla.

#### Scenario: Layout de Next
- **WHEN** corre Biome sobre `examples/next/src/app/layout.tsx`, con su `export default`
- **THEN** no hay ningún diagnóstico

### Requirement: Exports de Regula documentados
Cada export público y cada prop de `@jotis-me/tokens`, `@jotis-me/assets` y `@jotis-me/react` SHALL llevar JSDoc. Los ficheros generados de `@jotis-me/assets` quedan fuera, porque su generador está documentado.

#### Scenario: Repo actual
- **WHEN** corre el paso «Normas de desarrollo» en la rama principal
- **THEN** no informa de ningún export ni prop sin JSDoc

### Requirement: Dependabot en Regula
Regula SHALL tener `.github/dependabot.yml` según la norma de Dependabot. Sus PR SHALL pasar «Commits» y la puerta «CI» sin cambios manuales, salvo el changeset cuando suben una dependencia publicada.

#### Scenario: Primera PR agrupada
- **WHEN** Dependabot abre la PR semanal de versiones menores de Bun
- **THEN** su commit empieza por `build(deps):` y el job «Commits» pasa

### Requirement: Estructura comprobada
El paso «Normas de desarrollo» SHALL fallar, nombrando el archivo y la norma, si:
- un glob de `workspaces` de la raíz no empieza por `apps/`, `packages/`, `examples/` o `scripts/`;
- hay un `*.test.*` o un `*.spec.*` dentro de un `src/`;
- una app de Next no tiene `src/app/`, o tiene `app/` en su raíz;
- el `src/` de una app tiene una carpeta fuera de las del framework, las compartidas y `features/`.

#### Scenario: Carpeta suelta en src
- **WHEN** una PR añade `apps/docs/src/search/`
- **THEN** el paso falla, nombra la carpeta y la norma, y dice que va en `src/features/search/` o en una carpeta compartida

### Requirement: Cachés fuera de Git comprobadas
El paso «Normas de desarrollo» SHALL fallar, nombrando el archivo y la norma, si Git sigue un archivo de build o de caché (`dist/`, `.astro/`, `.next/`, `.turbo/`, `*.tsbuildinfo`).

#### Scenario: tsbuildinfo en Git
- **WHEN** Git sigue `examples/next/tsconfig.tsbuildinfo`
- **THEN** el paso falla y nombra el archivo y la norma de las cachés

### Requirement: Regula cumple la estructura
Regula SHALL cumplir el área de estructura:
- el ejemplo de Next con `src/app/`;
- las funcionalidades de la web (`mcp`, `playground`, `search`, `visual`) en `src/features/`;
- `*.tsbuildinfo` en el `.gitignore` y fuera de Git.

#### Scenario: Repo actual
- **WHEN** corre el paso «Normas de desarrollo» en la rama principal
- **THEN** no informa de ninguna carpeta ni archivo fuera de su sitio

### Requirement: Auditoría de dependencias en el CI
El job «Comprobaciones» SHALL tener un paso «Auditoría» que audita todas las dependencias del lockfile, las de desarrollo incluidas, y que falla con cada aviso alto o crítico sin excepción vigente, nombrando el paquete y el ID del aviso. En una PR SHALL correr solo si cambian las dependencias o la propia auditoría; en la rama principal, siempre, y además una vez al día. Los avisos de severidad baja o moderada SHALL NOT hacerlo fallar.

#### Scenario: Repo actual
- **WHEN** corre el CI en la rama principal
- **THEN** el paso «Auditoría» pasa

#### Scenario: Aviso nuevo
- **WHEN** se publica un aviso alto de una dependencia del lockfile
- **THEN** «Auditoría» falla ese día en la rama principal y nombra el paquete y el aviso

#### Scenario: Una PR que no toca las dependencias
- **WHEN** se publica un aviso mientras hay abierta una PR que no cambia las dependencias
- **THEN** la PR no falla por ese aviso

### Requirement: Excepciones de la auditoría comprobadas
Las excepciones de la auditoría SHALL vivir en un archivo del repo, revisable en la PR, y no en una opción del workflow. El paso «Auditoría» SHALL fallar si una excepción:
- no lleva el ID del aviso, el motivo o la fecha;
- ha caducado, o su fecha queda a más de tres meses;
- tiene un aviso que ya no sale en la auditoría.

#### Scenario: Excepción caducada
- **WHEN** pasa la fecha de una excepción
- **THEN** «Auditoría» falla y nombra el aviso y la fecha

#### Scenario: Excepción que sobra
- **WHEN** una dependencia se actualiza y su aviso desaparece, pero su excepción sigue en el archivo
- **THEN** «Auditoría» falla y pide quitar la excepción

### Requirement: Normas de tests comprobadas
El CI SHALL fallar, nombrando el archivo y la norma, si:
- un workspace depende de Jest, Mocha o Cypress, o su script `test` no usa Vitest ni `bun test`, o su script `test:e2e` no usa Playwright;
- un e2e usa `waitForTimeout`;
- un `playwright.config` con reintentos en el CI no hace fallar los tests que pasan al reintentarlos;
- un test lleva `.only`, o un `.skip` sin supresión con motivo.

#### Scenario: Espera fija añadida
- **WHEN** una PR añade `page.waitForTimeout(500)` a un e2e
- **THEN** «Normas de desarrollo» falla y nombra el archivo, la línea y la norma de los tests deterministas

#### Scenario: Test enfocado
- **WHEN** una PR deja un `test.only`
- **THEN** el paso «Biome» falla

### Requirement: Workflows seguros comprobados
El paso «Normas de desarrollo» SHALL fallar, nombrando el workflow y la norma, si un workflow:
- no declara `permissions` en su raíz, o la raíz da algún permiso de escritura;
- usa una acción de fuera de `actions/*` y `github/*` sin un SHA de 40 caracteres, o sin la versión en un comentario;
- usa `pull_request_target`, o tiene un `run:` que interpola `${{ github.event.` o `${{ github.head_ref`.

#### Scenario: Acción sin SHA
- **WHEN** una PR añade `uses: some-org/some-action@v3` a `ci.yml`
- **THEN** el paso falla y nombra `ci.yml`, la acción y la norma de los SHA

#### Scenario: Acción oficial por etiqueta
- **WHEN** un workflow usa `actions/checkout@v7`
- **THEN** el paso no se queja

#### Scenario: Rama interpolada
- **WHEN** una PR añade un `run:` con `${{ github.head_ref }}`
- **THEN** el paso falla y nombra el workflow, el paso y la norma de la inyección

### Requirement: Publicación y secretos comprobados
El paso «Normas de desarrollo» SHALL fallar, nombrando el archivo y la norma, si un workflow nombra `NPM_TOKEN` o `NODE_AUTH_TOKEN`, si lo que ejecuta la publicación no usa `--provenance`, si `.gitignore` no ignora `.env` y `.env.*`, o si falta `SECURITY.md` en la raíz. Un texto que solo nombra `--provenance`, como un comentario o un test, no SHALL contar.

#### Scenario: Token de vuelta
- **WHEN** una PR añade a `release.yml` un paso con `NPM_TOKEN`
- **THEN** el paso falla y nombra `release.yml` y la norma de la publicación

#### Scenario: Publicar sin procedencia
- **WHEN** una PR quita `--provenance` de la orden que publica y lo deja en un comentario
- **THEN** el paso falla y nombra la norma

### Requirement: Regula cumple las normas de tests
Regula SHALL cumplir las normas de tests el día que se publican: ningún e2e espera un tiempo fijo, el CI avisa de cada test inestable y los saltos condicionales de tests llevan su motivo.

#### Scenario: Repo actual
- **WHEN** corren el CI y `check:dev` en la rama principal
- **THEN** pasan «Normas de desarrollo», «Biome» y los e2e

### Requirement: Regula cumple las normas de seguridad
Regula SHALL cumplir las normas de seguridad el día que se publican:
- las acciones de terceros de sus workflows van por SHA, y Dependabot las actualiza;
- ningún `run:` interpola el contexto del evento ni el nombre de la rama;
- `release.yml` publica sin ningún camino para `NPM_TOKEN`;
- la raíz tiene `SECURITY.md`, y el repo tiene activados el aviso privado de vulnerabilidades y las actualizaciones de seguridad de Dependabot;
- la auditoría no da avisos altos ni críticos sin excepción vigente.

#### Scenario: Aviso privado
- **WHEN** alguien abre la pestaña de seguridad del repo de Regula en GitHub
- **THEN** puede avisar en privado de una vulnerabilidad, como dice `SECURITY.md`

### Requirement: Cabeceras de seguridad comprobadas
Un test de la web SHALL fallar si la configuración de despliegue no envía en todas las rutas `Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` y una CSP con `frame-ancestors 'none'`, o si la CSP de una página no lleva `object-src 'none'`, `base-uri 'none'` y `form-action 'self'`. El e2e que recorre todas las páginas SHALL fallar si una página no lleva CSP o si el navegador informa de una violación de la CSP, nombrando la página y la directiva.

#### Scenario: Script bloqueado
- **WHEN** una PR añade un script en línea que la CSP no permite
- **THEN** el e2e falla y nombra la página y `script-src`

#### Scenario: Cabecera quitada
- **WHEN** una PR quita `X-Content-Type-Options` de la configuración de despliegue
- **THEN** el test de las cabeceras falla y nombra la cabecera

#### Scenario: Directiva quitada
- **WHEN** una PR quita `base-uri` de la CSP de la web
- **THEN** el test falla y nombra una página y la directiva

### Requirement: Regula cumple el OWASP Top 10
La web de Regula SHALL cumplir `SEC-011` a `SEC-020` en lo que le aplica: es pública, de solo lectura y sin usuarios, así que `SEC-017` no aplica, y de `SEC-011` solo aplican CORS y SSRF. La ruta `/mcp` SHALL responder a un cuerpo mal formado con un error JSON-RPC genérico, sin traza, y un test SHALL comprobarlo.

#### Scenario: Cabeceras en producción
- **WHEN** alguien pide `https://regula.jotis.me/` tras el despliegue
- **THEN** la respuesta trae la CSP y las cabeceras de `SEC-012`

#### Scenario: MCP con un cuerpo roto
- **WHEN** alguien envía a `/mcp` un cuerpo que no es JSON
- **THEN** recibe un error JSON-RPC de parseo, sin traza ni rutas del servidor

### Requirement: Navegación reintentada en los e2e de la web
Los e2e de la web SHALL reintentar una sola vez la navegación a una página cuando falla porque la máquina rechaza la conexión, y SHALL anotar el reintento en el informe del test. SHALL NOT reintentar ningún otro fallo de navegación, y un segundo fallo de conexión SHALL hacer fallar el test. Todos los e2e de la web SHALL usar el mismo punto de entrada, para que el reintento valga para todos.

#### Scenario: Primer intento rechazado
- **WHEN** la primera petición de una página se rechaza y la segunda carga
- **THEN** el test sigue, la página se ha pedido dos veces y el informe lleva una nota del reintento

#### Scenario: Dos intentos rechazados
- **WHEN** las dos peticiones de una página se rechazan
- **THEN** la navegación falla con el error de conexión

#### Scenario: Otro error de red
- **WHEN** la petición de una página falla con un error que no es de conexión rechazada
- **THEN** la navegación falla a la primera, sin reintento ni nota

### Requirement: Excepciones de normas con caducidad
El repo SHALL declarar en un fichero de la raíz cada norma que todavía no cumple, con el ID de la norma, el motivo y una fecha de caducidad. La comprobación de las normas de desarrollo SHALL fallar si una excepción ha caducado, si nombra una norma que no existe o si le falta el motivo o la fecha. Una excepción SHALL NOT apagar una comprobación automática: solo vale para normas que se verifican por revisión.

#### Scenario: Excepción caducada
- **WHEN** corre `check:dev` pasada la fecha de una excepción
- **THEN** falla y nombra la norma y la fecha

#### Scenario: Norma que no existe
- **WHEN** el fichero declara una excepción para `LOC-099`
- **THEN** `check:dev` falla y nombra el ID

### Requirement: Normas de SEO comprobadas
Un test de la web SHALL recorrer las páginas construidas y fallar, nombrando la página, si una página indexable:
- no lleva `<title>` o lo repite con otra;
- no lleva descripción;
- no lleva `canonical`, o no es su URL absoluta;
- no tiene exactamente un `<h1>`;
- no lleva Open Graph con título, descripción, URL e imagen.

El mismo test SHALL fallar si falta `robots.txt`, si no enlaza al sitemap, o si el sitemap no lista exactamente las páginas indexables.

#### Scenario: Página nueva sin descripción
- **WHEN** una PR añade una página indexable sin descripción
- **THEN** el test falla y nombra la página

#### Scenario: Página de prueba en el sitemap
- **WHEN** el sitemap incluye una página de `/visual/`
- **THEN** el test falla y nombra la URL

### Requirement: Idioma y regiones comprobados
El test que recorre las páginas construidas SHALL fallar si una página no lleva `lang` en `<html>`, o si una página indexable no tiene una región `main` y, antes de ella, un enlace de salto al contenido. Los lienzos internos de prueba, que llevan `noindex`, quedan fuera de la segunda comprobación.

#### Scenario: Página sin lang
- **WHEN** una página se construye sin `lang` en `<html>`
- **THEN** el test falla y nombra la página

### Requirement: Peso por página comprobado
El CI SHALL fallar si el HTML, el CSS o el JS de una página de la web, comprimidos, pasan de su presupuesto, y SHALL nombrar la página, el tipo, lo medido y el límite. Los presupuestos SHALL vivir en un fichero del repo, con un límite por defecto y límites por página.

#### Scenario: CSS que engorda
- **WHEN** una PR hace que el CSS de la portada pase de su presupuesto
- **THEN** el paso de peso por página falla y dice cuánto mide y cuál es el límite

### Requirement: Lighthouse sin la puntuación de rendimiento como puerta
El paso de Lighthouse del CI SHALL fallar si el CLS de una página medida pasa de 0,1 o si su puntuación de accesibilidad baja de 90. La puntuación de rendimiento SHALL calcularse y enseñarse en el resumen, y SHALL NOT hacer fallar el CI.

#### Scenario: Puntuación baja con el runner cargado
- **WHEN** la puntuación de rendimiento de la portada sale en 82 y su CLS en 0,02
- **THEN** el paso pasa y el resumen enseña el 82 como aviso

#### Scenario: Salto de diseño
- **WHEN** una PR hace que la portada tenga un CLS de 0,25
- **THEN** el paso de Lighthouse falla y nombra la página y el CLS

### Requirement: Regula cumple las normas de web
Regula SHALL cumplir las normas de accesibilidad, rendimiento y SEO el día que se publican:
- cada página indexable de la web lleva título y descripción propios, `canonical`, Open Graph y un solo `<h1>`;
- la web sirve `robots.txt` y un sitemap con sus páginas indexables;
- cada página está dentro de sus presupuestos de peso y de CLS.

#### Scenario: Repo actual
- **WHEN** corren el CI y los tests de la web en la rama principal
- **THEN** pasan el test de las páginas construidas, el paso de peso por página y el de Lighthouse

### Requirement: Regula declara lo que le falta de internacionalización
Regula SHALL cumplir las normas de `lang` y de formatos con `Intl` el día que se publican, y SHALL declarar como excepciones con caducidad las normas de los catálogos de textos y de las frases sin concatenar, hasta que el cambio que mueve sus textos a catálogos las cierre.

#### Scenario: Excepciones vigentes
- **WHEN** alguien abre el fichero de excepciones el día que se publican las normas
- **THEN** encuentra `LOC-003` y `LOC-004`, cada una con su motivo y su fecha

### Requirement: Instrucciones de agentes comprobadas
La comprobación de las normas de desarrollo SHALL fallar, nombrando el fichero y la norma, si:
- no hay `AGENTS.md` en la raíz, no enlaza a la guía o no enseña los comandos del repo;
- no hay `CLAUDE.md`, o contiene algo más que la importación de `AGENTS.md`.

#### Scenario: CLAUDE.md con instrucciones propias
- **WHEN** `CLAUDE.md` trae un párrafo además de `@AGENTS.md`
- **THEN** `check:dev` falla y nombra `CLAUDE.md` y `AGT-002`

#### Scenario: AGENTS.md sin enlace a la guía
- **WHEN** `AGENTS.md` no enlaza a la guía de Regula
- **THEN** `check:dev` falla y nombra `AGENTS.md` y `AGT-001`

### Requirement: Configuración de agentes comprobada
La comprobación de las normas de desarrollo SHALL fallar, nombrando el fichero y la norma, si:
- `.mcp.json` no existe o no declara el servidor `regula` con la URL del MCP de Regula;
- `.gitignore` no ignora la configuración personal del agente, o Git la sigue;
- la configuración compartida del agente no existe o no deniega leer los ficheros `.env`.

#### Scenario: Sin la regla de los .env
- **WHEN** una PR quita de `.claude/settings.json` la regla que deniega leer los `.env`
- **THEN** `check:dev` falla y nombra el fichero y `AGT-006`

#### Scenario: MCP con otra URL
- **WHEN** `.mcp.json` declara `regula` con una URL que no es la del MCP de Regula
- **THEN** `check:dev` falla y nombra `.mcp.json` y `AGT-003`

### Requirement: Regula cumple las normas de agentes
Regula SHALL cumplir las normas del área de agentes el día que se publican, sin excepciones declaradas: tiene `AGENTS.md`, `CLAUDE.md`, `.mcp.json` y la configuración compartida del agente, e ignora la personal.

#### Scenario: Repo actual
- **WHEN** corre `check:dev` en la rama principal
- **THEN** pasa, y `standards-exceptions.json` no nombra ninguna norma `AGT`

### Requirement: AGENTS.md fuera de la raíz comprobados
`check:dev` SHALL fallar, nombrando el fichero y la norma, cuando un `AGENTS.md` versionado fuera de la raíz trae algo más que bloques de Next entre sus marcadores (`AGT-001`), o cuando no tiene al lado un `CLAUDE.md` con solo `@AGENTS.md` (`AGT-002`). Las carpetas `node_modules` SHALL quedar fuera.

#### Scenario: Bloque de Next sin CLAUDE.md
- **WHEN** `examples/next/AGENTS.md` trae solo el bloque de Next y no hay `examples/next/CLAUDE.md`
- **THEN** `check:dev` falla y nombra `examples/next/CLAUDE.md` y `AGT-002`

#### Scenario: Texto fuera de los marcadores
- **WHEN** `examples/next/AGENTS.md` trae una línea fuera de los marcadores de Next
- **THEN** `check:dev` falla y nombra `examples/next/AGENTS.md` y `AGT-001`

#### Scenario: Nada fuera de la raíz
- **WHEN** el repo solo tiene el `AGENTS.md` de la raíz
- **THEN** esta comprobación no dice nada

### Requirement: Regula cumple las normas de diseño
La web de Regula SHALL cumplir las normas de diseño de la guía. Las que se pueden comprobar con una búsqueda en el código SHALL comprobarse en el repo: ningún tamaño de texto escrito a mano fuera de la escala (`TYP-003`), ningún color escrito a mano fuera de los tokens (`COL-001`) y ningún icono de línea de más de 24 px (`ICN-002`), en la web y en `@jotis-me/react`. Una excepción SHALL llevar su motivo junto al código, y sin motivo SHALL fallar.

#### Scenario: Tamaño de texto a mano
- **WHEN** una PR añade `text-[13px]` a una página de la web
- **THEN** la comprobación de normas del repo falla y nombra el fichero y la norma `TYP-003`

#### Scenario: Repo actual
- **WHEN** corre la comprobación de normas en la rama principal
- **THEN** pasa, y cada tamaño o color escrito a mano lleva su motivo al lado

#### Scenario: Icono grande dentro de un componente
- **WHEN** se busca en `@jotis-me/react` un icono de línea pintado a más de 24 px
- **THEN** no hay ninguno

### Requirement: Más normas comprobadas con una búsqueda
`check:dev` SHALL fallar, nombrando el fichero y la norma, con: una ruta de la web en español (`LNG-004`), una funcionalidad que importa de otra (`STR-005`), un formato sin configuración regional o con la coma puesta a mano (`LOC-002`), `Math.random` en un identificador o una clave (`SEC-014`), otra librería de iconos (`ICN-001`), un emoji en el código (`CNT-007`) o los puntos de un secreto escritos a mano (`CMP-017`). Los tests y los ejemplos de lo que está mal SHALL quedar fuera.

#### Scenario: Página en español
- **WHEN** una PR añade `apps/docs/src/pages/directo.astro`
- **THEN** la comprobación falla y nombra el fichero y `LNG-004`

#### Scenario: Excepción sin motivo
- **WHEN** un fichero lleva `regula-ignore TYP-003` sin decir por qué
- **THEN** la comprobación falla y nombra el fichero

#### Scenario: Las reacciones de un chat
- **WHEN** un ejemplo de `Message` lleva emojis y el motivo junto al código
- **THEN** la comprobación pasa

### Requirement: Procedencia de las dependencias comprobada
El CI SHALL fallar antes de instalar nada, nombrando el archivo, el paquete y `SEC-013`, si una dependencia no sale del registro de npm. SHALL mirar todas las listas de dependencias de cada `package.json`, incluidas las opcionales y `overrides`, y la dirección y el nombre de cada paquete en `bun.lock`. También SHALL fallar si `bun.lock` repite un bloque o una clave, si un paquete sale de un archivo local o si el repo guarda un `.npmrc`, un `bunfig.toml` o un `.env`, digan lo que digan.

#### Scenario: Dirección ajena en el lockfile
- **WHEN** una PR cambia en `bun.lock` la dirección de un paquete por la de otro servidor, sin tocar ningún `package.json`
- **THEN** el paso falla y nombra el paquete y la dirección

#### Scenario: Override a un repositorio
- **WHEN** una PR añade a `overrides` un paquete con `git@github.com:org/lib.git`
- **THEN** el paso falla y nombra el paquete

#### Scenario: Un paquete en el sitio de otro
- **WHEN** una PR cambia en `bun.lock` lo que se instala como `clsx` por otro paquete de npm
- **THEN** el CI falla sin instalar nada y nombra los dos paquetes

#### Scenario: Bloque repetido
- **WHEN** `bun.lock` trae dos bloques `packages`
- **THEN** el CI falla sin instalar nada

#### Scenario: Alias declarado
- **WHEN** un `package.json` declara `"react-18": "npm:react@18.3.1"`
- **THEN** el CI lo acepta

#### Scenario: Registro que se parece al de npm
- **WHEN** una PR añade un `.npmrc` con `registry=https://registry.npmjs.org.evil.example/`
- **THEN** el CI falla sin instalar nada y nombra el `.npmrc`

#### Scenario: Variables de entorno en el repo
- **WHEN** una PR añade un `.env` con `BUN_CONFIG_REGISTRY`
- **THEN** el CI falla sin instalar nada y nombra el `.env`, y un `.env.example` se acepta

### Requirement: Detección de cambios sin huecos
Un archivo movido SHALL contar por su ruta de origen y por la de destino. En un push a `main` SHALL correr todo, cambie lo que cambie.

#### Scenario: Código movido a una ruta que se salta
- **WHEN** una PR mueve un archivo de `packages/react/src/` a `openspec/changes/archive/`
- **THEN** corren todos los jobs

#### Scenario: Push a main que solo archiva
- **WHEN** se fusiona en `main` una PR que solo cambia `openspec/changes/archive/`
- **THEN** corren todos los jobs, y la publicación espera a que pasen

### Requirement: Acciones de terceros comprobadas
El CI SHALL fallar, nombrando el workflow, la acción y `SEC-007`, si el SHA de una acción de terceros no es el de la versión que dice su comentario en el repositorio de esa acción.

#### Scenario: SHA de otro código
- **WHEN** una PR cambia el SHA de `oven-sh/setup-bun` y deja el comentario `# v2.2.0`
- **THEN** el CI falla y nombra la acción

### Requirement: Auditoría antes de instalar
La auditoría de dependencias SHALL correr en un job que no instala ni ejecuta ninguna dependencia.

#### Scenario: Dependencia que altera la auditoría
- **WHEN** una dependencia comprometida se ejecuta en el CI
- **THEN** no puede cambiar el resultado de la auditoría de esa ejecución

### Requirement: Scripts de instalación declarados
El `package.json` de la raíz SHALL declarar `trustedDependencies`, vacío si ningún paquete lo necesita. El paso «Normas de desarrollo» SHALL fallar si falta.

#### Scenario: Paquete de la lista de Bun
- **WHEN** se instala un paquete que Bun trae en su lista de confianza y que el repo no declara
- **THEN** su script de instalación no se ejecuta

### Requirement: La rama principal no repite lo ya probado
En un push a la rama principal, el CI SHALL saltarse los jobs de código si el commit de fusión tiene los mismos archivos que la cabeza de su PR y el check «CI» de esa cabeza está en verde. Si los archivos difieren, si no es una fusión o si no se puede saber, SHALL correr todo. La auditoría SHALL correr siempre.

#### Scenario: PR al día
- **WHEN** se fusiona una PR en verde y la rama principal queda con los mismos archivos que ella
- **THEN** los jobs de código se saltan, «CI» sale en verde y la publicación sigue

#### Scenario: La rama principal había avanzado
- **WHEN** se fusiona una PR y el resultado no es igual que lo que se probó
- **THEN** corren todos los jobs

### Requirement: Las capturas ven un cambio pequeño en un ejemplo grande
La comparación con las capturas aprobadas SHALL fallar si pasa de un número fijo de píxeles distintos, sea cual sea el alto del ejemplo. Cada captura SHALL enseñar el ejemplo entero.

#### Scenario: Cuadrado de más
- **WHEN** en `CalendarView` aparece un cuadrado de 280 píxeles de lado que no estaba
- **THEN** la comparación falla y nombra `CalendarView`

#### Scenario: Ejemplo que crece
- **WHEN** un ejemplo pasa a ser más alto que su captura
- **THEN** la comparación falla
