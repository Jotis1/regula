## MODIFIED Requirements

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
