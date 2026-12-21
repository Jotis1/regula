## ADDED Requirements

### Requirement: Código sin colorear
`CodeSnippet` SHALL admitir `plain`: el código se pinta sin colorear la sintaxis, en el color del texto. Los números de línea, las líneas destacadas, las pestañas y el botón de copiar SHALL funcionar igual.

#### Scenario: Códigos de recuperación
- **WHEN** se pinta `CodeSnippet` con `plain` y diez códigos de recuperación
- **THEN** todos los códigos salen en el mismo color, y copiar da el mismo texto que sin `plain`

### Requirement: Cabecera dentro de una tarjeta redondeada
`CardHeader` SHALL NOT pintar un fondo propio: el fondo SHALL ser el de la tarjeta que lo contiene. Así no tapa el radio ni el borde de la tarjeta, se dibuje el borde con `border` o con una sombra interior, y sin que la app tenga que poner `overflow-hidden`.

#### Scenario: Tarjeta con borde de sombra interior
- **WHEN** se pinta `CardHeader` como primer hijo de un contenedor con `rounded-xl`, fondo `bg-primary` y el borde dibujado con una sombra interior
- **THEN** el borde se ve entero, también arriba y en las esquinas

#### Scenario: Tarjeta con borde de verdad
- **WHEN** el mismo contenedor dibuja el borde con `border`
- **THEN** las esquinas superiores siguen el radio y el borde se ve entero

### Requirement: Aviso solo con título
`Alert` y `Notification` sin descripción, acciones ni barra de progreso SHALL centrar en vertical el título con el icono. Con cualquiera de ellos, el título SHALL seguir arriba, alineado con el icono como hasta ahora.

#### Scenario: Alert de una línea
- **WHEN** se pinta `Alert` solo con `title="Guardado"`
- **THEN** el centro del título y el centro del icono están a la misma altura

### Requirement: Código de verificación fluido
`VerificationCodeInput` SHALL encoger sus casillas y su cifra cuando no caben con el tamaño pedido, sin desbordar su contenedor, y SHALL mantenerlas cuadradas. Con sitio de sobra, cada casilla SHALL medir lo de su tamaño (`sm`, `md` o `lg`). Un código de 6 dígitos SHALL caber en 280px de ancho.

#### Scenario: Dentro de una tarjeta en un móvil
- **WHEN** se pinta un `VerificationCodeInput` de 6 dígitos y `size="md"` en un contenedor de 280px
- **THEN** las seis casillas y el guion caben en una fila, sin barra de desplazamiento, y cada cifra se ve entera dentro de su casilla

#### Scenario: Con sitio de sobra
- **WHEN** se pinta el mismo componente en un contenedor de 800px
- **THEN** cada casilla mide 80px, como hasta ahora

### Requirement: HTML inicial del editor
La documentación de `defaultValue` en `TextEditor`, en su tipo y en su ficha de la guía, SHALL decir que se pinta como HTML y que solo admite HTML de confianza o ya limpio.

#### Scenario: Leer la ficha
- **WHEN** un agente pide `get_component` con `TextEditor`
- **THEN** la descripción de `defaultValue` dice que es HTML que se pinta tal cual y que hay que limpiarlo si viene de un usuario
