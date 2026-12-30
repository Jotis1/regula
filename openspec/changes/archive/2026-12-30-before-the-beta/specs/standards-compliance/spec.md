## ADDED Requirements

### Requirement: Las capturas ven un cambio pequeño en un ejemplo grande
La comparación con las capturas aprobadas SHALL fallar si pasa de un número fijo de píxeles distintos, sea cual sea el alto del ejemplo. Cada captura SHALL enseñar el ejemplo entero.

#### Scenario: Cuadrado de más
- **WHEN** en `CalendarView` aparece un cuadrado de 280 píxeles de lado que no estaba
- **THEN** la comparación falla y nombra `CalendarView`

#### Scenario: Ejemplo que crece
- **WHEN** un ejemplo pasa a ser más alto que su captura
- **THEN** la comparación falla

## MODIFIED Requirements

### Requirement: Publicación y secretos comprobados
El paso «Normas de desarrollo» SHALL fallar, nombrando el archivo y la norma, si un workflow nombra `NPM_TOKEN` o `NODE_AUTH_TOKEN`, si lo que ejecuta la publicación no usa `--provenance`, si `.gitignore` no ignora `.env` y `.env.*`, o si falta `SECURITY.md` en la raíz. Un texto que solo nombra `--provenance`, como un comentario o un test, no SHALL contar.

#### Scenario: Token de vuelta
- **WHEN** una PR añade a `release.yml` un paso con `NPM_TOKEN`
- **THEN** el paso falla y nombra `release.yml` y la norma de la publicación

#### Scenario: Publicar sin procedencia
- **WHEN** una PR quita `--provenance` de la orden que publica y lo deja en un comentario
- **THEN** el paso falla y nombra la norma

### Requirement: Changesets comprobados en las PR
En cada PR, el paso «Changesets» SHALL fallar si la PR cambia lo que publica un paquete y no trae un changeset que lo nombre ni uno vacío. Cuenta como publicado:
- `src/`;
- lo que lista `files`, salvo la salida del build;
- el `package.json`, salvo `devDependencies` y `scripts`.

Un archivo que sale de un paquete SHALL contar como cambio de ese paquete. El PR de versión de changesets SHALL quedar fuera.

#### Scenario: Componente cambiado sin changeset
- **WHEN** una PR cambia `packages/react/src/components/Button.tsx` y no trae ningún changeset
- **THEN** el paso falla y nombra `@jotis-me/react`

#### Scenario: Archivo movido fuera
- **WHEN** una PR mueve un archivo de `packages/react/src/` a `apps/docs/src/` y no trae ningún changeset
- **THEN** el paso falla y nombra `@jotis-me/react`

#### Scenario: Solo tests
- **WHEN** una PR solo cambia `packages/react/test/`
- **THEN** el paso pasa sin changeset

#### Scenario: Dependabot sube una devDependency
- **WHEN** una PR de Dependabot solo cambia `devDependencies` de `@jotis-me/react` y `bun.lock`
- **THEN** el paso pasa sin changeset

#### Scenario: Dependabot sube una dependencia publicada
- **WHEN** una PR de Dependabot sube `clsx` en las `dependencies` de `@jotis-me/react`
- **THEN** el paso falla hasta que alguien añade un changeset a la PR
