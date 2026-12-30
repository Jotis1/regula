## REMOVED Requirements

### Requirement: Aviso de versión en la portada
**Reason**: El aviso ya no caduca a los 10 días, así que el escenario del plazo deja de tener sentido.
**Migration**: Lo recoge «La portada anuncia siempre la última versión con novedades».

## ADDED Requirements

### Requirement: La portada anuncia siempre la última versión con novedades
Encima del titular, la portada SHALL enseñar siempre un aviso con enlace a la última versión que trae novedades. El aviso SHALL decir el número de la versión y SHALL NOT llamarla nueva. Una versión solo con arreglos SHALL NOT tener aviso ni quitar el de la anterior. El aviso SHALL ir en el HTML, sin depender de JavaScript, y SHALL NOT mover lo que ya se ha pintado.

#### Scenario: Versión reciente
- **WHEN** alguien abre la portada 3 días después de la 0.22.0, que trae novedades
- **THEN** ve el aviso de la 0.22.0 encima del titular, y al pulsarlo llega a esa versión en el historial

#### Scenario: Seis meses después
- **WHEN** alguien vuelve seis meses después y no ha salido otra versión con novedades
- **THEN** el aviso sigue ahí, con el número de esa versión

#### Scenario: Un arreglo después
- **WHEN** dos días después de la 0.22.0 se publica la 0.22.1, solo con arreglos
- **THEN** el aviso sigue siendo el de la 0.22.0

#### Scenario: Versión sin fecha
- **WHEN** la última versión con novedades no tiene fecha en el historial
- **THEN** no hay aviso
