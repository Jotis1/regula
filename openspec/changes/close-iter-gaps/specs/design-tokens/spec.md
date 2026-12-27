## ADDED Requirements

### Requirement: Contraste del texto de un campo vacío
`text-placeholder` SHALL tener al menos 4,5:1 sobre `bg-primary` en los dos temas.

#### Scenario: Campo vacío en oscuro
- **WHEN** se mide `text-placeholder` sobre `bg-primary` en el tema oscuro
- **THEN** el contraste es de 4,5:1 o más
