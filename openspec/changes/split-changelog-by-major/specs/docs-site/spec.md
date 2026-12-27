## ADDED Requirements

### Requirement: Historial por versión mayor
`/changelog/` SHALL enseñar solo las versiones de la mayor más reciente, y cada mayor anterior SHALL tener su página en `/changelog/<mayor>.x/`. Con más de una, la página SHALL llevar un desplegable con un enlace a cada una. Cada página SHALL llevar un índice de sus versiones. Una versión previa SHALL ir con su mayor.

#### Scenario: Dos versiones mayores
- **WHEN** se han publicado la 0.30.0 y la 1.0.0-beta.1
- **THEN** `/changelog/` enseña la 1.0.0-beta.1, y `/changelog/0.x/`, la 0.30.0 y las anteriores

#### Scenario: Una sola
- **WHEN** todas las versiones son 0.x
- **THEN** `/changelog/` las enseña todas y no hay desplegable

#### Scenario: Enlace antiguo
- **WHEN** alguien abre `/changelog/#v0.21.0` y la mayor actual es la 1.x
- **THEN** llega a esa versión en `/changelog/0.x/`
