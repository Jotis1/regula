## ADDED Requirements

### Requirement: Norma del tamaño de los controles
La guía SHALL decir qué tamaño de control va en cada sitio (`CMP-015`): `md` por defecto, `sm` donde hay poco sitio o muchos controles, y `lg` cuando la pantalla pide una sola cosa. Los controles de una misma fila SHALL medir lo mismo.

#### Scenario: Barra de filtros
- **WHEN** alguien monta una barra con un buscador, un selector y un botón
- **THEN** `CMP-015` pide `sm` en los tres

#### Scenario: Dos alturas en una fila
- **WHEN** un campo de 40 px va al lado de un botón de 36
- **THEN** el ejemplo «Esto no» de la norma lo enseña como error
