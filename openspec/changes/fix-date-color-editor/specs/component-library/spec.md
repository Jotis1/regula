## ADDED Requirements

### Requirement: El panel de fechas cabe en el móvil
El panel de `DatePicker` SHALL caber a lo ancho en una pantalla de 320 px, con una fecha, con un rango, con `presets` y con `times`. Todos sus botones SHALL poder alcanzarse.

#### Scenario: Rango con atajos
- **WHEN** se abre en una pantalla de 320 px un `DatePicker` con `range` y `presets`
- **THEN** la página no se desplaza hacia los lados, y se ven las siete columnas de días y el botón Aplicar

### Requirement: Vaciar un formulario con fechas
Al vaciar el formulario, `DatePicker` SHALL volver a `defaultValue`, en lo que se ve y en lo que se envía, y su error SHALL desaparecer.

#### Scenario: Fecha equivocada
- **WHEN** el campo muestra `99/99/2026` con su error y se vacía el formulario
- **THEN** el campo enseña la fecha inicial, sin error

### Requirement: Un rango es un campo más
Con `range`, `DatePicker` SHALL admitir `label`, `labelAside`, `hint`, `error`, `required` y `disabled`. El nombre de su botón SHALL incluir la etiqueta y las fechas. Con `required` y sin fechas, el formulario no SHALL enviarse y SHALL verse el error.

#### Scenario: Desactivado
- **WHEN** un `DatePicker` lleva `range` y `disabled`
- **THEN** su botón no se puede pulsar

### Requirement: Quitar un rango
El panel de un rango que no es obligatorio SHALL tener un botón para quitar las fechas. Tras pulsar Aplicar, `onApply` SHALL recibir `start` y `end` a `null`.

#### Scenario: Quitar un filtro
- **WHEN** hay un rango aplicado y se pulsa «Quitar» y después «Aplicar»
- **THEN** el botón vuelve a decir «Elegir fechas» y `onApply` recibe las dos fechas a `null`

### Requirement: El panel dice por qué no se puede aplicar
Si una fecha del panel está fuera de `min` y `max`, SHALL verse el motivo, también cuando viene de un atajo.

#### Scenario: Atajo fuera de plazo
- **WHEN** `min` es el 10 de diciembre y se pulsa un atajo de enero
- **THEN** «Aplicar» está apagado y se lee desde qué fecha se puede elegir

### Requirement: Colores de tres cifras
`ColorPicker` y `ColorPickerDropdown` SHALL admitir colores de tres cifras en sus props, en las muestras y al escribir. `onChange` SHALL recibir siempre seis cifras.

#### Scenario: Muestra corta
- **WHEN** se pulsa una muestra `#f00`
- **THEN** el color elegido es `#ff0000`, y la muestra queda marcada

#### Scenario: Escribir seis cifras
- **WHEN** se escribe `0f0abc` cifra a cifra
- **THEN** `onChange` se llama una vez, con `#0f0abc`

### Requirement: La app conoce el degradado y la imagen
`ColorPicker` SHALL avisar cuando cambian la forma del degradado o el relleno de la imagen. Cambiar de pestaña no SHALL perder la forma, la imagen ni sus ajustes.

#### Scenario: Degradado radial
- **WHEN** se elige «Radial»
- **THEN** `onGradientChange` recibe las paradas y `"radial"`

#### Scenario: Ir y volver
- **WHEN** se sube una imagen, se pasa a Sólido y se vuelve a Imagen
- **THEN** la imagen sigue ahí

### Requirement: Solo imágenes, y se pueden quitar
En la pestaña de imagen, `ColorPicker` SHALL rechazar con un mensaje lo que no sea una imagen, también al soltarlo. SHALL haber un botón para quitar la imagen, que avisa con `null`.

#### Scenario: Soltar un PDF
- **WHEN** se suelta un PDF
- **THEN** `onImageChange` no se llama y un mensaje dice que solo valen imágenes

### Requirement: Restablecer el color
«Restablecer» SHALL devolver `ColorPicker` a su color inicial, además de llamar a `onReset`.

#### Scenario: Volver al de la marca
- **WHEN** se elige otro color en `type="brand"` y se pulsa «Restablecer»
- **THEN** queda marcado el color inicial

### Requirement: ColorPicker dentro de un formulario
Enter en un campo de `ColorPicker` SHALL tomar el valor escrito y no SHALL enviar el formulario.

#### Scenario: Escribir un color
- **WHEN** se escribe un color en el campo Hex dentro de un formulario y se pulsa Enter
- **THEN** el color cambia y el formulario no se envía

### Requirement: El color se lee y cabe
El texto de `type="swatch"` SHALL tener un contraste de al menos 4,5 a 1 sobre su color, en claro y en oscuro. `ColorPickerDropdown` no SHALL salirse de su columna, ni su panel de una pantalla de 320 px.

#### Scenario: Amarillo en oscuro
- **WHEN** se pinta `#fde047` en modo oscuro
- **THEN** el texto sale oscuro

### Requirement: Direcciones seguras en el editor
Los enlaces que se ponen o se pegan en `TextEditor` SHALL ser `http`, `https`, `mailto`, `tel` o rutas de la misma web. Las imágenes, solo `http`, `https` o rutas. A un dominio sin protocolo SHALL añadirle `https://`.

#### Scenario: Enlace que ejecuta código
- **WHEN** se intenta poner el enlace `javascript:alert(1)`
- **THEN** el texto no cambia

#### Scenario: Dominio suelto
- **WHEN** se pone el enlace `jotis.me`
- **THEN** el enlace lleva a `https://jotis.me`

### Requirement: Pegar en el editor
Al pegar o soltar, `TextEditor` SHALL conservar párrafos, negrita, cursiva, subrayado, listas y enlaces seguros, y SHALL dejar fuera letras, tamaños, colores y cualquier otro atributo. Deshacer SHALL quitar lo pegado.

#### Scenario: Desde un documento
- **WHEN** se pega un párrafo en Calibri de 30 px, negro, con una palabra en negrita
- **THEN** sale con la letra y el color del editor, y la palabra sigue en negrita

### Requirement: Estados del editor
Con `disabled`, todos los controles de `TextEditor` SHALL estar desactivados. Sin texto, SHALL verse el de ayuda, también después de borrar. Pulsar la etiqueta SHALL llevar el foco al texto. Al pasarse de `maxLength`, SHALL decir cuántos caracteres sobran, también a los lectores de pantalla.

#### Scenario: Borrar todo
- **WHEN** se escribe algo y se borra entero
- **THEN** vuelve a verse el texto de ayuda

#### Scenario: Pasarse
- **WHEN** `maxLength` es 10 y se escriben 16 caracteres
- **THEN** dice que sobran 6

### Requirement: Teclado en la barra del editor
La barra de `TextEditor` SHALL ser una sola parada de tabulación. Las flechas SHALL mover el foco entre sus controles.

#### Scenario: Llegar al texto
- **WHEN** el foco está en un botón de la barra y se pulsa Tab
- **THEN** el foco pasa al texto
