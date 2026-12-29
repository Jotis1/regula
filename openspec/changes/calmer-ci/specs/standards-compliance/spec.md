## ADDED Requirements

### Requirement: La rama principal no repite lo ya probado
En un push a la rama principal, el CI SHALL saltarse los jobs de código si el commit de fusión tiene los mismos archivos que la cabeza de su PR y el check «CI» de esa cabeza está en verde. Si los archivos difieren, si no es una fusión o si no se puede saber, SHALL correr todo. La auditoría SHALL correr siempre.

#### Scenario: PR al día
- **WHEN** se fusiona una PR en verde y la rama principal queda con los mismos archivos que ella
- **THEN** los jobs de código se saltan, «CI» sale en verde y la publicación sigue

#### Scenario: La rama principal había avanzado
- **WHEN** se fusiona una PR y el resultado no es igual que lo que se probó
- **THEN** corren todos los jobs

## MODIFIED Requirements

### Requirement: Navegador repartido
Los e2e de la web SHALL correr en paralelo en varios jobs de Windows, repartidos por navegador: Firefox, WebKit y Chromium en partes. Cada uno que falle SHALL subir sus resultados. Lighthouse, los e2e de tokens y assets, los ejemplos y el artefacto SHALL ir en un job aparte, también en Windows. Ninguno de esos jobs SHALL pasar de 15 minutos en una PR con código.

#### Scenario: PR con código
- **WHEN** una PR cambia un componente
- **THEN** todos los e2e corren repartidos en los jobs, y desde el primero hasta «CI» pasan menos de 15 minutos

### Requirement: Regula cumple las normas de tests
Regula SHALL cumplir las normas de tests el día que se publican: ningún e2e espera un tiempo fijo, el CI avisa de cada test inestable y los saltos condicionales de tests llevan su motivo.

#### Scenario: Repo actual
- **WHEN** corren el CI y `check:dev` en la rama principal
- **THEN** pasan «Normas de desarrollo», «Biome» y los e2e
