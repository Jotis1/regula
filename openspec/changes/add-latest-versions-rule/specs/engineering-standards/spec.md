# Spec Delta

## ADDED Requirements

### Requirement: Área de versiones: última versión
El área de versiones SHALL fijar, con nivel DEBE y para todos los proyectos, una norma `VER-014`: cada dependencia va a la última versión estable con la que el proyecto funciona, versiones mayores incluidas. Quedarse en una anterior SHALL ser una excepción que lleva escritos el motivo y lo que tiene que pasar para retirarla. Si una actualización de una PR agrupada rompe algo, SHALL quedar fuera solo esa y entrar el resto.

#### Scenario: Una de la PR semanal rompe una prueba
- **WHEN** la PR semanal trae catorce actualizaciones y una rompe una prueba por un fallo de otra herramienta
- **THEN** cumple la norma dejar esa en su versión, con el motivo y cuándo retirarlo en `dependabot.yml`, y fusionar las demás

#### Scenario: Versión retenida sin motivo
- **WHEN** un proyecto fija una dependencia en una versión antigua y nada dice por qué
- **THEN** incumple la norma

#### Scenario: PR semanal parada
- **WHEN** la PR semanal falla y se deja abierta o se cierra sin mirar qué la rompe
- **THEN** incumple la norma

#### Scenario: Una herramienta no admite la última versión
- **WHEN** `astro check` no admite TypeScript 7 y la web sigue en TypeScript 6 con esa razón escrita
- **THEN** cumple la norma

### Requirement: Área de seguridad: avisos graves
El área de seguridad SHALL fijar, con nivel DEBE y para todos los proyectos, una norma `SEC-021`: un aviso alto o crítico con versión corregida se actualiza en cuanto se conoce, y llega a producción, antes que el trabajo en curso y sin esperar a la PR semanal. Que rompa algo SHALL NOT ser motivo para esperar. La excepción con caducidad (`SEC-002`) SHALL valer solo para los avisos sin versión corregida.

#### Scenario: React2Shell
- **WHEN** se publica un aviso crítico de React Server Components (`CVE-2025-55182`) y una app usa una versión afectada
- **THEN** la app pasa a la versión corregida y se despliega sin esperar a la PR semanal

#### Scenario: La versión corregida rompe algo
- **WHEN** la versión corregida cambia una API que la app usa y se añade el aviso a las excepciones para seguir con la antigua
- **THEN** incumple la norma: hay versión corregida, y lo que toca es adaptar el código

#### Scenario: Aviso sin arreglo
- **WHEN** un aviso alto no tiene todavía una versión corregida
- **THEN** vale una excepción con su motivo y su caducidad, como dice `SEC-002`

## MODIFIED Requirements

### Requirement: Excepción de TypeScript en la coherencia de rangos
La norma de la coherencia de rangos SHALL listar como excepción `typescript` en los workspaces con `@astrojs/check`, `react-docgen-typescript` o `dts-bundle-generator`, porque estas herramientas leen la API de JavaScript de TypeScript 6. Un workspace de Next SHALL NOT estar en la excepción.

#### Scenario: TypeScript en una app de Astro
- **WHEN** se abre la norma de la coherencia
- **THEN** lista como excepción `typescript` en los workspaces con `@astrojs/check`, `react-docgen-typescript` o `dts-bundle-generator`, y dice que esas herramientas usan TypeScript 6
