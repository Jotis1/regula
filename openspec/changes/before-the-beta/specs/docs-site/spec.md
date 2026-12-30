## ADDED Requirements

### Requirement: El código que se copia funciona
El código que la web da para copiar, en la ficha, en el ejemplo interactivo y en las composiciones, SHALL compilar tal cual en Next.js y en Astro, sin nombres que no existan y con sus iconos.

#### Scenario: Icono en Astro
- **WHEN** se copia de la pestaña Astro el código de un ejemplo interactivo con un icono
- **THEN** el icono se ve

#### Scenario: Composición con tipos
- **WHEN** una composición usa un tipo de React
- **THEN** el código copiado lo importa

#### Scenario: Ejemplo roto
- **WHEN** una PR añade un ejemplo que usa una función sin declarar
- **THEN** falla un test que nombra el componente
