## MODIFIED Requirements

### Requirement: Herramientas de fundamentos
El servidor SHALL tener:
- `list_foundations`: los fundamentos de diseño en el orden de la guía, cada uno con su id, título, descripción, URL y los títulos de sus secciones;
- `get_foundation`: un fundamento completo por su id (`color`), sin distinguir mayúsculas, con el texto de cada sección.

Un fundamento completo SHALL traer los mismos campos que su entrada de `/foundations.json`.

#### Scenario: Listar los fundamentos
- **WHEN** se llama a `list_foundations`
- **THEN** devuelve los once fundamentos en el orden de la navegación (principios, contenido, color, tipografía, layout, estados, iconografía, fondos, stream, marca y documentos), cada uno con su URL `https://regula.jotis.me/foundations/<id>/`

#### Scenario: Leer el color
- **WHEN** se llama a `get_foundation` con `Color`
- **THEN** devuelve el fundamento de color con sus secciones, y el texto trae la regla «Un estado siempre lleva palabra o icono además del color.» precedida de «Esto sí»

#### Scenario: Fundamento que no existe
- **WHEN** se llama a `get_foundation` con `colour`
- **THEN** devuelve un error de herramienta que dice que no existe, propone `color` y sugiere `list_foundations`
