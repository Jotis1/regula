# Spec Delta

## ADDED Requirements

### Requirement: Procedencia de las dependencias comprobada
El paso «Normas de desarrollo» SHALL fallar, nombrando el archivo, el paquete y `SEC-013`, si una dependencia no sale del registro de npm. SHALL mirar todas las listas de dependencias de cada `package.json`, incluidas las opcionales y `overrides`, y la dirección de cada paquete en `bun.lock`.

#### Scenario: Dirección ajena en el lockfile
- **WHEN** una PR cambia en `bun.lock` la dirección de un paquete por la de otro servidor, sin tocar ningún `package.json`
- **THEN** el paso falla y nombra el paquete y la dirección

#### Scenario: Override a un repositorio
- **WHEN** una PR añade a `overrides` un paquete con `git@github.com:org/lib.git`
- **THEN** el paso falla y nombra el paquete

### Requirement: Detección de cambios sin huecos
Un archivo movido SHALL contar por su ruta de origen y por la de destino. En un push a `main` SHALL correr todo, cambie lo que cambie.

#### Scenario: Código movido a una ruta que se salta
- **WHEN** una PR mueve un archivo de `packages/react/src/` a `openspec/changes/archive/`
- **THEN** corren todos los jobs

#### Scenario: Push a main que solo archiva
- **WHEN** se fusiona en `main` una PR que solo cambia `openspec/changes/archive/`
- **THEN** corren todos los jobs, y la publicación espera a que pasen

## MODIFIED Requirements

### Requirement: Normas de CI comprobadas
El paso «Normas de CI» SHALL fallar, nombrando archivo y norma, si:
- el workflow del CI filtra `pull_request` por rutas o ramas;
- falta el job «CI» con `if: always()` y todos los demás jobs en sus `needs`;
- falta `concurrency` con `cancel-in-progress`;
- un `vercel.json` no tiene `ignoreCommand` con `turbo query affected`;
- un job que ejecuta Turbo no recibe `TURBO_TOKEN` ni `TURBO_TEAM`, o recibe el token fuera de la rama principal;
- la detección de cambios compara un push con el anterior.

#### Scenario: Job nuevo fuera de la puerta
- **WHEN** una PR añade un job al CI y no lo añade a los `needs` de «CI»
- **THEN** el paso «Normas de CI» falla y nombra el job

#### Scenario: Repo actual
- **WHEN** corre el CI en la rama principal
- **THEN** el paso «Normas de CI» pasa

#### Scenario: Token en todas las ejecuciones
- **WHEN** una PR pone `TURBO_TOKEN` en un job sin la condición de la rama principal
- **THEN** el paso «Normas de CI» falla y nombra el job

### Requirement: Caché remota de Turbo en el CI
En `main`, los jobs del CI que ejecutan Turbo SHALL usar la caché remota del equipo de Vercel con `TURBO_TOKEN` y `TURBO_TEAM`. En una PR no SHALL recibir el token: SHALL construir sin caché remota y no fallar por eso.

#### Scenario: Segundo job de la misma ejecución
- **WHEN** en un push a `main` el job de comprobaciones ya construyó los paquetes y un shard de navegador ejecuta `turbo run build`
- **THEN** el shard restaura el build de la caché remota en lugar de construirlo

#### Scenario: PR de una rama del repo
- **WHEN** corre el CI de una PR
- **THEN** ningún job tiene el token de la caché, y todos pasan construyendo en local
