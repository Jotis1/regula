## ADDED Requirements

### Requirement: Enlace para saltar al contenido
La librería SHALL ofrecer `SkipLink`: un enlace que solo se ve al recibir el foco, lleva al contenido principal y funciona sin JavaScript.

#### Scenario: Primer tabulador
- **WHEN** alguien pulsa el tabulador al abrir una página que lo lleva
- **THEN** el enlace aparece, y al activarlo la página va al contenido

### Requirement: Migas sin desplegable incluido
`Breadcrumbs` SHALL aceptar en un paso `menu`, un desplegable ya montado para cambiar de cuenta, y SHALL NOT cargar `Dropdown` por su cuenta. `PageHeader` SHALL NOT cargarlo tampoco.

#### Scenario: Migas normales
- **WHEN** una app importa solo `Breadcrumbs`
- **THEN** su JavaScript no incluye `Dropdown`

#### Scenario: Cambio de cuenta
- **WHEN** un paso lleva en `menu` un `Dropdown` de cuentas
- **THEN** se ve y se usa como antes
