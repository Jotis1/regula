# Spec Delta

## ADDED Requirements

### Requirement: Elegir mes y año en el calendario
El calendario de `DatePicker` SHALL dejar elegir el mes y el año con dos desplegables, con una fecha y con un rango, además de avanzar mes a mes. Sin `min` ni `max`, los años SHALL llegar al menos a cien años atrás.

#### Scenario: Llegar a un año lejano
- **WHEN** el calendario está en diciembre de 2026 y el usuario elige «1989» y «marzo»
- **THEN** el calendario enseña marzo de 1989

#### Scenario: Años fuera del límite
- **WHEN** `DatePicker` tiene un `max` en 2026
- **THEN** la lista de años termina en 2026

### Requirement: Escribir la fecha en DatePicker
Con una sola fecha y sin `inline`, `DatePicker` SHALL ser un campo de texto con un botón que abre el calendario. SHALL poner los separadores solo, en el orden del `locale` del catálogo y no en el del navegador. SHALL aceptar una fecha pegada con barras, puntos, guiones o espacios, y en ISO. En un móvil SHALL abrir el teclado numérico.

#### Scenario: Teclear solo los números
- **WHEN** el usuario escribe `14031989` y sale del campo
- **THEN** el campo muestra `14/03/1989` y `onApply` recibe esa fecha

#### Scenario: Navegador en otro idioma
- **WHEN** el navegador está en inglés y la app usa el catálogo en español
- **THEN** el campo muestra `14/03/1989`, no `03/14/1989`

#### Scenario: Pegar
- **WHEN** el usuario pega `14.3.1989` o `1989-03-14` en el campo vacío
- **THEN** el campo muestra `14/03/1989`

#### Scenario: Corregir un dígito
- **WHEN** el campo muestra `14/03/1989` y el usuario cambia el `4` por un `5`
- **THEN** el campo muestra `15/03/1989`: los demás dígitos no se mueven

#### Scenario: Campo y calendario de acuerdo
- **WHEN** el usuario escribe `14/03/1989` y abre el calendario
- **THEN** el calendario enseña marzo de 1989 con el día 14 marcado

### Requirement: Hora escrita en DatePicker
Con `time`, `DatePicker` SHALL pedir la fecha y una hora de 24 horas en el mismo campo. Con `times`, SHALL aceptar solo las horas de la lista. Ninguno de los dos es para rangos.

#### Scenario: Fecha y hora seguidas
- **WHEN** el usuario escribe `160420281030` en un `DatePicker` con `time`
- **THEN** el campo muestra `16/04/2028, 10:30` y `onApply` recibe `start` con esa hora puesta

#### Scenario: Hora que no está disponible
- **WHEN** `times` es `["09:00", "09:30"]` y el usuario escribe un día y las `10:15`
- **THEN** se ve un error que dice que esa hora no está disponible

### Requirement: Escribir en el panel de DatePicker
Las cajas de fecha del panel SHALL ser campos en los que se escribe, con las mismas reglas que el campo de fuera. Lo escrito SHALL verse en el calendario y SHALL NOT aplicarse hasta pulsar Aplicar.

#### Scenario: Rango escrito
- **WHEN** el usuario escribe `01/03/2026` y `15/04/2026` en las dos cajas y pulsa Aplicar
- **THEN** `onApply` recibe ese rango

#### Scenario: Fin anterior al inicio
- **WHEN** la segunda fecha es anterior a la primera
- **THEN** se ve un error y no se puede aplicar

### Requirement: DatePicker en un formulario
Con una sola fecha, `DatePicker` SHALL admitir `label`, `labelAside`, `required`, `hint`, `error`, `disabled` y los tamaños de `Input`, con su mismo aspecto. Con `name` SHALL enviar la fecha en ISO, con la hora si la pide.

#### Scenario: Enviar la fecha
- **WHEN** un `DatePicker` con `name="nacimiento"` muestra `14/03/1989` y se envía el formulario
- **THEN** el formulario lleva `nacimiento=1989-03-14`

#### Scenario: Enviar fecha y hora
- **WHEN** un `DatePicker` con `time` y `name="empieza"` muestra `16/04/2028, 10:30` y se envía el formulario
- **THEN** el formulario lleva `empieza=2028-04-16T10:30`

### Requirement: Una fecha que no vale no se aplica ni se cambia
Al salir del campo, `DatePicker` SHALL enseñar un error si la fecha no existe, está incompleta o queda fuera de `min` y `max`, y SHALL dejar el texto como se escribió. Mientras no valga, SHALL NOT llamar a `onApply` con ella y SHALL impedir el envío nativo del formulario. Un `error` de la app SHALL mandar sobre el suyo.

#### Scenario: Fecha que no existe
- **WHEN** el usuario escribe `31/02/1989` y sale del campo
- **THEN** el texto sigue ahí, se ve un error que dice que esa fecha no existe, y el formulario no se envía

#### Scenario: Sin molestar mientras se escribe
- **WHEN** el usuario lleva escrito `14/03` y sigue en el campo
- **THEN** no se ve ningún error

#### Scenario: Vaciar un campo opcional
- **WHEN** el campo no es obligatorio y el usuario borra la fecha y sale
- **THEN** no hay error y `onApply` recibe `start` a `null`

### Requirement: Un solo componente para pedir fechas
La guía SHALL recomendar `DatePicker` para toda fecha, con o sin hora, y la ficha de `Input` SHALL enlazar a él. Los ejemplos de composición SHALL NOT pedir fechas con `Input`.

#### Scenario: Buscar un campo de fecha
- **WHEN** alguien abre la ficha de `Input` buscando un campo de fecha
- **THEN** encuentra que para eso está `DatePicker`, con su enlace, y que `type="date"` usa el formato y el panel del navegador

## MODIFIED Requirements

### Requirement: Contenido por defecto en castellano
Los textos que traen los componentes (etiquetas accesibles, "Cerrar", estados vacíos, paginación, fechas) SHALL estar en castellano de España con tuteo, y las cifras y fechas SHALL formatearse en `es-ES` (`1.284,50 €`, `29 oct 2026`); en un campo donde se escribe, la fecha SHALL ir en números (`29/10/2026`). Todos esos textos SHALL poder sustituirse por props.

#### Scenario: Formato de fecha
- **WHEN** el botón de un `DatePicker` de rango muestra del 29 al 31 de octubre de 2026
- **THEN** el texto es "29 oct 2026 - 31 oct 2026"

#### Scenario: Formato de fecha en un campo
- **WHEN** un `DatePicker` de una fecha muestra el 29 de octubre de 2026
- **THEN** el texto del campo es "29/10/2026"

#### Scenario: Texto sustituible
- **WHEN** se pasa `label="Cerrar aviso"` a `CloseButton`
- **THEN** el nombre accesible del botón es "Cerrar aviso"
