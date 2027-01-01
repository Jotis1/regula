# package-distribution Specification

## Purpose
Define cómo las apps de la suite obtienen el sistema de diseño: qué paquetes npm públicos existen, qué requieren del proyecto, cómo se versionan y qué garantiza cada versión.

## Requirements

### Requirement: Paquetes públicos bajo el scope @jotis-me
El sistema SHALL publicarse en el registro público de npm como `@jotis-me/tokens`, `@jotis-me/assets` y `@jotis-me/react`, instalables sin token ni `.npmrc`. `@jotis-me/react` SHALL traer `@untitledui/icons` como dependencia y no SHALL depender de `@jotis-me/assets`. `@jotis-me/icons` SHALL dejar de publicarse y quedar marcado como obsoleto en npm, con un mensaje que diga con qué sustituirlo.

#### Scenario: Instalación anónima
- **WHEN** se ejecuta `npm install @jotis-me/react` en un proyecto nuevo sin credenciales
- **THEN** la instalación termina sin error y trae `@jotis-me/tokens` y `@untitledui/icons` como dependencias, y no trae `@jotis-me/icons` ni `@jotis-me/assets`

#### Scenario: Paquete obsoleto
- **WHEN** alguien instala `@jotis-me/icons` después de publicarse la 0.8.0
- **THEN** npm avisa de que está obsoleto y de que se sustituye por `@untitledui/icons`, `@untitledui/file-icons`, `@untitledui/country-flags` y `@jotis-me/assets`

#### Scenario: Guía de migración
- **WHEN** se abre la entrada de la 0.8.0 en el historial de cambios
- **THEN** explica cómo cambiar los nombres de icono en cadena por componentes y cada importación de `@jotis-me/icons` por su paquete nuevo

### Requirement: Dependencias declaradas como peer
`@jotis-me/react` SHALL declarar React y React DOM (18 o 19) y Tailwind CSS v4 como `peerDependencies` y no incluirlos en su bundle.

#### Scenario: Una sola copia de React
- **WHEN** una app con React 19 instala `@jotis-me/react`
- **THEN** `npm ls react` muestra una sola copia de React

### Requirement: Formato de módulo y tipos
Cada paquete SHALL publicarse como ES modules con `exports` explícitos, tipos TypeScript incluidos y `sideEffects` declarado para que los bundlers eliminen lo no usado.

#### Scenario: Eliminación de código no usado
- **WHEN** una app importa solo `Button` y construye para producción
- **THEN** el bundle de cliente no contiene el código de `DatePicker` ni de las gráficas

#### Scenario: Tipos
- **WHEN** un proyecto TypeScript en modo estricto importa cualquier componente
- **THEN** obtiene autocompletado de props sin instalar paquetes `@types` adicionales

### Requirement: Versionado semántico
Los paquetes SHALL seguir semver: un cambio de API pública, de nombre de token o de utilidad, o un cambio visual intencionado que rompa layouts SHALL publicarse como versión mayor, y cada versión SHALL tener su entrada en el changelog.

#### Scenario: Renombrar un token
- **WHEN** se renombra un token
- **THEN** la versión publicada es mayor y el changelog describe el renombrado y cómo migrar

### Requirement: Publicación automatizada y verificable
La publicación SHALL hacerse desde CI al integrar en la rama principal, solo si pasan tipos, tests, auditoría de accesibilidad y la construcción de los proyectos de ejemplo Next.js y Astro, y SHALL incluir procedencia (provenance) de npm. El job que puede publicar no SHALL instalar dependencias ni construir: SHALL recibir los paquetes ya hechos de otro job sin permisos de escritura.

#### Scenario: Tests en rojo
- **WHEN** falla cualquier test en la rama principal
- **THEN** no se publica ninguna versión

#### Scenario: Procedencia
- **WHEN** se consulta una versión publicada en npmjs.com
- **THEN** muestra la procedencia enlazada al commit y al flujo de CI que la construyó

#### Scenario: Instalación en el job que publica
- **WHEN** una PR añade una instalación de dependencias al job con permiso para publicar en npm
- **THEN** falla un test que nombra el job

#### Scenario: Publicación repetida
- **WHEN** se relanza la publicación de una versión que ya está en npm
- **THEN** no se publica nada otra vez y el job termina bien

### Requirement: Guía de instalación
Cada paquete SHALL incluir un README con la instalación y la configuración mínima para Next.js y para Astro con Tailwind v4, y esos pasos SHALL coincidir con los proyectos de ejemplo.

#### Scenario: Seguir el README
- **WHEN** alguien crea un proyecto Next.js o Astro nuevo y sigue solo el README de `@jotis-me/react`
- **THEN** puede pintar un `Button` con su aspecto final en claro y en oscuro

