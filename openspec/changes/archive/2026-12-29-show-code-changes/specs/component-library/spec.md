## ADDED Requirements

### Requirement: Cambios en el código
`CodeSnippet` SHALL admitir `diff`, en el bloque o en cada pestaña. Con él, las líneas que empiezan por `+` o `-` SHALL pintarse como añadidas o quitadas, con fondo de borde a borde y su signo a la vista, y SHALL anunciarse así a los lectores de pantalla. Los números SHALL ser los del código final. Copiar SHALL dar ese código, sin signos ni líneas quitadas.

#### Scenario: Una línea cambia por otra
- **WHEN** se pinta con `diff` un código con una línea `-` y otra `+`
- **THEN** la primera sale en rojo y sin número, la segunda en verde y con el suyo, y un lector oye «quitada» y «añadida»

#### Scenario: Copiar
- **WHEN** se copia ese código
- **THEN** el portapapeles lleva la línea añadida sin su signo, y la quitada no está

#### Scenario: Sin diff
- **WHEN** un código sin `diff` tiene líneas que empiezan por `-`
- **THEN** se ve y se copia como siempre
