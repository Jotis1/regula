# Spec Delta

## ADDED Requirements

### Requirement: Listas de los filtros y de las celdas
`FilterMenu`, `FilterPanel`, `FilterBar` y las celdas con desplegable de `Table` SHALL usar la lista de `Select`, no la del navegador.

#### Scenario: Elegir el campo de un filtro
- **WHEN** el usuario abre «Campo» en un `FilterPanel`
- **THEN** sale la lista de Regula, y Escape cierra solo la lista

#### Scenario: Celda de una tabla
- **WHEN** el usuario cambia el valor de una celda con desplegable
- **THEN** la lista se ve entera, aunque la tabla recorte su contenido

### Requirement: Bordes a la vista
Un fondo interior MUST NOT tapar el borde de `Table` ni de `MessageInput`.

#### Scenario: Cabecera de la tabla
- **WHEN** se pinta un `Table`
- **THEN** su borde se ve sin cortes a los lados de la cabecera

#### Scenario: Mensaje avanzado en foco
- **WHEN** el campo de un `MessageInput` con `variant="advanced"` recibe el foco
- **THEN** un único borde de marca rodea la caja entera, también la barra de abajo

### Requirement: Banner y Pagination en poco espacio
`Banner` y `Pagination` SHALL adaptarse al ancho de su contenedor, no al de la ventana, sin montar ni cortar su contenido.

#### Scenario: Banner estrecho
- **WHEN** un `Banner` con dos botones está en un contenedor de 340 px
- **THEN** los botones van debajo del texto

#### Scenario: Pagination estrecha
- **WHEN** una `Pagination` de doce páginas está en un contenedor de 340 px
- **THEN** «Anterior» y «Siguiente» se ven y nada se sale

### Requirement: Marco del portátil
`LaptopMockup` SHALL dejar el mismo marco a la izquierda y a la derecha de la pantalla, y la pantalla SHALL tener las esquinas redondas.

#### Scenario: Marco igual a los lados
- **WHEN** se pinta un `LaptopMockup` a cualquier ancho
- **THEN** los dos lados del marco miden lo mismo
