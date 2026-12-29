## ADDED Requirements

### Requirement: Orden de los componentes en cada grupo
Dentro de cada grupo, el catálogo SHALL poner primero los componentes más usados, cada variante detrás de su componente principal y al final los de casos raros. El menú lateral, el índice de componentes y los enlaces a la anterior y la siguiente SHALL seguir ese orden.

#### Scenario: Formularios
- **WHEN** se abre el grupo Formularios en el menú lateral
- **THEN** empieza por `Input`, `Textarea` y `Select`, con `MultiSelect` justo detrás de `Select`

#### Scenario: Anterior y siguiente
- **WHEN** se abre la ficha de `Tooltip`
- **THEN** la anterior es `HoverCard` y la siguiente, `HelpIcon`

### Requirement: Componentes en el grupo donde se buscan
`FilterBar` SHALL estar en Datos, con los demás filtros; `Accordion`, en Estructura de página, con `Disclosure`; `AppIcon`, en Etiquetas e identidad; y `ProgressSteps`, en Navegación.

#### Scenario: Filtros juntos
- **WHEN** se abre el grupo Datos en el menú lateral
- **THEN** `FilterBar`, `FilterMenu` y `FilterPanel` salen seguidos

#### Scenario: Dirección de siempre
- **WHEN** se abre `/components/accordion/`
- **THEN** la ficha carga y el menú lateral tiene abierto el grupo Estructura de página
