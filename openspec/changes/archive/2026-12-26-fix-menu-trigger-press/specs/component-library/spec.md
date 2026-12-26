## MODIFIED Requirements

### Requirement: Botón que cede al pulsarlo
`Button`, `ButtonUtility` y `CloseButton` SHALL encoger un poco mientras se pulsan y volver al soltar. La zona que se pulsa no SHALL encoger, y la acción SHALL ocurrir al soltar, sin esperar a la animación. Los botones desactivados, los que están cargando, los que tienen aspecto de enlace y los que abren un panel (`aria-expanded`) no SHALL encoger.

#### Scenario: Clic en el borde
- **WHEN** en Chromium, Firefox o WebKit se pulsa y se suelta a 1 px del borde de un `Button` de cualquier tamaño, también a todo el ancho
- **THEN** recibe el clic

#### Scenario: Botón desactivado
- **WHEN** se mantiene pulsado un `Button` con `disabled`
- **THEN** no cambia de tamaño

#### Scenario: Botón que abre un menú
- **WHEN** se mantiene pulsado el botón de un `Dropdown`
- **THEN** no cambia de tamaño, y el menú sale alineado con él
