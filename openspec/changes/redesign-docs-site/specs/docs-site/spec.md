# Spec Delta

## MODIFIED Requirements

### Requirement: La web sigue el propio sistema
La web SHALL construirse con los paquetes del propio monorepo y cumplir las reglas de la guía: textos en castellano de España con tuteo, sin emojis y una acción principal por vista. Su estructura (cabecera, navegación lateral, menú móvil, pie y búsqueda), las secciones de la portada y las piezas de cada página SHALL montarse con componentes de `@jotis-me/react`, sin rehacer a mano lo que ya hace un componente del paquete. La navegación lateral SHALL ser `SidebarNav` con submenús nativos: HTML del servidor que funciona sin JavaScript. Si a un componente le falta algo para la web, SHALL ampliarse el componente. La cabecera, el pie y el menú móvil SHALL mostrar el icono de app de Regula junto a «jotis.me» en minúsculas y en Bricolage Grotesque bold, con «Regula» al lado como nombre de la app. La cabecera SHALL ocupar todo el ancho de la ventana, con su marca alineada con la navegación lateral. El contenido y el pie SHALL medir como máximo el ancho del contenedor de la guía (`container-max-width-desktop`, 1280 px), centrados; la navegación lateral queda fuera de ese ancho, pegada al borde izquierdo.

#### Scenario: Cabecera
- **WHEN** se abre cualquier página
- **THEN** la cabecera muestra el icono de app de Regula (`Re`, tono `fuchsia`), «jotis.me» en Bricolage Grotesque bold en `text-primary` y «Regula» a su lado

#### Scenario: Marca en el pie y en el menú móvil
- **WHEN** se mira el pie de cualquier página, o se abre el menú a 390 px
- **THEN** la marca dice «jotis.me» en Bricolage Grotesque bold, igual que en la cabecera

#### Scenario: Paquetes reales en el código
- **WHEN** se revisa cualquier fragmento de código de la web
- **THEN** solo importa de `@jotis-me/react`, `@jotis-me/tokens`, `@jotis-me/assets`, `@untitledui/icons`, `@untitledui/file-icons` o `@untitledui/country-flags`, y ninguno importa de `@jotis-me/icons`

#### Scenario: Estructura con el paquete
- **WHEN** se inspecciona la cabecera, la navegación lateral, el menú móvil, el pie o la búsqueda de cualquier página
- **THEN** cada uno es un componente de `@jotis-me/react` (`HeaderNav`, `SidebarNav`, `Slideout`, `Footer` y `CommandMenu`, o el que lo sustituya en el catálogo)

#### Scenario: Navegación lateral sin JavaScript
- **WHEN** se abre una página de componente con el JavaScript desactivado
- **THEN** la navegación lateral se ve entera, sus grupos se abren y se cierran, y el grupo del componente actual está abierto

#### Scenario: Ancho del contenedor
- **WHEN** se abre una página de componente en una ventana de 1920 px
- **THEN** la navegación lateral queda pegada a la izquierda, la marca de la cabecera queda alineada con ella, y el contenido con su índice «En esta página» y el pie miden como máximo 1280 px

#### Scenario: Ventana estrecha
- **WHEN** se abre la misma página en una ventana de 1280 px
- **THEN** el contenido ocupa el ancho que deja la navegación lateral, sin desplazamiento horizontal de la página

### Requirement: Búsqueda y navegación
La web SHALL tener en la cabecera las secciones Empezar, Componentes, Iconos y Normas. Ningún tipo de componente SHALL tener sección propia: los del directo son grupos de Componentes. SHALL tener también:
- una navegación lateral con filtro que enseña el árbol de la sección actual. En Componentes son los componentes agrupados por tipo; en Normas, el índice y las áreas;
- una búsqueda global de páginas, tokens, iconos, componentes y normas, accesible con Ctrl+K / Cmd+K.

La portada, las páginas de iconos y la 404 no SHALL llevar navegación lateral.

#### Scenario: Atajo de búsqueda
- **WHEN** el usuario pulsa Ctrl+K y escribe "modal"
- **THEN** aparece la página del componente `Modal` en los resultados y Enter navega a ella

#### Scenario: Filtrar la navegación
- **WHEN** el usuario escribe "tabla" en el filtro de la navegación lateral
- **THEN** solo quedan los enlaces que coinciden, con su grupo abierto, entre ellos `Table`

#### Scenario: Grupo del componente actual
- **WHEN** se abre la página de `Button`
- **THEN** la navegación lateral tiene abierto el grupo Acciones con `Button` marcado como página actual

#### Scenario: Componente del directo
- **WHEN** se abre la página de `StreamAlert`
- **THEN** la sección actual de la cabecera es Componentes y la navegación lateral enseña todos los grupos de componentes, con el de `StreamAlert` abierto

#### Scenario: Árbol de la sección
- **WHEN** se abre la página de color
- **THEN** la navegación lateral enseña las áreas de Normas, con Color como actual, y no enseña los grupos de componentes

#### Scenario: Cabecera a 1024 px
- **WHEN** se abre cualquier página a 1024 px de ancho
- **THEN** las cuatro secciones caben, la búsqueda es un botón de icono de 44 px a la vista y la página no se desplaza en horizontal

