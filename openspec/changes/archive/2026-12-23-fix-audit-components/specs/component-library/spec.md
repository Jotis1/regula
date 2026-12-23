# Spec Delta

## ADDED Requirements

### Requirement: Un campo desactivado no se envía ni se cambia
Un componente de formulario con `disabled` y `name` SHALL quedar fuera del envío del formulario, como un campo nativo. `FileUpload` con `disabled` SHALL NOT dejar quitar archivos de su lista.

#### Scenario: Enviar con campos desactivados
- **WHEN** un formulario tiene `MultiSelect`, `TagInput` y `VerificationCodeInput` con valor, `name` y `disabled`, y se envía
- **THEN** el formulario no lleva ninguno de los tres

#### Scenario: Quitar un archivo con la subida desactivada
- **WHEN** `FileUpload` tiene un archivo en la lista y `disabled`
- **THEN** su botón de quitar está desactivado y `onRemove` no se llama

## MODIFIED Requirements

### Requirement: Hora escrita en DatePicker
Con `time`, `DatePicker` SHALL pedir la fecha y una hora de 24 horas en el mismo campo. Con `times`, SHALL aceptar solo las horas de la lista. Ninguno de los dos es para rangos. Al salir del campo SHALL llamar a `onApply` si cambió el día o la hora, y no SHALL llamarlo si no cambió nada.

#### Scenario: Fecha y hora seguidas
- **WHEN** el usuario escribe `160420281030` en un `DatePicker` con `time`
- **THEN** el campo muestra `16/04/2028, 10:30` y `onApply` recibe `start` con esa hora puesta

#### Scenario: Hora que no está disponible
- **WHEN** `times` es `["09:00", "09:30"]` y el usuario escribe un día y las `10:15`
- **THEN** se ve un error que dice que esa hora no está disponible

#### Scenario: Cambiar solo la hora
- **WHEN** el campo muestra `16/04/2028, 10:30`, el usuario cambia la hora a `11:45` y sale
- **THEN** el campo muestra `16/04/2028, 11:45` y `onApply` recibe esa hora

#### Scenario: Salir sin cambiar nada
- **WHEN** el usuario entra en un campo con fecha y hora, escribe lo mismo que había y sale
- **THEN** `onApply` no se llama

### Requirement: Código de verificación
`VerificationCodeInput` SHALL pedir un código de 4 o 6 dígitos con una casilla por dígito. El foco SHALL pasar solo a la casilla siguiente o a la anterior. Pegar o autocompletar el código entero SHALL rellenar todas las casillas desde la primera, esté donde esté el foco. Al completarse, y cada vez que llegue un código entero, SHALL avisar con el código.

#### Scenario: Escribir y borrar
- **WHEN** el usuario escribe `4`, `8` y `1` en un código de 6 dígitos y luego pulsa Retroceso dos veces
- **THEN** el foco avanza a la cuarta casilla, el primer Retroceso borra el `1` y deja el foco en la tercera, y el segundo borra el `8`

#### Scenario: Pegar el código
- **WHEN** el usuario pega `482913` en la primera casilla
- **THEN** las seis casillas quedan rellenas, el foco va a la última y el componente avisa del código completo `482913` una sola vez

#### Scenario: Pegar otro código encima
- **WHEN** las casillas tienen `482913`, el foco está en la última y el usuario pega `705518`
- **THEN** las seis casillas quedan con `705518` y el componente avisa de ese código una vez

#### Scenario: Corregir una cifra
- **WHEN** las casillas tienen `482913` y el usuario cambia solo la tercera
- **THEN** el componente avisa del cambio con `onChange` y no con `onComplete`

#### Scenario: Casillas con nombre
- **WHEN** un lector de pantalla recorre las casillas de un código de 6 dígitos con la etiqueta «Código de verificación»
- **THEN** cada casilla se anuncia como «Dígito 1 de 6» a «Dígito 6 de 6» dentro de un grupo con esa etiqueta, solo admite cifras y la primera pide el autocompletado de código de un solo uso

### Requirement: Enlaces en el chat
`ChatBox` y `StreamPinnedMessage` SHALL marcar como enlace, con el color de marca y subrayado, cada dirección del texto que empiece por `http://`, `https://` o `www.`, sin la puntuación del final. El enlace SHALL seguir siendo texto plano y MUST NOT poder pulsarse. Buscar los enlaces SHALL costar en proporción a la longitud del mensaje, sea cual sea su contenido.

#### Scenario: Mensaje con enlace
- **WHEN** un mensaje dice «mira https://jotis.me.»
- **THEN** `https://jotis.me` se ve subrayado y en el color de marca, el punto final no, y no hay ningún elemento `<a>`

#### Scenario: Con www
- **WHEN** un mensaje dice «www.jotis.me/videos»
- **THEN** `www.jotis.me/videos` se ve como enlace

#### Scenario: Sin protocolo
- **WHEN** un mensaje dice «voy por la v1.2, ok.vale»
- **THEN** no se marca nada como enlace

#### Scenario: Enlace con HTML
- **WHEN** un mensaje dice `https://x.com/<b>hola</b>`
- **THEN** se ve el texto literal, sin negrita

#### Scenario: Mensaje hecho para frenar la pantalla
- **WHEN** un mensaje trae un enlace seguido de 100.000 signos de puntuación
- **THEN** se pinta sin una pausa que se note

### Requirement: Proveedor de textos
La librería SHALL exportar `RegulaMessages`, que recibe un catálogo entero o una parte (`MessagesOverride`) y lo aplica a los componentes de cliente que tiene debajo, sobre el catálogo `es`. Sin proveedor, los componentes SHALL hablar en español. Las fechas y los números que escriben los componentes de cliente SHALL seguir el `locale` del catálogo.

#### Scenario: Otro idioma para toda la app
- **WHEN** una app envuelve su raíz en `<RegulaMessages messages={{ close: "Close" }}>` y pinta un `Modal`
- **THEN** el botón de cerrar del modal se llama «Close»

#### Scenario: Fechas en el idioma del catálogo
- **WHEN** se pinta un `CalendarView` dentro de `<RegulaMessages messages={{ locale: "en-GB" }}>`
- **THEN** el mes se escribe en inglés

#### Scenario: Tamaño de archivo en el idioma del catálogo
- **WHEN** se pinta un `FileUpload` con un archivo de 1.536 bytes dentro de `<RegulaMessages messages={{ locale: "en-GB" }}>`
- **THEN** el tamaño se escribe `1.5 KB` y no `1,5 KB`
