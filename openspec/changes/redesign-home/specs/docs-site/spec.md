## MODIFIED Requirements

### Requirement: Portada
La portada SHALL abrir con un titular centrado, una frase con las cifras reales de componentes, iconos y normas, calculadas en el build, y un campo de búsqueda como acción principal, que abre la búsqueda global. Encima del titular SHALL NOT haber nada más que el aviso de versión. Debajo SHALL llevar la instalación, las secciones que se pueden probar y enlaces a Normas, Componentes, Iconos e Historial. Ninguna sección SHALL llevar antetítulo.

#### Scenario: Cifras reales
- **WHEN** se abre la portada
- **THEN** el número de componentes, iconos y tokens que muestra coincide con el de los paquetes

#### Scenario: Primera pantalla
- **WHEN** se abre la portada a 1440 por 900 px
- **THEN** el titular, la frase y el campo de búsqueda están centrados y a la vista sin desplazar

#### Scenario: Sin antetítulos
- **WHEN** se recorre la portada entera
- **THEN** ningún título de sección lleva encima un texto pequeño que lo presente

#### Scenario: Buscar desde la portada
- **WHEN** el usuario pulsa el campo de búsqueda de la portada o una de las búsquedas frecuentes que hay debajo
- **THEN** se abre la búsqueda global, con el término ya escrito en el segundo caso

#### Scenario: Una acción principal
- **WHEN** se cuentan los botones primarios de la primera pantalla de la portada
- **THEN** no hay más de uno

#### Scenario: Lo que es de muestra
- **WHEN** se llega al final de la portada
- **THEN** una línea dice que los nombres y las cifras del directo y de los gastos son inventados

### Requirement: Portada en pantallas estrechas
Por debajo del ancho en el que las tarjetas caben alrededor del titular, la primera pantalla de la portada SHALL llevar solo el titular, la frase, el campo de búsqueda y las búsquedas frecuentes, sin tarjetas ni puntero de muestra. El código de las tarjetas SHALL NOT descargarse.

#### Scenario: Portada a 390 px
- **WHEN** se abre la portada a 390 px de ancho
- **THEN** no hay tarjetas ni puntero, la instalación asoma en la primera pantalla y la página no se desplaza en horizontal

#### Scenario: Campo de búsqueda en un móvil
- **WHEN** se toca el campo de búsqueda de la portada en un móvil
- **THEN** se abre la búsqueda global y la página no se amplía

## ADDED Requirements

### Requirement: Aviso de versión en la portada
Encima del titular, la portada SHALL enseñar un aviso con enlace a la última versión que trae novedades, durante los 10 días siguientes a su fecha. Una versión solo con arreglos SHALL NOT tener aviso ni quitar el de la anterior. Al aparecer o al faltar, el aviso SHALL NOT mover lo que ya se ha pintado.

#### Scenario: Versión reciente
- **WHEN** alguien abre la portada 3 días después de la 0.22.0, que trae novedades
- **THEN** ve el aviso de la 0.22.0 encima del titular, y al pulsarlo llega a esa versión en el historial

#### Scenario: Pasa el plazo
- **WHEN** han pasado 11 días y la web no se ha vuelto a compilar
- **THEN** no hay aviso

#### Scenario: Un arreglo después
- **WHEN** dos días después de la 0.22.0 se publica la 0.22.1, solo con arreglos
- **THEN** el aviso sigue siendo el de la 0.22.0, hasta cumplir sus 10 días

#### Scenario: Versión sin fecha
- **WHEN** la última versión con novedades no tiene fecha en el historial
- **THEN** no hay aviso

### Requirement: Fecha de cada versión
Al preparar una versión, su fecha SHALL quedar escrita en el historial de los paquetes, sin cambiar el texto de las novedades. Las versiones anteriores SHALL poder no tenerla.

#### Scenario: Versión nueva
- **WHEN** se prepara la 0.23.0
- **THEN** su apartado del historial lleva la fecha de ese día, y las páginas y los datos del historial siguen enseñando las mismas novedades

### Requirement: Directo de muestra en la portada
La portada SHALL enseñar una escena de directo hecha con los componentes de Stream, con botones para lanzar un evento. Cada evento SHALL enseñar su alerta y llegar al chat. El chat SHALL poder pausarse, y SHALL estar quieto con movimiento reducido o fuera de la vista.

#### Scenario: Lanzar un evento
- **WHEN** el usuario pulsa «Super Chat»
- **THEN** sale su alerta, se va sola, y el mensaje queda en el chat

#### Scenario: Pausar
- **WHEN** el usuario pulsa «Pausar el chat»
- **THEN** no llegan más mensajes hasta que lo reanuda

#### Scenario: Movimiento reducido
- **WHEN** se abre la portada con `prefers-reduced-motion: reduce`
- **THEN** el chat empieza quieto y nada cambia solo

#### Scenario: Móvil
- **WHEN** se abre la portada a 390 px
- **THEN** la escena se pinta sin chat y los textos de la alerta y de la meta se leen

### Requirement: Marca de muestra en la portada
La portada SHALL dejar elegir un color y SHALL pintar con su escala una pantalla de ejemplo, en claro y en oscuro a la vez. SHALL enseñar el contraste del texto sobre el color elegido y sobre el que usan los botones. El resto de la página SHALL NOT cambiar de color.

#### Scenario: Un color que no se lee
- **WHEN** el usuario elige un amarillo
- **THEN** la muestra usa un tono más oscuro en los botones, y la página dice que el texto blanco no se leía y enseña los dos contrastes

#### Scenario: Con el teclado
- **WHEN** el usuario elige otro color solo con el teclado
- **THEN** la muestra cambia y el resultado se anuncia

### Requirement: Servidor MCP en la portada
La portada SHALL contar, como una conversación, al menos tres casos de un agente que consulta Regula: buscar un componente, leer una norma y preparar una subida de versión. Cada parte SHALL señalarse con su explicación, y la conversación SHALL avanzar sola una vez, con un botón para pausarla. Las respuestas SHALL salir de las herramientas del servidor al compilar la web, y SHALL poder verse tal cual. SHALL enseñar el comando para conectarlo.

#### Scenario: Respuesta al día
- **WHEN** cambia el texto de la norma que usa el ejemplo y se compila la web
- **THEN** la portada enseña el texto nuevo

#### Scenario: Avanza sola
- **WHEN** la conversación está a la vista
- **THEN** se señala una parte tras otra hasta la última, y ni la página ni la altura de la sección se mueven

#### Scenario: Movimiento reducido en la conversación
- **WHEN** se abre la portada con `prefers-reduced-motion: reduce`
- **THEN** la conversación no avanza hasta que alguien pulsa «Seguir»

#### Scenario: Ver la respuesta
- **WHEN** el usuario activa «Ver la respuesta tal cual»
- **THEN** ve el JSON que devuelve el servidor para esa consulta

## REMOVED Requirements

### Requirement: Reglas y temas en la portada
**Reason**: La portada nueva no cuenta las cinco reglas, y el claro y el oscuro se ven juntos en la sección de la marca.
**Migration**: Las normas siguen en `/standards/`.
