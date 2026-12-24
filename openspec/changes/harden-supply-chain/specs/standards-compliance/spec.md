## ADDED Requirements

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

## MODIFIED Requirements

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

### Requirement: Procedencia de las dependencias comprobada
El CI SHALL fallar antes de instalar nada, nombrando el archivo, el paquete y `SEC-013`, si una dependencia no sale del registro de npm. SHALL mirar todas las listas de dependencias de cada `package.json`, incluidas las opcionales y `overrides`, y la dirección y el nombre de cada paquete en `bun.lock`. También SHALL fallar si `bun.lock` repite un bloque o una clave, si un paquete sale de un archivo local o si el repo configura otro registro.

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
