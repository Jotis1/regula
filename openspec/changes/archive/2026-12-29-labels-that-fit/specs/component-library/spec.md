## ADDED Requirements

### Requirement: Foto de una persona que no carga
Si la foto de `Avatar` o `AvatarProfilePhoto` no carga, SHALL verse lo mismo que sin foto: las iniciales o, sin ellas, el icono de persona. El nombre accesible no SHALL cambiar.

#### Scenario: Con iniciales
- **WHEN** un `Avatar` con `src` roto, `alt="Arthur Dent"` e `initials="AD"` termina de cargar
- **THEN** se ve «AD» y se llama «Arthur Dent»

#### Scenario: Otra foto
- **WHEN** después de fallar recibe otro `src` que sí carga
- **THEN** se ve la foto

### Requirement: Quitar una etiqueta
La X de `Badge` y `Tag` SHALL poder pulsarse en un área de al menos 24 por 24 px. Si al quitar una etiqueta con el teclado el foco se pierde, SHALL pasar a la X de la etiqueta siguiente o, si era la última, de la anterior.

#### Scenario: Tres etiquetas
- **WHEN** se quita con Enter la segunda de tres
- **THEN** el foco está en la X de la tercera

#### Scenario: La app ya mueve el foco
- **WHEN** la app lleva el foco a otro sitio al quitar la etiqueta
- **THEN** el foco se queda donde lo puso la app

### Requirement: Etiquetas y personas con textos largos
En `Badge`, `Tag` y `BadgeGroup`, un texto que no cabe SHALL cortarse con puntos suspensivos, con la X a la vista. En `AvatarLabel`, `CheckItem`, `Highlight` y `RatingBadge` SHALL pasar de línea, partiendo las palabras más largas que la caja.

#### Scenario: Etiqueta larga
- **WHEN** un `Tag` de 80 letras con X se pinta a 320 px
- **THEN** no se sale de su contenedor y su X se ve entera

#### Scenario: Correo largo
- **WHEN** un `AvatarLabel` lleva un correo de 70 letras a 320 px
- **THEN** se lee entero en varias líneas

### Requirement: Un grupo de avatares con límite
`AvatarGroup` con `max` SHALL enseñar esas personas y, si hay más, un «+N» con las que faltan, que los lectores de pantalla SHALL anunciar como «N más». Sin `max` SHALL enseñarlas todas.

#### Scenario: Catorce personas
- **WHEN** recibe 14 personas y `max={5}`
- **THEN** salen cinco avatares y «+9»

#### Scenario: Caben todas
- **WHEN** recibe 4 personas y `max={5}`
- **THEN** salen cuatro avatares, sin «+N»

### Requirement: Iniciales y contador de un avatar
`Avatar` SHALL enseñar como mucho dos letras de `initials`, salvo un «+N», que se escribe entero. Con `badge="count"`, «99+» SHALL verse entero, y con 0 no SHALL haber insignia ni anunciarse.

#### Scenario: Cuatro letras
- **WHEN** `initials` es «ABCD»
- **THEN** se ve «AB»

#### Scenario: Sin notificaciones
- **WHEN** `badge="count"` lleva `count={0}`
- **THEN** no se pinta la insignia

### Requirement: Entradas sin destello
Lo que entra cambiando de tamaño o de sitio en `Spotlight`, `ToastProvider` y `ChatBox` no SHALL verse terminado antes de empezar a moverse, en Chromium, Firefox y WebKit.

#### Scenario: Spotlight en Firefox
- **WHEN** `Spotlight` pasa a `active` en Firefox
- **THEN** el marco crece desde su esquina desde el primer fotograma

### Requirement: Valoración sin número
`Rating` SHALL tratar como 0 un `value` que no es un número.

#### Scenario: Todavía sin reseñas
- **WHEN** `value` es `NaN`
- **THEN** se ven cinco estrellas vacías y se anuncia «0 de 5»
