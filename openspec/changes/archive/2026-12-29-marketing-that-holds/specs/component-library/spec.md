## ADDED Requirements

### Requirement: Pie que cabe
`Footer` SHALL enseñar sus columnas, su marca y su bloque lateral sin que se pisen ni se salgan, desde 320 px y en todos sus tipos. Los enlaces legales SHALL saltar de línea si no caben. Un enlace con `onClick` en lugar de `href` SHALL ser un botón con el mismo aspecto.

#### Scenario: En una tableta
- **WHEN** se pinta `Footer` `large-04` con cinco columnas a 768 px
- **THEN** ningún texto se pisa y la página no se desplaza de lado

#### Scenario: Enlaces legales largos
- **WHEN** los tres enlaces legales no caben en una línea a 320 px
- **THEN** saltan de línea dentro del pie

#### Scenario: Configurar cookies
- **WHEN** un enlace legal lleva `onClick`
- **THEN** es un botón y al pulsarlo se llama a la función

### Requirement: Suscripción que responde
Mientras la promesa de `onSubscribe` no termina, `SubscribeCard` SHALL enseñar el botón cargando y MUST NOT volver a enviar. Al terminar SHALL decir si ha ido bien o mal, a la vista y a un lector de pantalla. Si falla, SHALL conservar el correo. SHALL admitir campos propios antes del botón, y el nombre de su campo no SHALL depender del ejemplo de dentro.

#### Scenario: Dos pulsaciones
- **WHEN** se pulsa «Suscribirme» dos veces seguidas
- **THEN** `onSubscribe` se llama una vez

#### Scenario: Falla el envío
- **WHEN** la promesa falla
- **THEN** sale el mensaje de error y el correo sigue escrito

#### Scenario: Sin promesa
- **WHEN** `onSubscribe` no devuelve nada
- **THEN** no sale ningún mensaje

### Requirement: Tarjetas de marketing con contenido real
En las tarjetas de marketing, una palabra larga SHALL partirse dentro de la tarjeta, el foco SHALL verse entero, una imagen dentro de `<picture>` SHALL llenar su marco y el nombre de la persona, del plan o del puesto SHALL leerse completo. El autor y la categoría de `BlogPostCard` SHALL verse aunque no haya imagen.

#### Scenario: Foco en una entrada
- **WHEN** se llega con Tab a un `BlogPostCard` de tipo `card-01`
- **THEN** se ve el anillo de foco

#### Scenario: Biografía larga
- **WHEN** un `TeamMemberCard` `image-glass-floating` de 280 px lleva cinco líneas de texto
- **THEN** la tarjeta crece y el nombre se ve entero

#### Scenario: Foto al lado
- **WHEN** se pinta `TeamMemberCard` `image-left` a 1200 px
- **THEN** la foto va al lado del texto

### Requirement: Planes alineados
En una fila de `PricingCard` del mismo tipo, los botones SHALL quedar a la misma altura aunque cambie el número de ventajas. La nota de `call-out` no SHALL pisar lo que hay encima de la tarjeta.

#### Scenario: Una, cinco y tres ventajas
- **WHEN** se pintan en una rejilla tres planes con una, cinco y tres ventajas
- **THEN** sus botones están a la misma altura

### Requirement: Nivel del título en las tarjetas
`BlogPostCard`, `JobPostCard`, `PricingCard`, `SubscribeCard` y `TeamMemberCard` SHALL pintar su título o su nombre como `<h3>` por defecto y SHALL admitir `headingLevel` para elegir otro nivel, sin cambiar su aspecto.

#### Scenario: Página de precios
- **WHEN** se pinta `PricingCard` con `headingLevel={2}`
- **THEN** el nombre del plan es un `<h2>`

### Requirement: Testimonio que se entiende
En `Testimonial`, las estrellas vacías SHALL distinguirse de las llenas en claro y en oscuro. Cada flecha SHALL pintarse solo si tiene una función.

#### Scenario: Dos estrellas en claro
- **WHEN** se pinta un `Testimonial` con `rating={2}` en tema claro
- **THEN** se distinguen dos estrellas llenas y tres vacías

#### Scenario: Solo siguiente
- **WHEN** solo se pasa `onNext`
- **THEN** no sale la flecha de anterior
