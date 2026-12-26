## ADDED Requirements

### Requirement: Manejo del slider con ratón y con el dedo
El valor de `Slider` SHALL ser el que se ve: con el mando en un extremo de la pista, `min` o `max`; con un clic en la pista, el valor de ese punto. La zona que responde SHALL medir al menos 24 px de alto, aunque la línea sea más fina. Al cambiar `range`, SHALL empezar con los valores de ese modo, sin mandos sin valor ni límites del modo anterior.

#### Scenario: Hasta el final
- **WHEN** se arrastra el mando hasta el final visible de la pista
- **THEN** el valor es `max`, y en el principio, `min`

#### Scenario: Clic cerca de la línea
- **WHEN** se hace clic 10 px por debajo de la línea
- **THEN** el mando va a ese punto

#### Scenario: Activar y quitar el rango
- **WHEN** se activa `range` con el slider en pantalla, se mueven los dos mandos y se quita `range`
- **THEN** en ningún momento sale `NaN`, y el mando que queda llega de `min` a `max`
