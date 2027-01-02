## MODIFIED Requirements

### Requirement: Herramienta de iconos
El servidor SHALL tener `search_icons`, que busca en las galerías de la web (iconos de línea, logos, banderas, tipos de archivo, pagos y cursores) por nombre, en PascalCase o con guiones, y por título, sin tildes ni mayúsculas. Cada resultado SHALL traer su galería, su nombre, sus variantes y cómo se importa.

#### Scenario: Icono de buscar
- **WHEN** se llama a `search_icons` con `search-lg`
- **THEN** aparece `SearchLg` de la galería de línea con su import `import { SearchLg } from "@untitledui/icons"`

#### Scenario: Bandera por país
- **WHEN** se llama a `search_icons` con `españa` y la galería `flags`
- **THEN** aparece la bandera `es`

#### Scenario: Logo de una red
- **WHEN** se llama a `search_icons` con `github` o con `linkedin`
- **THEN** aparece su logo con su import de `@jotis-me/assets/logos`