#### Scenario: Buscar una norma
- **WHEN** el usuario pulsa Ctrl+K y escribe "NAM-001" o "dominio inverso"
- **THEN** aparece la norma de los paquetes privados, y Enter lleva a su área con la norma a la vista

### Requirement: Portada
La portada SHALL abrir con un titular centrado, sin antetítulo, una frase con las cifras reales de componentes, iconos y normas, calculadas en el build, y un campo de búsqueda como acción principal, que abre la búsqueda global. Debajo SHALL llevar a la instalación con el comando de Next.js y de Astro a la vista, y enlazar a Normas, Componentes e Iconos con sus cifras. SHALL contar las cinco reglas como una historia por pasos sobre una pantalla de ejemplo hecha con componentes reales, que en móvil se recorre deslizando, y SHALL enseñar una pantalla de ejemplo en claro y en oscuro a la vez, con una línea que el usuario mueve entre los dos temas. Ninguna sección de la portada SHALL llevar antetítulo.

#### Scenario: Cifras reales
- **WHEN** se abre la portada
- **THEN** el número de componentes, iconos y tokens que muestra coincide con el de los paquetes

#### Scenario: Historia de las reglas
- **WHEN** en la portada el usuario pulsa «Siguiente regla» dos veces desde el principio
- **THEN** la pantalla de ejemplo tiene aplicadas las dos primeras reglas, lo que cambió con la segunda está señalado y su paso se anuncia como actual

#### Scenario: Reglas en móvil
- **WHEN** se abre la portada a 390 px
- **THEN** las reglas son una tira que se desliza con el dedo, con un fotograma por paso, también con el JavaScript desactivado

#### Scenario: Claro y oscuro a la vez
- **WHEN** se abre la portada con la web en oscuro y el usuario mueve la línea de «Así se ve» al 30 % con el teclado
- **THEN** el 30 % izquierdo de la pantalla de ejemplo se ve en claro y el resto en oscuro

#### Scenario: Primera pantalla
- **WHEN** se abre la portada a 1440 por 900 px
- **THEN** el titular, la frase y el campo de búsqueda están centrados y a la vista sin desplazar, y encima del titular no hay ningún texto

#### Scenario: Sin antetítulos
- **WHEN** se recorre la portada entera
- **THEN** ningún título de sección lleva encima un texto pequeño que lo presente

#### Scenario: Buscar desde la portada
- **WHEN** el usuario pulsa el campo de búsqueda de la portada o una de las búsquedas frecuentes que hay debajo
- **THEN** se abre la búsqueda global, con el término ya escrito en el segundo caso

#### Scenario: Una acción principal
- **WHEN** se cuentan los botones primarios de la primera pantalla de la portada
- **THEN** no hay más de uno

## ADDED Requirements

### Requirement: Componentes vivos en la portada
Alrededor del titular de la portada SHALL haber al menos diez tarjetas con componentes reales de `@jotis-me/react`, desenfocadas, y al menos dos SHALL ser del directo. Un puntero de muestra SHALL ir de una a otra usando su componente, y la tarjeta en uso SHALL verse nítida mientras dura. Las tarjetas no SHALL desplazarse. Lo que hace el puntero SHALL NOT anunciarse a un lector de pantalla ni recibir el foco del teclado.

#### Scenario: El puntero usa un componente
- **WHEN** el puntero de muestra llega a la tarjeta del interruptor
- **THEN** la tarjeta se enfoca, el interruptor cambia de estado y, al irse el puntero, la tarjeta vuelve a desenfocarse

#### Scenario: Ratón del usuario
- **WHEN** el usuario pasa su ratón por encima de una tarjeta desenfocada
- **THEN** esa tarjeta se ve nítida mientras el ratón está encima

#### Scenario: Movimiento reducido
- **WHEN** se abre la portada con `prefers-reduced-motion: reduce`
- **THEN** no aparece el puntero de muestra y ningún componente cambia solo

#### Scenario: Teclado y lector de pantalla
- **WHEN** se recorre la portada con el tabulador o con un lector de pantalla
- **THEN** el foco pasa de la cabecera al campo de búsqueda sin entrar en ninguna tarjeta, y las tarjetas no se leen

#### Scenario: Sin JavaScript
- **WHEN** se abre la portada con el JavaScript desactivado
- **THEN** el titular, el campo de búsqueda y las tarjetas se ven, quietas, y los enlaces a las secciones funcionan

### Requirement: Portada en pantallas estrechas
Por debajo del ancho en el que las tarjetas caben alrededor del titular, la portada SHALL ponerlas debajo del campo de búsqueda, nítidas, en una columna que se desvanece al final, sin puntero de muestra. Los componentes SHALL seguir cambiando solos, salvo con movimiento reducido. El código de las tarjetas que no se ven SHALL NOT descargarse.

#### Scenario: Portada a 390 px
- **WHEN** se abre la portada a 390 px de ancho
- **THEN** el titular y el campo de búsqueda van arriba, las tarjetas debajo en una columna, no hay puntero y la página no se desplaza en horizontal

#### Scenario: Campo de búsqueda en un móvil
- **WHEN** se toca el campo de búsqueda de la portada en un móvil
- **THEN** se abre la búsqueda global y la página no se amplía
