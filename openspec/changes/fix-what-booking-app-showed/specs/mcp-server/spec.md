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

### Requirement: Las guías en un JSON público
La web SHALL publicar `/guides.json`, con el nombre, el título, la descripción, el enlace y el Markdown de cada guía. SHALL llevar la versión del contrato, como los demás JSON.

#### Scenario: Una guía nueva
- **WHEN** se añade una página a las guías
- **THEN** sale en `/guides.json` y en `get_guide` sin tocar el servidor

### Requirement: Las excepciones se leen con su área
`list_standards` con `detail` SHALL traer las excepciones de cada norma que las tenga.

#### Scenario: El área de marca
- **WHEN** se llama a `list_standards` con `area: "brand"` y `detail: true`
- **THEN** `BRA-001` trae la excepción de la web de un cliente
