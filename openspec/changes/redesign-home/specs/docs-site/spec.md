## MODIFIED Requirements

### Requirement: Portada
La portada SHALL abrir con un titular centrado, una frase que diga qué es Regula y dos acciones: instalar y buscar. Encima del titular SHALL NOT haber nada más que el aviso de versión. Debajo SHALL llevar secciones que se pueden probar y enlaces a Normas, Componentes, Iconos e Historial. Ninguna sección SHALL llevar antetítulo. Lo que sea de muestra SHALL decirse en la página.

#### Scenario: Cifras reales
- **WHEN** se abre la portada
- **THEN** cada cifra de componentes o de normas que muestra coincide con la del catálogo

#### Scenario: Primera pantalla
- **WHEN** se abre la portada a 1440 por 900 px
- **THEN** el titular, la frase y las dos acciones están centrados y a la vista sin desplazar

#### Scenario: Sin antetítulos
- **WHEN** se recorre la portada entera
- **THEN** ningún título de sección lleva encima un texto pequeño que lo presente

#### Scenario: Buscar desde la portada
- **WHEN** el usuario pulsa «Buscar en Regula», con el ratón o con el teclado
- **THEN** se abre la búsqueda global

#### Scenario: Una acción principal
- **WHEN** se cuentan los botones primarios de la primera pantalla de la portada
- **THEN** no hay más de uno

#### Scenario: Portada a 390 px
- **WHEN** se abre la portada a 390 px de ancho
- **THEN** todas las secciones se leen y se usan, y la página no se desplaza en horizontal

#### Scenario: Sin JavaScript
- **WHEN** se abre la portada con el JavaScript desactivado
- **THEN** se ven el titular, los títulos y los textos de cada sección, y los enlaces funcionan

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
La portada SHALL contar, paso a paso, al menos tres casos de un agente que consulta Regula: buscar un componente, leer una norma y preparar una subida de versión. Las respuestas SHALL salir de las herramientas del servidor al compilar la web, y SHALL poder verse tal cual. SHALL enseñar el comando para conectarlo.

#### Scenario: Respuesta al día
- **WHEN** cambia el texto de la norma que usa el ejemplo y se compila la web
- **THEN** la portada enseña el texto nuevo

#### Scenario: Ver la respuesta
- **WHEN** el usuario activa «Ver la respuesta tal cual»
- **THEN** ve el JSON que devuelve el servidor para esa consulta

## REMOVED Requirements

### Requirement: Reglas y temas en la portada
**Reason**: La portada nueva no cuenta las cinco reglas, y el claro y el oscuro se ven juntos en la sección de la marca.
**Migration**: Las normas siguen en `/standards/`.

### Requirement: Componentes vivos en la portada
**Reason**: Las tarjetas y el puntero de muestra se cambian por tres secciones que se pueden probar.
**Migration**: Los componentes siguen en `/components/`, con su ejemplo interactivo.

### Requirement: Portada en pantallas estrechas
**Reason**: Trataba de las tarjetas alrededor del titular, que ya no están.
**Migration**: El comportamiento en móvil pasa a «Portada» y a cada sección nueva.

### Requirement: Las tarjetas de la portada contienen su componente
**Reason**: Ya no hay tarjetas.
**Migration**: Ninguna.

### Requirement: El puntero de la portada pulsa lo que cambia
**Reason**: Ya no hay puntero de muestra.
**Migration**: Ninguna.

### Requirement: Las tarjetas de la portada no dejan huecos de sobra
**Reason**: Ya no hay tarjetas.
**Migration**: Ninguna.
