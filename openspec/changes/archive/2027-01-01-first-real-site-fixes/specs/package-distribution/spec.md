## ADDED Requirements

### Requirement: El README instala lo que describe
El README de cada paquete SHALL instalar la versión a la que acompaña. El de una versión previa SHALL usar la etiqueta de su sufijo y avisar de que, sin la etiqueta, `bun add` instala la última estable. Los comandos de la web SHALL instalar la última estable, y la guía de instalación SHALL decir aparte cómo pedir la beta.

#### Scenario: Portada de la web durante una beta
- **WHEN** alguien copia el comando de la portada con una beta abierta
- **THEN** instala la última estable

#### Scenario: README de una beta
- **WHEN** alguien copia en un proyecto nuevo la orden de instalar del README de la 1.0.0-beta.1
- **THEN** instala esa beta o una posterior, no la 0.31.0

#### Scenario: README de una versión final
- **WHEN** se prepara la 1.0.0 y el README todavía pide la beta
- **THEN** un test falla
