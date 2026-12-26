## ADDED Requirements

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
