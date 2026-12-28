## MODIFIED Requirements

### Requirement: Normas de acabado: espacio y forma
La guía SHALL fijar, con nivel DEBERÍA:
- que el radio de una pieza que envuelve a otra es el de dentro más el padding, si el padding no pasa de 8 px, ajustado al radio más cercano de la escala y al menor si empata (`LAY-006`);
- que el espacio entre dos grupos es mayor que el que hay dentro de cada uno (`LAY-007`);
- que dos zonas se separan con una sola cosa, y en este orden: espacio, fondo o borde (`LAY-008`).

#### Scenario: Caja con 4 px de padding
- **WHEN** una caja con 4 px de padding envuelve botones con 10 px de radio
- **THEN** `LAY-006` pide 14 px de radio en la caja

#### Scenario: Tarjeta con mucho padding
- **WHEN** una tarjeta con 24 px de padding lleva dentro un botón
- **THEN** `LAY-006` no se aplica y la tarjeta conserva el radio de `LAY-004`

### Requirement: Alcance de las normas de acabado
Cada norma de acabado SHALL llevar un ejemplo visual bien y otro mal. Si choca con una norma de nivel DEBE, SHALL ganar la de nivel DEBE.

#### Scenario: Caja de pestañas
- **WHEN** `LAY-006` pide 12 px, que no está en la escala de radios
- **THEN** se usa 10 px, el menor de los dos más cercanos
