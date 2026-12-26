## ADDED Requirements

### Requirement: El puntero de la portada pulsa lo que cambia
El puntero de muestra SHALL visitar solo componentes que se pueden usar, y su punta SHALL caer en el control que cambia. Lo demás SHALL cambiar como resultado de una acción, con su tarjeta nítida a la vez.

#### Scenario: El puntero acierta
- **WHEN** el puntero de muestra usa la tarjeta de «Cancelar» y «Guardar»
- **THEN** su punta está sobre «Guardar» y es ese botón el que carga

#### Scenario: Una acción con resultado
- **WHEN** «Guardar» termina de cargar
- **THEN** la etiqueta de «Alquiler» pasa a «Pagado» y su tarjeta se ve nítida, sin que el puntero vaya a ella

## MODIFIED Requirements

### Requirement: Componentes vivos en la portada
Alrededor del titular de la portada SHALL haber al menos diez tarjetas con componentes reales de `@jotis-me/react`, desenfocadas, y al menos una SHALL ser del directo. Un puntero de muestra SHALL ir de una a otra usando su componente, y la tarjeta en uso SHALL verse nítida mientras dura. Las tarjetas no SHALL desplazarse. Lo que hace el puntero SHALL NOT anunciarse a un lector de pantalla ni recibir el foco del teclado.

#### Scenario: El puntero usa un componente
- **WHEN** el puntero de muestra llega a la tarjeta del interruptor
- **THEN** la tarjeta se enfoca, el interruptor cambia de estado y, al irse el puntero, la tarjeta vuelve a desenfocarse

#### Scenario: Ratón del usuario
- **WHEN** el usuario pasa su ratón por encima de una tarjeta desenfocada
- **THEN** esa tarjeta se ve nítida mientras el ratón está encima

#### Scenario: Movimiento reducido
- **WHEN** se abre la portada con `prefers-reduced-motion: reduce`
- **THEN** no aparece el puntero de muestra y ningún componente cambia solo

#### Scenario: Teclado y lector de pantalla
- **WHEN** se recorre la portada con el tabulador o con un lector de pantalla
- **THEN** el foco pasa de la cabecera al campo de búsqueda sin entrar en ninguna tarjeta, y las tarjetas no se leen

#### Scenario: Sin JavaScript
- **WHEN** se abre la portada con el JavaScript desactivado
- **THEN** el titular, el campo de búsqueda y las tarjetas se ven, quietas, y los enlaces a las secciones funcionan
