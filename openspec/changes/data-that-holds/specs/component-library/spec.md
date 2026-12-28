## ADDED Requirements

### Requirement: Ordenar por lo que se lee
Al ordenar por una columna con `type`, `Table` SHALL comparar lo que se lee en la celda, y las fechas por fecha. Las filas sin dato SHALL ir al final en los dos sentidos. `sortValue` SHALL mandar sobre lo anterior. La flecha SHALL apuntar hacia arriba de menor a mayor.

#### Scenario: Columna de personas
- **WHEN** se ordena una columna `avatar` con «Zoe» y «Ada»
- **THEN** sale primero «Ada», y al pulsar otra vez, «Zoe»

#### Scenario: Fechas
- **WHEN** se ordenan de menor a mayor el 28 de diciembre, el 2 de enero y el 5 de abril de 2026
- **THEN** salen enero, abril y diciembre

#### Scenario: Una fila sin dato
- **WHEN** una fila no tiene valor en la columna ordenada
- **THEN** es la última en los dos sentidos

### Requirement: Tabla con datos incompletos
Una celda con `type` y sin valor SHALL quedarse vacía sin romper la tabla. Sin filas, `Table` SHALL enseñar «Sin datos» o el contenido de `empty`.

#### Scenario: Falta la persona
- **WHEN** una fila no tiene valor en una columna `avatar`
- **THEN** la tabla se pinta y esa celda está vacía

#### Scenario: Sin filas
- **WHEN** `rows` está vacío
- **THEN** se lee «Sin datos» bajo la cabecera

### Requirement: Filtros en estrecho
En un móvil de 320 px, el valor de cada filtro de `FilterMenu` SHALL ocupar su propia línea. `FilterBar` no SHALL enseñar los botones «Filtros», «Limpiar todo» ni la lupa si la app no les da función.

#### Scenario: Menú abierto en el móvil
- **WHEN** se abre `FilterMenu` con un filtro a 320 px
- **THEN** el valor mide al menos 150 px de ancho y no se sale de la pantalla

#### Scenario: Barra sin funciones
- **WHEN** `FilterBar` recibe `activeFilters` sin `onClear` ni `onOpenFilters`
- **THEN** se ven los filtros, sin esos dos botones

### Requirement: El mes en un móvil
En estrecho, cada día del mes de `CalendarView` SHALL ser un botón con hasta tres puntos de color, que dice la fecha y cuántos eventos hay. Debajo SHALL salir la lista de eventos del día elegido, por hora.

#### Scenario: Tocar un día
- **WHEN** a 320 px se toca un día con cuatro eventos
- **THEN** debajo se leen los cuatro, con su hora y su título

#### Scenario: Día libre
- **WHEN** se toca un día sin eventos
- **THEN** la lista dice que no hay ninguno

### Requirement: Todos los eventos de un día
En el mes, los eventos de un día SHALL salir por hora, y «N más…» SHALL ser un botón que enseña todos los de ese día. En semana y día, un evento que pasa de medianoche SHALL seguir al día siguiente.

#### Scenario: Más de los que caben
- **WHEN** se pulsa «2 más…» en un día con cinco eventos
- **THEN** se abre una lista con los cinco

#### Scenario: Una cena larga
- **WHEN** un evento empieza a las 23:00 y dura tres horas
- **THEN** en la vista de semana ocupa también las dos primeras horas del día siguiente

### Requirement: Métrica sin cambios
`MetricCard` con `trend="flat"` SHALL enseñar el cambio sin color de subida ni de bajada y anunciarlo como «Sin cambios». Sin `trend`, un cambio cuyas cifras son todas cero SHALL tratarse igual. Un valor de `chart` que no es un número SHALL saltarse.

#### Scenario: Cero por ciento
- **WHEN** `change` es «0%» y no hay `trend`
- **THEN** no sale en verde ni se lee «Sube»

#### Scenario: Un hueco en la gráfica
- **WHEN** `chart` es `[1, NaN, 2]`
- **THEN** se dibuja la línea con los otros dos valores

### Requirement: Iniciales de una persona
Sin avatar propio, `Table`, `ActivityFeed` y `Message` SHALL enseñar en mayúsculas la primera letra de las dos primeras palabras del nombre, sin contar partículas como «de» o «la».

#### Scenario: Nombre y apellido
- **WHEN** el autor es «ada lovelace»
- **THEN** se ve «AL»

#### Scenario: Con partícula
- **WHEN** el autor es «Hipatia de Alejandría»
- **THEN** se ve «HA»

### Requirement: Datos largos en un móvil
A 320 px, los nombres, correos, archivos y etiquetas de `ActivityFeed`, la cabecera y las acciones de `Table`, la cabecera de `CalendarView` y las cifras de `MetricCard` no SHALL salirse de su contenedor.

#### Scenario: Correo largo
- **WHEN** un elemento de `ActivityFeed` lleva un correo de 70 letras a 320 px
- **THEN** se lee entero y la página no se desplaza a lo ancho
