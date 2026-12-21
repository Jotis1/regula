## MODIFIED Requirements

### Requirement: Área de agentes: comprobaciones y responsabilidad
El área de agentes SHALL fijar con nivel DEBE:
- que el agente no se salta las comprobaciones (`--no-verify`, force push a la rama principal) y solo fusiona una PR como dice el requisito «Área de agentes: fusionar con permiso»;
- que quien abre la PR responde del código: lo ha leído y lo ha probado;
- que nada se da por hecho sin haber corrido su comprobación, y que lo que no se ha comprobado se dice.

#### Scenario: Hook que falla
- **WHEN** un hook de commit falla y el agente repite el commit con `--no-verify`
- **THEN** incumple la norma

#### Scenario: Tarea sin comprobar
- **WHEN** el agente marca una tarea como hecha sin haber corrido los tests que la tarea nombra
- **THEN** incumple la norma

## ADDED Requirements

### Requirement: Área de agentes: fusionar con permiso
La norma de comprobaciones del área de agentes (`AGT-007`) SHALL fijar con nivel DEBE que el agente no fusiona una PR salvo que una persona se lo pida expresamente para esa PR. El permiso SHALL valer solo para esa PR. Con permiso, el agente SHALL fusionar solo con todas las comprobaciones obligatorias en verde, con el método de fusión del repo y sin saltarse la protección de la rama, y SHALL comentar antes en la PR quién le dio el permiso y cuándo.

#### Scenario: Permiso para una PR
- **WHEN** la persona dice «fusiona la #82 cuando pase el CI», el CI pasa entero y el agente comenta el permiso en la #82 y la fusiona con el método del repo
- **THEN** cumple la norma

#### Scenario: El permiso no se arrastra
- **WHEN** después, con el mismo permiso, el agente fusiona la #83
- **THEN** incumple la norma: la #83 necesita su propio permiso

#### Scenario: Fusión con una comprobación en rojo
- **WHEN** el agente tiene permiso para una PR y la fusiona con `--admin` porque una comprobación falla
- **THEN** incumple la norma

#### Scenario: Fusión sin rastro
- **WHEN** el agente fusiona con permiso sin comentar en la PR quién se lo dio
- **THEN** incumple la norma
