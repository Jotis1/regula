# Spec Delta

## MODIFIED Requirements

### Requirement: Publicación automatizada y verificable
La publicación SHALL hacerse desde CI al integrar en la rama principal, solo si pasan tipos, tests, auditoría de accesibilidad y la construcción de los proyectos de ejemplo Next.js y Astro, y SHALL incluir procedencia (provenance) de npm. El job que puede publicar no SHALL instalar dependencias ni construir: SHALL recibir los paquetes ya hechos de otro job sin permisos de escritura.

#### Scenario: Tests en rojo
- **WHEN** falla cualquier test en la rama principal
- **THEN** no se publica ninguna versión

#### Scenario: Procedencia
- **WHEN** se consulta una versión publicada en npmjs.com
- **THEN** muestra la procedencia enlazada al commit y al flujo de CI que la construyó

#### Scenario: Instalación en el job que publica
- **WHEN** una PR añade una instalación de dependencias al job con permiso para publicar en npm
- **THEN** falla un test que nombra el job

#### Scenario: Publicación repetida
- **WHEN** se relanza la publicación de una versión que ya está en npm
- **THEN** no se publica nada otra vez y el job termina bien
