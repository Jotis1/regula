## ADDED Requirements

### Requirement: Comprobaciones en cualquier repo de la suite
Las comprobaciones de desarrollo SHALL dar el mismo resultado con finales de línea de Windows y de Unix, y SHALL funcionar en un repo sin workspaces.

#### Scenario: Finales de línea de Windows
- **WHEN** `AGENTS.md` tiene sus comandos y está guardado con CRLF
- **THEN** la comprobación de `AGT-001` pasa

#### Scenario: Repo de una sola app
- **WHEN** el `package.json` de la raíz no tiene `workspaces` y `test` no llama a Turbo
- **THEN** ninguna comprobación falla por eso
