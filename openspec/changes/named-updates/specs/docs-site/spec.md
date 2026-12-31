## ADDED Requirements

### Requirement: Versiones con nombre
Una versión importante SHALL poder tener un nombre. Abierta, el historial SHALL enseñarlo debajo de su número, en una franja a todo el ancho con una frase y un dibujo. Plegada, SHALL enseñar el nombre junto al número, sin la franja. El nombre SHALL ser el mismo en los dos idiomas, y la frase SHALL ir en el de la página. Una versión sin nombre SHALL verse como hasta ahora.

#### Scenario: La beta, abierta
- **WHEN** se abre `/changelog/`
- **THEN** debajo del número 1.0.0-beta.0 está la franja de «The Beta Update», y después sus cambios

#### Scenario: La beta, plegada
- **WHEN** se pliega esa versión
- **THEN** la franja se pliega con ella y el nombre se lee junto al número

#### Scenario: En inglés
- **WHEN** se abre `/en/changelog/`
- **THEN** el nombre es el mismo y la frase está en inglés

#### Scenario: Versión sin nombre
- **WHEN** se mira la 0.31.0 en su página
- **THEN** no tiene franja

#### Scenario: Enlace a una versión con nombre
- **WHEN** se abre `/changelog/#v1.0.0-beta.0`
- **THEN** se ven el número de la versión y su franja, sin que la cabecera los tape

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

### Requirement: El índice de la página no enseña su barra
Si «En esta página» no cabe en la ventana, SHALL poder desplazarse y SHALL seguir la lectura, sin enseñar una barra de desplazamiento propia. Sus enlaces SHALL medir lo mismo quepa o no.

#### Scenario: Cambiar de versión mayor
- **WHEN** en un ordenador se pasa de la 1.x a la 0.x con el desplegable
- **THEN** no aparece una barra junto al índice

#### Scenario: Índice largo
- **WHEN** se baja hasta la última versión de `/changelog/0.x/`, o se recorre el índice con el tabulador
- **THEN** el índice se desplaza y se ve el enlace que toca

### Requirement: La marca de lo que rompe no se repite
En el apartado «Cambios que rompen», una entrada SHALL NOT empezar por la marca «Cambio que rompe:», y su texto SHALL empezar en mayúscula. En los demás apartados la marca SHALL seguir, y `/changes.json` y `list_changes` SHALL conservar el texto entero.

#### Scenario: La beta
- **WHEN** se mira la 1.0.0-beta.0 en `/changelog/` y en `/en/changelog/`
- **THEN** bajo «Cambios que rompen» pone «Ninguno respecto a la 0.31.0.», y bajo «Breaking changes», «None compared with 0.31.0.»

#### Scenario: Una menor de la 0.x
- **WHEN** una entrada de «Novedades» lleva la marca
- **THEN** la marca se sigue leyendo, porque el apartado no lo dice
