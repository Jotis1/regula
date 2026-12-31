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

### Requirement: Área de internacionalización: varios idiomas
El área de internacionalización SHALL fijar:
- con nivel DEBE, que una app con más de un idioma da a cada uno su ruta y enlaza las versiones de cada página con `hreflang`;
- con nivel DEBERÍA, que la interfaz aguanta textos un 40 % más largos sin cortarse ni romper el diseño.

#### Scenario: App en un solo idioma
- **WHEN** una app solo tiene español
- **THEN** cumple la norma de las rutas por idioma sin hacer nada

## ADDED Requirements

### Requirement: Área de internacionalización: idioma del navegador
El área de internacionalización SHALL fijar, con nivel DEBE, que el idioma no se elige por el navegador ni por una cookie, salvo al entrar por la portada. Ahí una app puede llevar a la de otro idioma con una redirección temporal, si respeta el que la persona haya elegido y no redirige a quien no dice su idioma.

#### Scenario: Página interior que cambia de idioma
- **WHEN** una app redirige `/pricing/` a `/en/pricing/` por el idioma del navegador
- **THEN** incumple la norma
