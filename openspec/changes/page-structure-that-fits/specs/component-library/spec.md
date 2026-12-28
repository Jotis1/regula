## ADDED Requirements

### Requirement: Cabeceras con botones en poco ancho
En `SectionHeader` y `CardHeader`, si el título y los botones no caben en una fila, los botones SHALL pasar a una fila propia, sin taparse ni salirse. El menú de `CardHeader` SHALL quedarse junto al título. Donde caben, SHALL seguir en una fila.

#### Scenario: Tarjeta con botones y menú en un móvil
- **WHEN** un `CardHeader` con insignia, dos botones y menú se pinta a 320 px
- **THEN** los botones están debajo del título, el menú a su lado, y nada se pisa

#### Scenario: Sección con sitio
- **WHEN** un `SectionHeader` con dos botones se pinta a 1024 px
- **THEN** el título y los botones están en la misma fila

### Requirement: Imagen de InlineCTA en poco ancho
`InlineCTA` con `image` y sin `type` SHALL poner la imagen encima del texto cuando la tarjeta es estrecha, y a la izquierda cuando no lo es.

#### Scenario: En un móvil
- **WHEN** se pinta a 320 px con imagen y dos botones
- **THEN** la imagen ocupa todo el ancho, arriba, y los botones se ven enteros

### Requirement: Separador con un texto largo
El texto de `ContentDivider` SHALL pasar de línea si no cabe, sin salirse, y SHALL verse la raya o la banda a los dos lados.

#### Scenario: Fecha larga
- **WHEN** un `ContentDivider` con un texto de 60 letras se pinta a 320 px, en cualquiera de sus tres variantes
- **THEN** se lee entero dentro de su caja

### Requirement: Título con una palabra más larga que la caja
En `PageHeader`, `SectionHeader` y `CardHeader`, una palabra del título más larga que la caja SHALL partirse. Una palabra que cabe entera en una línea no SHALL partirse.

#### Scenario: Palabra larga
- **WHEN** el título de un `PageHeader` es una sola palabra de 45 letras a 320 px
- **THEN** ocupa varias líneas y no se sale

### Requirement: Nivel de encabezado de las cabeceras
`SectionHeader`, `CardHeader` e `InlineCTA` SHALL admitir `headingLevel`, de 1 a 6, que cambia la etiqueta del título y no su aspecto. Sin ella SHALL ser `h2` en `SectionHeader`, y `h3` en `CardHeader` e `InlineCTA`.

#### Scenario: Tarjeta dentro de una sección de nivel 3
- **WHEN** se pinta un `CardHeader` con `headingLevel={4}`
- **THEN** su título es un `h4` y se ve igual que sin la prop

## MODIFIED Requirements

### Requirement: Etiqueta de sección
`SectionLabel` SHALL pintar el título de una sección con texto de apoyo opcional, en `sm` y `md`. Con `required` SHALL añadir una marca de obligatorio que los lectores de pantalla anuncien como texto; con `help` SHALL añadir un `HelpIcon` con ese texto; y con `actions` SHALL pintar debajo sus acciones. Con `headingLevel`, de 1 a 6, SHALL cambiar el nivel del título.

#### Scenario: Obligatorio con ayuda
- **WHEN** se pinta `SectionLabel` con `title="Equipo"`, `required` y `help="Quién puede ver el proyecto"`
- **THEN** el título lleva un asterisco de color de marca con un texto para lectores que dice que es obligatorio, y un botón de ayuda que abre ese texto en un tooltip

#### Scenario: Nivel de encabezado
- **WHEN** se pinta `SectionLabel` con `headingLevel={2}`
- **THEN** el título es un `h2`; sin `headingLevel`, es un `h3`
