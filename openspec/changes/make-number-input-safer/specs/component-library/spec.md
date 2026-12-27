## ADDED Requirements

### Requirement: NumberInput guarda lo que se escribe
En `NumberInput`, un punto que no puede ser de miles SHALL contar como decimal. Con un formato que lleva decimales y sin `step`, el valor SHALL conservarlos. La rueda del ratón no SHALL cambiar el valor.

#### Scenario: Punto decimal
- **WHEN** se escribe `12.50` en un `NumberInput` en euros y se sale del campo
- **THEN** el valor es 12,5 y el campo enseña `12,50 €`

#### Scenario: Punto de miles
- **WHEN** se escribe `1.500` y se sale del campo
- **THEN** el valor es 1500

#### Scenario: Céntimos sin step
- **WHEN** un `NumberInput` en euros sin `step` parte de 1234,5
- **THEN** enseña `1234,50 €` y ese es el valor que se envía

#### Scenario: Bajar por la página
- **WHEN** el campo tiene el foco y se gira la rueda encima
- **THEN** el valor no cambia
