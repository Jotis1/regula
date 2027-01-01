## MODIFIED Requirements

### Requirement: Tarjeta genérica
El paquete SHALL tener `Card`: una caja con fondo, borde, radio y relleno, sin comportamiento. SHALL admitir como hijos `CardImage`, `CardHeader`, `CardBody` y `CardFooter`, dos tamaños, el elemento raíz y los atributos nativos de este. Sin esas partes, su contenido SHALL llevar el relleno de la tarjeta. La prop `header` SHALL seguir funcionando, marcada como obsoleta, hasta la 2.0.

#### Scenario: Con cabecera
- **WHEN** se pone un `CardHeader` dentro, como hijo o en `header`
- **THEN** su línea llega de lado a lado de la tarjeta y el contenido conserva su relleno

#### Scenario: Tarjeta de un tablero
- **WHEN** se usa con `as="li"`, `size="sm"`, `draggable` y `tabIndex`
- **THEN** la raíz es un `<li>` con esos atributos y el radio de las piezas en fila

#### Scenario: Contenido largo
- **WHEN** el contenido lleva una palabra más ancha que la tarjeta
- **THEN** la palabra se parte y no se sale

## ADDED Requirements

### Requirement: Partes de una tarjeta
Cada parte de `Card` SHALL tomar su relleno lateral de la tarjeta, también sin JavaScript y en una página de Astro. `CardImage` SHALL ir de borde a borde y seguir las esquinas de la tarjeta. `CardFooter` SHALL quedar abajo. Las líneas de `CardHeader` y de `CardFooter` SHALL poder quitarse.

#### Scenario: Tarjeta pequeña
- **WHEN** una `Card` con `size="sm"` lleva cabecera, contenido y pie
- **THEN** los tres empiezan a la misma distancia del borde

#### Scenario: Tarjetas en fila
- **WHEN** dos tarjetas de una fila tienen textos de distinto largo
- **THEN** sus pies quedan a la misma altura

#### Scenario: Imagen arriba
- **WHEN** `CardImage` es la primera parte
- **THEN** la imagen llega a los bordes, con las esquinas de arriba de la tarjeta

#### Scenario: Menú de la tarjeta
- **WHEN** `CardHeader` lleva un `Dropdown` en `menu`
- **THEN** sale arriba a la derecha, y su panel no queda cortado por la tarjeta

### Requirement: Pie de sección y pie de tarjeta
El pie de una tarjeta SHALL ser `CardFooter`. La prop `card` de `SectionFooter` SHALL seguir funcionando, marcada como obsoleta, hasta la 2.0.

#### Scenario: App que ya la usa
- **WHEN** una app tiene `<SectionFooter card />`
- **THEN** se ve igual que antes, y el editor dice que use `CardFooter`
