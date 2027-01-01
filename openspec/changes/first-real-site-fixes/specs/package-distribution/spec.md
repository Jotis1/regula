## ADDED Requirements

### Requirement: El README instala lo que describe
El README de cada paquete SHALL instalar la versión a la que acompaña. El de una versión previa SHALL usar la etiqueta de su sufijo y avisar de que `bun update --latest` vuelve a la última estable.

#### Scenario: README de una beta
- **WHEN** alguien copia en un proyecto nuevo la orden de instalar del README de la 1.0.0-beta.1
- **THEN** instala esa beta o una posterior, no la 0.31.0

#### Scenario: README de una versión final
- **WHEN** se prepara la 1.0.0 y el README todavía pide la beta
- **THEN** un test falla
