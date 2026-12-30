## MODIFIED Requirements

### Requirement: Idioma del código y de los textos
El área de idioma SHALL fijar, con nivel DEBE:
- que el código, los identificadores, los nombres de fichero y los comentarios van en inglés;
- que la guía, los mensajes de commit, los títulos de PR y los changesets van en español. Es el original: lo que se publica (la guía y el historial) puede ir además en inglés.

Los commits, títulos y ramas que genera un bot (Dependabot) SHALL quedar fuera de la parte de idioma, porque el bot no deja elegirlo. Sí SHALL cumplir Conventional Commits.

#### Scenario: Identificador en español
- **WHEN** se mira el ejemplo que no cumple la norma del código en inglés
- **THEN** enseña una función con nombre en español, y el que la cumple, la misma función con nombre en inglés

#### Scenario: Commit de Dependabot
- **WHEN** Dependabot abre una PR con el commit `build(deps): bump astro from 7.0.1 to 7.1.0`
- **THEN** la PR cumple las normas aunque el commit esté en inglés

#### Scenario: Changeset en los dos idiomas
- **WHEN** un changeset de Regula trae su texto en español y, debajo, el mismo en inglés
- **THEN** cumple la norma
