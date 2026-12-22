# Spec Delta

## ADDED Requirements

### Requirement: Instalación
La web SHALL tener en `/start/install/` la instalación con Tailwind v4 en Next.js y Astro.

#### Scenario: Instalar en Astro
- **WHEN** se abre `/start/install/`
- **THEN** aparecen los pasos para Next.js y para Astro

### Requirement: Referencia en la página del área
La página de un área con referencia SHALL enseñarla después de sus normas, y el índice «En esta página» SHALL enlazarla.

#### Scenario: Explorador de tokens
- **WHEN** se abre `/standards/color/`
- **THEN** tras las normas aparece el explorador de tokens, y el índice lleva a él

## MODIFIED Requirements

### Requirement: Búsqueda y navegación
La web SHALL tener en la cabecera las secciones Empezar, Componentes, Stream, Iconos y Normas. SHALL tener también:
- una navegación lateral con filtro que enseña el árbol de la sección actual. En Componentes y Stream son los componentes agrupados por tipo; en Normas, el índice y las áreas;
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

#### Scenario: Árbol de la sección
- **WHEN** se abre la página de color
- **THEN** la navegación lateral enseña las áreas de Normas, con Color como actual, y no enseña los grupos de componentes

#### Scenario: Cabecera a 1024 px
- **WHEN** se abre cualquier página a 1024 px de ancho
- **THEN** las cinco secciones caben, la búsqueda es un botón de icono de 44 px a la vista y la página no se desplaza en horizontal

#### Scenario: Buscar una norma
- **WHEN** el usuario pulsa Ctrl+K y escribe "NAM-001" o "dominio inverso"
- **THEN** aparece la norma de los paquetes privados, y Enter lleva a su área con la norma a la vista

### Requirement: Rendimiento y accesibilidad de la web
Las páginas de la web SHALL pasar axe sin violaciones serias o críticas, SHALL obtener al menos 90 en accesibilidad en Lighthouse en móvil, SHALL tener un CLS de 0,1 o menos y SHALL mantenerse dentro de sus presupuestos de peso de HTML, CSS y JS. La puntuación de rendimiento de Lighthouse SHALL medirse y enseñarse, sin ser criterio de fallo en el CI.

#### Scenario: Auditoría en CI
- **WHEN** se ejecuta la auditoría sobre la portada, el índice de componentes, una página de normas y una de componente
- **THEN** las cuatro superan 90 en accesibilidad y tienen un CLS de 0,1 o menos, y el resumen enseña su puntuación de rendimiento

#### Scenario: Página fuera de presupuesto
- **WHEN** el HTML de una página pasa de su presupuesto
- **THEN** el CI falla y nombra la página

### Requirement: Portada
La portada SHALL presentar qué es Regula, llevar a la instalación como acción principal con el comando de Next.js y de Astro a la vista, abrir la búsqueda y enlazar a Normas, Componentes, Stream e Iconos con sus cifras reales, calculadas en el build. SHALL contar las cinco reglas como una historia por pasos sobre una pantalla de ejemplo hecha con componentes reales, que en móvil se recorre deslizando, y SHALL enseñar una pantalla de ejemplo en claro y en oscuro a la vez, con una línea que el usuario mueve entre los dos temas.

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

### Requirement: Navegación dentro de la página
Las páginas de normas y de componente SHALL mostrar migas de pan, un índice "En esta página" de sus secciones y enlaces a la página anterior y siguiente de su sección. El índice SHALL ser una lista de enlaces que marca la sección que se está leyendo. Las de componente SHALL enlazar además a componentes relacionados. En móvil, el índice no se muestra.

#### Scenario: Anterior y siguiente
- **WHEN** se abre la página de color
- **THEN** enlaza a contenido como anterior y a tipografía como siguiente

#### Scenario: Índice como enlaces
- **WHEN** se abre la página de `Button` y se baja hasta «Props»
- **THEN** el índice «En esta página» es una navegación con enlaces de ancla, sin pestañas, y «Props» lleva `aria-current="location"`

### Requirement: Reglas con ejemplos
Las normas de diseño y las páginas de componente SHALL enseñar sus reglas principales con pares de ejemplos hechos con componentes reales, uno que cumple la regla y otro que no, cada uno con su veredicto en texto («Esto sí», «Esto no», «En lugar de», «Mejor») y una frase.

#### Scenario: Una acción principal
- **WHEN** se abre la página de `Button`
- **THEN** «Cuándo usarlo» enseña un ejemplo con un primario y un secundario marcado «Esto sí» y otro con dos primarios marcado «Esto no», hechos con `Button`

#### Scenario: Contenido y tono
- **WHEN** se abre `/standards/content/`
- **THEN** el texto de un botón, de un error y de un estado vacío se enseña con el mismo componente con el texto malo y con el bueno

### Requirement: Cada norma en su página
Cada norma SHALL tener un ancla con su ID en minúsculas (`/standards/naming/#nam-001`). El nivel SHALL verse como texto («Debe», «Debería», «Puede») y no solo como color. Los ejemplos de código SHALL pintarse con `CodeSnippet` y los dibujados con componentes reales, sin interacción, con el veredicto («Esto sí», «Esto no») en texto.

#### Scenario: Enlace a una norma
- **WHEN** se abre `/standards/git/#git-001`
- **THEN** la página baja hasta la norma de Conventional Commits, que muestra su nivel, a qué se aplica, el porqué, los ejemplos y cómo se verifica

## REMOVED Requirements

### Requirement: Secciones de fundamentos
**Reason**: las normas de diseño pasan a ser áreas de Normas.
**Migration**: `/standards/<area>/`, sin redirecciones, porque Regula está en 0.x. La instalación sigue en `/start/install/`.

### Requirement: Fundamento de documentos y PDF
**Reason**: pasa a ser un área de Normas.
**Migration**: `/standards/print/`, con sus tamaños y su código en la referencia.
