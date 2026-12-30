## ADDED Requirements

### Requirement: Cada receta enseña su pantalla
Cada receta SHALL abrir con la pantalla de la que habla, hecha con componentes de Regula, que sigue el tema de la web y se adapta al ancho. SHALL tener un nombre accesible y SHALL NOT añadir paradas de tabulador.

#### Scenario: Abrir la receta del panel
- **WHEN** alguien abre la receta del panel en un móvil en oscuro
- **THEN** ve antes del texto un panel en oscuro, con la forma que tendría en ese móvil

### Requirement: Índice de normas con sus títulos
El índice de cada área de normas SHALL decir de qué va cada una, y no solo su código.

#### Scenario: Buscar una norma en su área
- **WHEN** alguien abre Composición en un ordenador
- **THEN** encuentra en el índice la norma sobre deshacer sin conocer su código

### Requirement: Iconos de línea sin nombre debajo
La galería de iconos de línea SHALL enseñar solo los dibujos. El nombre de cada uno SHALL salir al pasar el ratón, en su nombre accesible y en el panel del elegido.

#### Scenario: Iconos parecidos
- **WHEN** alguien pulsa `AlignHorizontalCentre02`
- **THEN** el panel enseña su nombre entero, listo para copiar

### Requirement: Páginas largas más cortas
El historial SHALL enseñar abiertas las tres últimas versiones y las demás, cerradas. Un enlace a una versión cerrada SHALL abrirla. En un móvil, la lista de componentes SHALL enseñar la imagen y el nombre de todos, sin su descripción.

#### Scenario: Enlace a una versión vieja
- **WHEN** alguien abre un enlace a la 0.17.0
- **THEN** esa versión aparece abierta y a la vista

#### Scenario: Componentes en un móvil
- **WHEN** alguien abre `/components/` en un móvil
- **THEN** ve la imagen de cada componente sin abrir nada

### Requirement: Un dato, una vez
Una ficha SHALL NOT repetir su categoría fuera de las migas, y la galería de iconos SHALL decir su total una sola vez por pestaña.

#### Scenario: Ficha de Button
- **WHEN** se abre la ficha de `Button`
- **THEN** «Acciones» sale en las migas y no en una etiqueta debajo del título
