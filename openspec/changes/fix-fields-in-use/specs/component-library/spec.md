## ADDED Requirements

### Requirement: Vaciar el formulario
Al vaciar un formulario, todos los campos sin controlar SHALL volver a su valor inicial, y lo que se ve SHALL ser lo que se envía. El mensaje de campo obligatorio SHALL desaparecer.

#### Scenario: Campos con varios valores
- **WHEN** se añade una etiqueta a un `TagInput` y una opción a un `MultiSelect`, y se vacía el formulario
- **THEN** los dos vuelven a lo que tenían al principio

#### Scenario: Select pintado en el navegador
- **WHEN** un `Select` con `defaultValue="Dos"` aparece en un modal y se vacía su formulario
- **THEN** enseña «Dos» y se envía «Dos»

### Requirement: Select con búsqueda conserva lo elegido
Un `Select` con `searchable` y `disabled` no SHALL enviarse. Al borrar su texto y salir, SHALL volver el texto de la opción elegida y su valor. Su botón SHALL llamarse en el idioma de los textos de la app.

#### Scenario: Borrar y salir
- **WHEN** está elegida «Dos», se borra el texto y se pulsa Tab
- **THEN** el campo dice «Dos» y se envía «Dos»

### Requirement: Salir de un campo no hace perder un clic
Lo que un campo enseña al perder el foco no SHALL mover el botón que se está pulsando.

#### Scenario: Enviar con el correo mal escrito
- **WHEN** se escribe «ana@gmai.com» y se pulsa el botón de enviar, que está justo debajo
- **THEN** el formulario se envía

### Requirement: Reintentar un código
Cuando la app vacía un `VerificationCodeInput` que tiene el foco, el foco SHALL ir a la primera casilla. Reescribir todas las casillas de un código completo SHALL llamar a `onComplete`; corregir una sola, no.

#### Scenario: Código incorrecto
- **WHEN** la app vacía el código en `onComplete` y se escribe otro sin tocar nada más
- **THEN** el código nuevo queda entero y `onComplete` se llama otra vez

### Requirement: Lo escrito en TagInput no se pierde
Al salir de un `TagInput` o de un `Textarea` con etiquetas, lo escrito SHALL convertirse en etiqueta, con las mismas reglas que con Enter.

#### Scenario: Enviar sin pulsar Enter
- **WHEN** se escribe «ana@x.es» en un `TagInput` obligatorio y se pulsa el botón de enviar
- **THEN** el formulario se envía con «ana@x.es»

### Requirement: MultiSelect se abre con la flecha
La flecha abajo SHALL abrir la lista de `MultiSelect`. Al cerrarla, su búsqueda SHALL vaciarse.

#### Scenario: Abrir y volver a abrir
- **WHEN** se abre con la flecha abajo, se busca «mar», se cierra y se vuelve a abrir
- **THEN** salen todas las opciones y el buscador está vacío

### Requirement: Lo obligatorio se dice y lo que no tiene nombre no se envía
Los lectores de pantalla SHALL decir que un `Select` o un `MultiSelect` con `required` es obligatorio. Un `RadioGroup` sin `name` no SHALL enviar ningún campo.

#### Scenario: Grupo sin nombre
- **WHEN** se envía un formulario con un `RadioGroup` sin `name` y una opción elegida
- **THEN** los datos no llevan nada de ese grupo

### Requirement: Textos largos dentro del campo
Las etiquetas de `TagInput` y de `Select`, y los desplegables de `Input`, SHALL recortarse para no salirse del campo. El cuadro de texto de `Input` SHALL conservar sitio para escribir, y la X de cada etiqueta SHALL verse.

#### Scenario: Pantalla de 320 px
- **WHEN** un `Input` a 320 px lleva delante un desplegable con «Departamento de Administración y Recursos Humanos»
- **THEN** el texto del desplegable se recorta y se puede escribir en el campo
