## ADDED Requirements

### Requirement: Versiones con nombre
Una versión importante SHALL poder tener un nombre, y el historial SHALL enseñarlo encima de ella en una franja a todo el ancho, con una frase y un dibujo. El nombre SHALL ser el mismo en los dos idiomas, y la frase SHALL ir en el de la página. Una versión sin nombre SHALL verse como hasta ahora.

#### Scenario: La beta
- **WHEN** se abre `/changelog/`
- **THEN** encima de la 1.0.0-beta.0 está la franja de «The Beta Update», también con esa versión plegada

#### Scenario: En inglés
- **WHEN** se abre `/en/changelog/`
- **THEN** el nombre es el mismo y la frase está en inglés

#### Scenario: Versión sin nombre
- **WHEN** se mira la 0.31.0 en su página
- **THEN** no tiene franja

#### Scenario: Enlace a una versión con nombre
- **WHEN** se abre `/changelog/#v1.0.0-beta.0`
- **THEN** se ven la franja y el número de la versión, sin que la cabecera los tape

### Requirement: La franja se lee en cualquier sitio
El nombre y la frase de la franja SHALL ser texto, no parte de una imagen. El dibujo SHALL quedar fuera del lector de pantalla y del teclado. La franja SHALL verse entera en el móvil y en los dos temas, sin desbordar la página.

#### Scenario: Lector de pantalla
- **WHEN** alguien recorre el historial con un lector de pantalla
- **THEN** oye el nombre, pronunciado en inglés, y la frase, y nada del dibujo

#### Scenario: Teclado
- **WHEN** alguien recorre la página con el tabulador
- **THEN** el foco no entra en los componentes del dibujo

#### Scenario: Móvil
- **WHEN** se abre a 390 px de ancho
- **THEN** el nombre va encima del dibujo, no se corta nada y la página no se desplaza de lado

### Requirement: La portada nombra la versión
Si la última versión con novedades tiene nombre, el aviso de la portada SHALL decirlo junto a su número. Si no, SHALL decir lo de siempre.

#### Scenario: Con nombre
- **WHEN** la última versión con novedades es la 1.0.0-beta.0
- **THEN** el aviso dice «1.0.0-beta.0» y «The Beta Update»

#### Scenario: Sin nombre
- **WHEN** después sale una versión con novedades y sin nombre
- **THEN** el aviso dice su número y «Qué trae esta versión»

### Requirement: Imagen al compartir el historial
Una página del historial con alguna versión con nombre SHALL compartirse con la imagen de la más reciente de ellas, a 1200 por 630 y con su texto alternativo. Sin ninguna, SHALL llevar la de la web.

#### Scenario: Historial de la 1.x
- **WHEN** alguien pega el enlace de `/changelog/` en un chat
- **THEN** la tarjeta enseña «The Beta Update»

#### Scenario: Historial de la 0.x
- **WHEN** alguien pega el enlace de `/changelog/0.x/`
- **THEN** la tarjeta lleva la imagen de la web
