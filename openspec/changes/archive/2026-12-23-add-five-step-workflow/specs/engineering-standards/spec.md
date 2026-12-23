# Spec Delta

## MODIFIED Requirements

### Requirement: Área de proceso
El área de proceso SHALL fijar, con nivel DEBE:
- que todo cambio de código no trivial sigue cinco pasos: explorar y discutir la idea, proponerla con OpenSpec, revisar y corregir el plan hasta que una persona lo aprueba, aplicarlo y archivarlo;
- que la PR que lo implementa deja la spec sincronizada con el código.

SHALL decir qué cuenta como trivial: erratas, cambios de formato, subidas de dependencias sin cambios de API y arreglos de una línea sin cambio de comportamiento.

#### Scenario: Componente nuevo sin propuesta
- **WHEN** se mira el ejemplo que no cumple la norma de OpenSpec
- **THEN** enseña una PR que añade una prop a un componente sin un cambio de OpenSpec que la describa

#### Scenario: Los cinco pasos en el ejemplo
- **WHEN** se mira el ejemplo que cumple la norma de OpenSpec
- **THEN** enseña los cinco pasos en orden, con la skill de OpenSpec de explorar, proponer, aplicar y archivar, y la revisión de una persona entre proponer y aplicar

#### Scenario: Errata
- **WHEN** una PR corrige una palabra mal escrita sin un cambio de OpenSpec
- **THEN** cumple la norma

## ADDED Requirements

### Requirement: Área de proceso: un fallo no es trivial
La norma de los cinco pasos (`PRO-001`) SHALL decir que arreglar un fallo nunca es trivial, aunque se arregle en una línea: que el código deje de hacer algo mal es un cambio de comportamiento.

#### Scenario: Fallo que se arregla en una línea
- **WHEN** una PR arregla con una sola línea una casilla que se mueve al marcarla y no trae un cambio de OpenSpec
- **THEN** incumple la norma

### Requirement: Área de agentes: aprobación antes del código
El área de agentes SHALL fijar, con nivel DEBE, una norma `AGT-014`: en un cambio que sigue los pasos de `PRO-001`, el agente no escribe código en el repo hasta que una persona aprueba la propuesta ya revisada. Una issue, un fallo o una idea abren la exploración y no dan permiso para programar. La aprobación SHALL valer solo para ese cambio. La PR dice qué cambio de OpenSpec aplica y quién lo aprobó. Se verifica en la revisión.

#### Scenario: La persona pasa una issue
- **WHEN** la persona dice «tienes la issue 115» y el agente la lee, mide el fallo, cuenta lo que ha visto y pregunta
- **THEN** cumple la norma

#### Scenario: Script para medir
- **WHEN** el agente escribe un script para reproducir el fallo mientras explora y no deja nada en el repo
- **THEN** cumple la norma

#### Scenario: Código sin propuesta aprobada
- **WHEN** la persona pasa una issue y el agente escribe el arreglo en el repo antes de tener una propuesta aprobada
- **THEN** incumple la norma

#### Scenario: Permiso para proponer
- **WHEN** la persona dice «crea la propuesta»
- **THEN** el agente escribe los artefactos del cambio y se para: ese permiso no cubre aplicarla

#### Scenario: Cambio trivial
- **WHEN** la persona pide corregir una errata
- **THEN** el agente puede hacerlo sin propuesta
