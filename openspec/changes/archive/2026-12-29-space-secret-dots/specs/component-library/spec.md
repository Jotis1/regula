## ADDED Requirements

### Requirement: Secretos que se leen como un secreto
Un `Input` con `type="password"` y algo escrito SHALL ir en la letra mono, con los puntos separados mientras está tapado. El placeholder SHALL verse como en cualquier otro campo.

#### Scenario: Clave tapada
- **WHEN** se pinta `Input` con `type="password"` y un valor
- **THEN** los puntos van en Geist Mono y separados

#### Scenario: Clave a la vista
- **WHEN** se pulsa el ojo
- **THEN** el valor sigue en Geist Mono, sin la separación

#### Scenario: Copiar sin enseñar
- **WHEN** el campo lleva `readOnly`, `revealable={false}` y un `trailingButton` que copia
- **THEN** la clave se copia y no se puede ver ni cambiar
