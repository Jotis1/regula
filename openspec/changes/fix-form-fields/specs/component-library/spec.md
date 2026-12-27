## MODIFIED Requirements

### Requirement: Contraseña que se puede mostrar
Un `Input` con `type="password"` SHALL incluir un botón para mostrar u ocultar lo escrito. El botón SHALL tener un nombre accesible que diga qué hace en cada momento, sin `aria-pressed`, y SHALL dejar el foco en el botón.

#### Scenario: Mostrar la contraseña
- **WHEN** el usuario escribe en un campo de contraseña y pulsa el botón «Mostrar contraseña»
- **THEN** el texto se ve en claro, el botón pasa a llamarse «Ocultar contraseña» y el texto escrito no se pierde

#### Scenario: Sin botón
- **WHEN** se desactiva el botón en un campo de contraseña
- **THEN** el campo se pinta como un `Input` normal de contraseña, sin botón

## ADDED Requirements

### Requirement: Corregir un código de verificación
Al borrar un dígito en `VerificationCodeInput`, los demás SHALL quedarse en su casilla, también con `value` controlado. Si el padre pasa otro código, SHALL mandar el del padre. Con `required`, un código incompleto no SHALL dejar enviar el formulario.

#### Scenario: Corregir el segundo dígito
- **WHEN** el valor controlado es `123456`, se borra el segundo dígito y se escribe un 9
- **THEN** el código es `193456`

### Requirement: Etiquetas desde el teclado de un móvil
`TagInput` SHALL separar las etiquetas por la coma escrita en el campo, aunque el teclado no envíe la tecla.

#### Scenario: Coma sin tecla
- **WHEN** llega al campo el texto «uno,» sin un evento de tecla para la coma
- **THEN** se crea la etiqueta «uno» y el campo queda vacío

### Requirement: Corregir en medio y vaciar un Input
Un `Input` con `type="card"` SHALL dejar el cursor donde se escribe o se borra, aunque los grupos se muevan. Con `type="file"` SHALL dejar de enseñar el nombre del archivo al vaciar el formulario.

#### Scenario: Borrar un dígito de la tarjeta
- **WHEN** se borra el segundo dígito de `4111 1111 1111 1111`
- **THEN** el cursor queda detrás del primero

#### Scenario: Vaciar el formulario
- **WHEN** se elige un archivo y se vacía el formulario
- **THEN** el campo vuelve a decir «Ningún archivo seleccionado»

### Requirement: Opción desactivada en RadioGroup
Una opción con `disabled` SHALL verse atenuada y no SHALL poder elegirse, en la lista y en tarjetas.

#### Scenario: En la lista
- **WHEN** se pulsa una opción con `disabled` de un `RadioGroup` normal
- **THEN** no se elige y `onChange` no se llama

### Requirement: MultiSelect obligatorio y con error
Un `MultiSelect` con `required` y sin nada elegido no SHALL dejar enviar el formulario, y el foco SHALL ir al campo. Los lectores de pantalla SHALL decir su etiqueta, lo elegido y su error.

#### Scenario: Enviar vacío
- **WHEN** se envía un formulario con un `MultiSelect` obligatorio sin nada elegido
- **THEN** el formulario no se envía y el foco está en el campo

#### Scenario: Lo elegido
- **WHEN** «Equipo» tiene una opción elegida
- **THEN** el nombre accesible del campo incluye «Equipo» y «1 elegido»

### Requirement: Quitar y rechazar archivos
Al quitar un archivo de `FileUpload`, el foco SHALL ir al que ocupa su sitio, si no hay, al anterior, y sin archivos, a la zona de subir. Al soltar archivos que `accept` no admite, SHALL decir cuáles son, a la vista y a los lectores de pantalla.

#### Scenario: Quitar con el teclado
- **WHEN** hay dos archivos y se quita el primero con Intro
- **THEN** el foco está en el botón de quitar del que queda

#### Scenario: Tipo no admitido
- **WHEN** se suelta `foto.png` en una zona con `accept=".pdf"`
- **THEN** se lee que `foto.png` no se admite y `onFiles` no se llama