### Requirement: Publicar solo lo del commit
El job que publica no SHALL usar programas restaurados de una caché que escriben otros jobs. Antes de publicar SHALL comprobar que los paquetes y sus versiones son los del commit.

#### Scenario: Versión que no es la del commit
- **WHEN** un paquete llega con una versión distinta de la de su `package.json` en el commit
- **THEN** no se publica ninguno y el error nombra el paquete

### Requirement: PR de versión sin credenciales a mano
El job que calcula las versiones ejecuta dependencias, y no SHALL tener permiso de escritura. El que abre o actualiza la PR de versión no SHALL instalar ni ejecutar dependencias, y SHALL rechazar cambios que no sean de versiones, changelogs, changesets o el lockfile.

#### Scenario: Cambio que no toca
- **WHEN** el cálculo de versiones devuelve también un cambio en `.github/workflows/release.yml`
- **THEN** no se abre ni se actualiza la PR, y el error nombra el archivo

#### Scenario: Changesets pendientes
- **WHEN** `main` pasa el CI con changesets pendientes
- **THEN** se abre o se actualiza la PR de versión, como hasta ahora

### Requirement: Entrada para Next.js
`@jotis-me/react/next` SHALL exportar `RegulaNext`, que pone `next/link` en los enlaces de Regula con una sola línea en el layout. La entrada principal MUST NOT importar nada de Next.js, y `next` SHALL ser una dependencia opcional.

#### Scenario: Una app de Astro
- **WHEN** se instala `@jotis-me/react` en una app de Astro
- **THEN** no se instala `next` ni falta nada al construirla

#### Scenario: Una app de Next.js
- **WHEN** el layout, que es un componente de servidor, envuelve la app en `RegulaNext`
- **THEN** la app se construye sin crear ningún archivo más

### Requirement: Publicar solo desde main y con aprobación
Publicar en npm SHALL exigir la rama principal y la aprobación de quien mantiene Regula. npm SHALL rechazar una publicación que llegue de otra rama, aunque esa rama cambie el flujo de publicación.

#### Scenario: Versión nueva
- **WHEN** se fusiona la PR de versión y el CI termina en verde
- **THEN** la publicación espera la aprobación, y al darla se publican los tres paquetes

#### Scenario: Otra rama
- **WHEN** alguien sube una rama con un flujo que intenta publicar
- **THEN** no se publica nada

#### Scenario: Flujo sin entorno
- **WHEN** una PR quita el entorno `npm` del job que publica
- **THEN** falla un test que nombra el job

### Requirement: Sin aprobaciones de más
El flujo de publicación SHALL pedir aprobación solo si la versión del commit aún no está publicada y etiquetada.

#### Scenario: PR sin versión nueva
- **WHEN** se fusiona una PR que no cambia la versión de los paquetes
- **THEN** el flujo termina bien sin empaquetar ni pedir aprobación

#### Scenario: Publicación a medias
- **WHEN** una publicación falla antes de crear las etiquetas y se relanza
- **THEN** vuelve a pedir aprobación y publica solo lo que falta

### Requirement: Publicar una versión previa
El flujo de publicación SHALL poder sacar una versión previa con el modo pre de changesets. SHALL publicarla con la etiqueta de npm de su sufijo, y `latest` no SHALL cambiar.

#### Scenario: PR de versión de una beta
- **WHEN** `main` está en modo pre y hay un changeset
- **THEN** se abre la PR de versión con `1.0.0-beta.0`

#### Scenario: Publicar la beta
- **WHEN** se fusiona esa PR y se aprueba la publicación
- **THEN** los paquetes salen con la etiqueta `beta`, y `bun add @jotis-me/react` sigue dando la última estable

### Requirement: El README instala lo que describe
El README de cada paquete SHALL instalar la versión a la que acompaña. El de una versión previa SHALL usar la etiqueta de su sufijo y avisar de que, sin la etiqueta, `bun add` instala la última estable. Los comandos de la web SHALL instalar la última estable, y la guía de instalación SHALL decir aparte cómo pedir la beta.

#### Scenario: Portada de la web durante una beta
- **WHEN** alguien copia el comando de la portada con una beta abierta
- **THEN** instala la última estable

#### Scenario: README de una beta
- **WHEN** alguien copia en un proyecto nuevo la orden de instalar del README de la 1.0.0-beta.1
- **THEN** instala esa beta o una posterior, no la 0.31.0

#### Scenario: README de una versión final
- **WHEN** se prepara la 1.0.0 y el README todavía pide la beta
- **THEN** un test falla
