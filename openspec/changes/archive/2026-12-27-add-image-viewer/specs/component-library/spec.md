## ADDED Requirements

### Requirement: Visor de imágenes
La librería SHALL exportar `ImageViewer`, que enseña una o varias imágenes a pantalla completa. SHALL manejarse con teclado, ratón y dedo, y SHALL devolver el foco al cerrarse.

#### Scenario: Pasar con el teclado
- **WHEN** se abre en la primera de tres imágenes y se pulsa la flecha derecha
- **THEN** se ve la segunda y se anuncia «2 de 3»

#### Scenario: Ampliar
- **WHEN** se pulsa sobre una imagen más grande que la ventana
- **THEN** se ve a su tamaño real y se puede arrastrar hasta cada borde

#### Scenario: Una sola imagen
- **WHEN** `images` trae una sola
- **THEN** no hay flechas ni contador

#### Scenario: Imagen que no carga
- **WHEN** la dirección de una imagen no responde
- **THEN** se lee su `alt` con un aviso, y se puede pasar a las demás y cerrar
