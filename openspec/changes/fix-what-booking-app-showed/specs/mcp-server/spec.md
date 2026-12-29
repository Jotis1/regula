## ADDED Requirements

### Requirement: Herramienta de guías
El servidor SHALL tener `get_guide`. Sin nombre SHALL devolver las guías de la web con su título, su descripción y su enlace. Con nombre, SHALL devolver la guía entera en Markdown, con su código. El texto SHALL salir del mismo archivo que pinta la web.

#### Scenario: Cómo se instala
- **WHEN** se llama a `get_guide` con `install`
- **THEN** devuelve los pasos de Next.js y de Astro, con el código del layout y de la hoja de estilos

#### Scenario: Una guía que no existe
- **WHEN** se llama a `get_guide` con un nombre desconocido
- **THEN** devuelve un error de herramienta con los nombres que hay

### Requirement: Las guías se encuentran
`search` SHALL buscar también en las guías y decir que su detalle sale de `get_guide`. Las instrucciones del servidor SHALL decir que una app nueva empieza por `get_guide` con `install`.

#### Scenario: Buscar cómo instalar
- **WHEN** se llama a `search` con `instalar Next.js`
- **THEN** el grupo de guías trae la de instalación
