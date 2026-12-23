# Spec Delta

## ADDED Requirements

### Requirement: Borde del grupo de botones
`ButtonGroup` SHALL enseñar entero su borde exterior, también en las esquinas y junto al botón elegido. El anillo de foco de cada botón SHALL verse entero.

#### Scenario: Borde a la vista
- **WHEN** se pinta un `ButtonGroup` con el primer botón elegido
- **THEN** el borde `border-primary` rodea el grupo sin cortes

### Requirement: Modal sin botones
Sin `actions`, `Modal` SHALL dejar bajo su contenido el mismo margen que a los lados.

#### Scenario: Solo título y descripción
- **WHEN** se pinta un `Modal` con título y descripción y sin `actions`
- **THEN** quedan 24 px entre la descripción y el borde de abajo

## MODIFIED Requirements

### Requirement: Anterior y siguiente
`Pager` SHALL pintar al final de una página una navegación «Anterior y siguiente» con hasta dos enlaces, cada uno con su dirección y el nombre de la página a la que lleva. Sin ninguno de los dos, no SHALL pintar nada. El alto de cada enlace SHALL ser el de su contenido, en cualquier ancho.

#### Scenario: Solo siguiente
- **WHEN** se pinta un `Pager` con `next={{ href: "/b/", label: "Button group" }}` y sin `prev`
- **THEN** hay una navegación llamada «Anterior y siguiente» con un solo enlace, que lleva a `/b/` y dice «Siguiente» y «Button group»

#### Scenario: En un móvil
- **WHEN** se pinta un `Pager` con los dos enlaces en una pantalla de 390 px
- **THEN** van uno encima del otro y miden de alto lo mismo que en escritorio

### Requirement: Foco sobre una zona
`Spotlight` SHALL envolver un contenido y, con `active`, rodearlo de un marco de selección y mostrar su nota, que SHALL enlazarse al contenido como descripción y anunciarse al activarse. El marco SHALL ser recto, de color de marca y con un cuadradito blanco de borde de marca en cada esquina, en claro y en oscuro. Sin `active`, SHALL pintar solo el contenido.

#### Scenario: Señalar un cambio
- **WHEN** un `Spotlight` con `note="Ahora en gris"` pasa a `active`
- **THEN** el contenido lleva el marco con sus cuatro cuadraditos, la nota aparece junto a él y un lector oye «Ahora en gris»

#### Scenario: Movimiento reducido
- **WHEN** el sistema pide movimiento reducido
- **THEN** el marco y la nota aparecen sin transición
