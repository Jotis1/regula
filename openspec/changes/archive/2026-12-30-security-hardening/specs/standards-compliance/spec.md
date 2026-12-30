## MODIFIED Requirements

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
