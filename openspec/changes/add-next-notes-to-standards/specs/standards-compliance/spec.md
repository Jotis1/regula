## ADDED Requirements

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
