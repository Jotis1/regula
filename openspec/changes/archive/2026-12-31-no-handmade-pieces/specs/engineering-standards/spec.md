## ADDED Requirements

### Requirement: Las piezas de Regula no se hacen a mano
`check:dev` SHALL fallar si el código de la web o de los ejemplos escribe `<details>`, `<dialog>`, `<table>`, `<select>`, `<textarea>`, `<input>`, `<progress>` o `<meter>`, y SHALL nombrar el componente de Regula que toca. SHALL dejar pasar `<input type="hidden">`, los comentarios, los tests y los dibujos de lo que está mal. SHALL dejar pasar una excepción con su motivo al lado.

#### Scenario: Plegable a mano
- **WHEN** una página de la web escribe `<details>`
- **THEN** `check:dev` falla, y el mensaje dice el archivo, la línea, `AGT-013` y `Disclosure`

#### Scenario: Excepción con motivo
- **WHEN** la línea anterior dice `regula-ignore AGT-013:` y un motivo
- **THEN** `check:dev` pasa

#### Scenario: Excepción sin motivo
- **WHEN** la línea anterior dice `regula-ignore AGT-013` sin motivo
- **THEN** `check:dev` falla y pide el motivo

#### Scenario: Comentario que la nombra
- **WHEN** un comentario dice que otra pieza usa `<details>` por dentro
- **THEN** `check:dev` pasa
