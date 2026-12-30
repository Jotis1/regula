## MODIFIED Requirements

### Requirement: Excepciones de la tipografía
`LNG-005` SHALL permitir citar el carácter suelto entre comillas latinas o en código (`«·»`), para poder nombrarlo. Quedan fuera los commits de los bots, el historial (`CHANGELOG.md`, los cambios archivados de OpenSpec) y lo que genera una herramienta de fuera (`.claude/`).

#### Scenario: Nombrar el carácter
- **WHEN** el enunciado de la norma escribe «·» para decir qué carácter no se usa
- **THEN** la norma se cumple
