# docs-site Specification

## Purpose
regula.jotis.me es la referencia pública del sistema de diseño de la suite jotis.me: reúne las reglas de la guía y la documentación viva de tokens, iconos y componentes, para que quien diseñe o programe una app la consulte en un solo sitio.

## Requirements

### Requirement: Tokens mostrados desde la fuente
Las páginas de color, tipografía, espaciado, radios y sombras SHALL generarse a partir de los tokens del paquete publicado y mostrar para cada token nombre, muestra, valor claro, valor oscuro, utilidad de Tailwind y nota de uso.

#### Scenario: Token nuevo
- **WHEN** se añade un token al paquete y se reconstruye la web
- **THEN** aparece en su página sin editar la web

#### Scenario: Copiar utilidad
- **WHEN** el usuario pulsa sobre el nombre de un token
- **THEN** se copia la utilidad (`bg-brand-solid`) al portapapeles y se confirma con un aviso breve

### Requirement: Página por componente
La web SHALL tener una página por cada componente con: descripción, su ficha repartida en "Úsalo así", "Evita", "Detalles" y "Accesibilidad" (sin reescribir su texto), su ejemplo interactivo (requisito «Playground de componente»), tabla de props generada de sus tipos, fragmento de código para Next.js y para Astro, y lo que amplía o difiere de la guía. La página no SHALL tener una galería fija de variantes y estados: lo que antes enseñaba esa galería se alcanza desde el ejemplo interactivo.

#### Scenario: Página de Button
- **WHEN** se abre la página de `Button`
- **THEN** desde su ejemplo interactivo se pueden ver las cinco jerarquías y los cinco tamaños funcionando, y la página muestra la regla de una sola acción primaria y la tabla de props con `hierarchy`, `size`, `destructive`, `iconOnly`, `loading` y `href`

#### Scenario: Sin galería de variantes
- **WHEN** se abre la página de cualquier componente
- **THEN** no tiene la sección «Variantes y estados» ni la entrada correspondiente en «En esta página», y el ejemplo interactivo es la primera sección tras la cabecera

#### Scenario: Fragmento de Astro
- **WHEN** se abre la pestaña Astro del ejemplo de un componente interactivo
- **THEN** el código incluye la importación del paquete y la directiva `client:*` necesaria

### Requirement: Ficha única de cada componente
La ficha de cada componente SHALL vivir en el repo junto a su página y SHALL ser la misma que se publica en el artefacto generado.

#### Scenario: Ficha repartida sin reescribir
- **WHEN** se abre la página de un componente cuya ficha tiene un párrafo "Evita"
- **THEN** ese párrafo aparece en la sección "Evita" con el texto de la ficha sin cambios

#### Scenario: Misma ficha en el artefacto
- **WHEN** se compara la ficha de un componente en su página con su `README.md` en el artefacto generado
- **THEN** tienen el mismo texto

### Requirement: Atributos nativos de un componente
Si el componente reenvía atributos nativos a un elemento HTML, la página SHALL decirlo bajo la tabla de props, con una línea por elemento: el elemento, los atributos propios de ese elemento que acepta el tipo del componente y la mención en bloque de los globales de HTML, `aria-*` y los eventos. Los atributos SHALL salir de los tipos del componente, como la tabla: no se listan los que el componente quita ni los que declara él mismo. Si no reenvía ninguno, no SHALL haber línea.

#### Scenario: Atributos reenviados de Button
- **WHEN** se abre la página de `Button`
- **THEN** bajo la tabla de props hay una línea para `<button>` que incluye `type` y otra para `<a>` que incluye `target`, y las dos mencionan los atributos globales, `aria-*` y los eventos

#### Scenario: Atributo quitado
- **WHEN** se abre la página de `Checkbox`, cuyo tipo quita `type` y `size` de los atributos de `<input>`
- **THEN** la línea de `<input>` no incluye `type` ni `size`

#### Scenario: Sin atributos reenviados
- **WHEN** se abre la página de un componente cuyo tipo no hereda atributos de HTML, como `Avatar`
- **THEN** bajo la tabla de props no hay línea de atributos reenviados

### Requirement: Galería de iconos
La web SHALL mostrar los iconos de `@untitledui/icons`, las banderas de `@untitledui/country-flags`, los tipos de `@untitledui/file-icons` y los logos de terceros, pagos y cursores de `@jotis-me/assets`, cada set en su URL y unidos por una navegación común. Cada galería SHALL tener buscador por nombre y tamaño de vista previa en una sola fila. Cada galería SHALL cargar solo los dibujos que están a la vista y quedar dentro del límite de JavaScript de su página.

#### Scenario: Buscar un icono
- **WHEN** el usuario escribe "cal" en el buscador de iconos
- **THEN** solo se muestran los iconos cuyo nombre contiene "cal"

#### Scenario: Galería larga
- **WHEN** se abre la galería de iconos
- **THEN** se ven los primeros con el recuento total, calculado del paquete, y un botón «Mostrar más» que añade más, sin pedir los dibujos de los que no están a la vista, y el buscador recorre todos

#### Scenario: Filtrar por categoría
- **WHEN** el usuario elige la categoría «Tiempo» en la galería de iconos
- **THEN** solo quedan los iconos de esa categoría y el recuento dice cuántos son del total

#### Scenario: Cambiar de set
- **WHEN** desde `/icons/` el usuario pulsa «Banderas» en la navegación de sets
- **THEN** se abre `/icons/flags/`, y la navegación marca Banderas como página actual

### Requirement: Panel del icono elegido
Al elegir un icono o recurso, su galería SHALL mostrar un panel que lo enseña en varios tamaños y permite copiar su nombre y su uso en React con la importación del paquete del que sale, y, en los sets de `@jotis-me/assets`, su importación SVG y el SVG en bruto; en escritorio, el panel SHALL quedar fijo junto a la rejilla, y en móvil SHALL abrirse como hoja inferior.

#### Scenario: Elegir un icono
- **WHEN** el usuario pulsa el icono `Calendar`
- **THEN** el panel muestra `Calendar` y su código lo importa de `@untitledui/icons`

#### Scenario: Icono fuera del núcleo
- **WHEN** el usuario elige un icono que no usa ningún componente del sistema, como `Rocket02`
- **THEN** el código del panel importa su componente de `@untitledui/icons`, igual que para cualquier otro icono

#### Scenario: Elegir un logo
- **WHEN** el usuario busca "github" y pulsa el logo de GitHub del set social
- **THEN** el panel muestra sus variantes en color y en gris y su código importa ese logo de `@jotis-me/assets/logos`

#### Scenario: Elegir una bandera
- **WHEN** el usuario busca "es" o "españa" en la galería de banderas y pulsa la bandera de España
- **THEN** el panel enseña la bandera en círculo en varios tamaños y su código importa `FlagEs` de `@untitledui/country-flags`

#### Scenario: Elegir un icono de archivo
- **WHEN** el usuario pulsa el tipo `pdf` en la galería de archivos
- **THEN** el panel enseña sus variantes `default`, `gray` y `solid` y su código usa `FileIcon` de `@untitledui/file-icons`

#### Scenario: Panel en móvil
- **WHEN** a 390 px el usuario pulsa un icono y después Escape
- **THEN** el panel se abre como hoja inferior con el foco dentro, y al cerrarse el foco vuelve al icono

### Requirement: Tema claro y oscuro
La web SHALL ofrecer en la cabecera, en todos los anchos, un selector de tema con tres opciones: Sistema, Claro y Oscuro. Claro y Oscuro aplican o quitan `dark-mode` en toda la página y se recuerdan entre visitas; Sistema borra la elección guardada y sigue la preferencia del sistema, también si cambia con la página abierta. La primera vez la web SHALL usar la del sistema, sin parpadeo del tema equivocado al cargar.

#### Scenario: Recordar tema
- **WHEN** el usuario elige oscuro y recarga la página
- **THEN** la página carga directamente en oscuro

#### Scenario: Volver al sistema
- **WHEN** el usuario elige "Sistema" en la cabecera a 390 px, con el sistema en oscuro
- **THEN** la página pasa a oscuro y deja de recordar una elección propia

#### Scenario: Volver al sistema en escritorio
- **WHEN** en escritorio, con oscuro elegido y el sistema en claro, el usuario abre el selector de la cabecera y elige "Sistema"
- **THEN** la página pasa a claro, deja de recordar una elección propia y, si el sistema cambia a oscuro sin recargar, la página pasa a oscuro

#### Scenario: El selector dice lo elegido
- **WHEN** el usuario abre el selector de la cabecera
- **THEN** ve Sistema, Claro y Oscuro con la opción actual marcada, y el botón que lo abre muestra el icono y el nombre de esa opción (pantalla y «Sistema», sol y «Claro», luna y «Oscuro») desde la primera pintura, y tiene un nombre accesible que dice el tema elegido

#### Scenario: Mismo estado en los dos selectores
- **WHEN** el usuario elige "Claro" en la cabecera de escritorio y después estrecha la ventana a 390px
- **THEN** el selector de la barra móvil tiene "Claro" elegido

### Requirement: La web sigue el propio sistema
La web SHALL construirse con los paquetes del propio monorepo y cumplir las reglas de la guía: textos en castellano de España con tuteo, sin emojis y una acción principal por vista.

#### Scenario: Paquetes reales en el código
- **WHEN** se revisa cualquier fragmento de código de la web
- **THEN** solo importa de `@jotis-me/react`, `@jotis-me/tokens`, `@jotis-me/assets`, `@untitledui/icons`, `@untitledui/file-icons` o `@untitledui/country-flags`, y ninguno importa de `@jotis-me/icons`

### Requirement: Estructura con componentes del paquete
La estructura de la web (cabecera, navegación lateral, menú móvil, pie y búsqueda), las secciones de la portada y las piezas de cada página SHALL montarse con componentes de `@jotis-me/react`, sin rehacer a mano lo que ya hace un componente del paquete. La navegación lateral SHALL ser `SidebarNav` con submenús nativos: HTML del servidor que funciona sin JavaScript. Si a un componente le falta algo para la web, SHALL ampliarse el componente.

#### Scenario: Estructura con el paquete
- **WHEN** se inspecciona la cabecera, la navegación lateral, el menú móvil, el pie o la búsqueda de cualquier página
- **THEN** cada uno es un componente de `@jotis-me/react` (`HeaderNav`, `SidebarNav`, `Slideout`, `Footer` y `CommandMenu`, o el que lo sustituya en el catálogo)

#### Scenario: Navegación lateral sin JavaScript
- **WHEN** se abre una página de componente con el JavaScript desactivado
- **THEN** la navegación lateral se ve entera, sus grupos se abren y se cierran, y el grupo del componente actual está abierto

### Requirement: Marca de la web
La cabecera, el pie y el menú móvil SHALL mostrar el icono de app de Regula junto a «jotis.me» en minúsculas y en Bricolage Grotesque bold; solo el pie SHALL llevar «Regula» al lado como nombre de la app.

#### Scenario: Cabecera
- **WHEN** se abre cualquier página
- **THEN** la cabecera muestra el icono de app de Regula (`Re`, tono `fuchsia`) y «jotis.me» en Bricolage Grotesque bold en `text-primary`, sin «Regula» al lado

#### Scenario: Marca en el pie y en el menú móvil
- **WHEN** se mira el pie de cualquier página, o se abre el menú a 390 px
- **THEN** la marca dice «jotis.me» en Bricolage Grotesque bold, igual que en la cabecera

### Requirement: Anchos de la web
La cabecera SHALL ocupar todo el ancho de la ventana, con su marca alineada con la navegación lateral. El contenido y el pie SHALL medir como máximo el ancho del contenedor de la guía (`container-max-width-desktop`, 1280 px), centrados; la navegación lateral queda fuera de ese ancho, pegada al borde izquierdo.

#### Scenario: Ancho del contenedor
- **WHEN** se abre una página de componente en una ventana de 1920 px
- **THEN** la navegación lateral queda pegada a la izquierda, la marca de la cabecera queda alineada con ella, y el contenido con su índice «En esta página» y el pie miden como máximo 1280 px

#### Scenario: Ventana estrecha
- **WHEN** se abre la misma página en una ventana de 1280 px
- **THEN** el contenido ocupa el ancho que deja la navegación lateral, sin desplazamiento horizontal de la página

### Requirement: Búsqueda y navegación
La web SHALL tener en la cabecera las secciones Empezar, Componentes, Iconos y Normas. Ningún tipo de componente SHALL tener sección propia: los del directo son grupos de Componentes. SHALL tener también una búsqueda global de páginas, tokens, iconos, componentes y normas, accesible con Ctrl+K / Cmd+K.

#### Scenario: Atajo de búsqueda
- **WHEN** el usuario pulsa Ctrl+K y escribe "modal"
- **THEN** aparece la página del componente `Modal` en los resultados y Enter navega a ella

#### Scenario: Componente del directo
- **WHEN** se abre la página de `StreamAlert`
- **THEN** la sección actual de la cabecera es Componentes y la navegación lateral enseña todos los grupos de componentes, con el de `StreamAlert` abierto

#### Scenario: Cabecera a 1024 px
- **WHEN** se abre cualquier página a 1024 px de ancho
- **THEN** las cuatro secciones caben, la búsqueda es un botón de icono de 44 px a la vista y la página no se desplaza en horizontal

#### Scenario: Buscar una norma
- **WHEN** el usuario pulsa Ctrl+K y escribe "NAM-001" o "dominio inverso"
- **THEN** aparece la norma de los paquetes privados, y Enter lleva a su área con la norma a la vista

### Requirement: Navegación lateral
La web SHALL tener una navegación lateral con filtro que enseña el árbol de la sección actual. En Componentes son los componentes agrupados por tipo; en Normas, el índice y las áreas. La portada, las páginas de iconos y la 404 no SHALL llevar navegación lateral.

#### Scenario: Filtrar la navegación
- **WHEN** el usuario escribe "tabla" en el filtro de la navegación lateral
- **THEN** solo quedan los enlaces que coinciden, con su grupo abierto, entre ellos `Table`

#### Scenario: Grupo del componente actual
- **WHEN** se abre la página de `Button`
- **THEN** la navegación lateral tiene abierto el grupo Acciones con `Button` marcado como página actual

#### Scenario: Árbol de la sección
- **WHEN** se abre la página de color
- **THEN** la navegación lateral enseña las áreas de Normas, con Color como actual, y no enseña los grupos de componentes

### Requirement: Publicación en regula.jotis.me
La web SHALL servirse en `https://regula.jotis.me` con HTTPS. Todas sus páginas SHALL prerenderizarse en el build; solo `/mcp` SHALL correr en servidor. La web SHALL indicar en el pie la versión de los paquetes que documenta, con un enlace al historial de cambios.

#### Scenario: Versión documentada
- **WHEN** se publica una versión nueva de los paquetes
- **THEN** tras el despliegue el pie de la web muestra ese número de versión

#### Scenario: Solo el MCP en servidor
- **WHEN** se construye la web
- **THEN** todas las páginas y los JSON salen como ficheros estáticos y `/mcp` es la única ruta en servidor

### Requirement: Rendimiento y accesibilidad de la web
Las páginas de la web SHALL pasar axe sin violaciones serias o críticas, SHALL obtener al menos 90 en accesibilidad en Lighthouse en móvil, SHALL tener un CLS de 0,1 o menos y SHALL mantenerse dentro de sus presupuestos de peso de HTML, CSS y JS. La puntuación de rendimiento de Lighthouse SHALL medirse y enseñarse, sin ser criterio de fallo en el CI.

#### Scenario: Auditoría en CI
- **WHEN** se ejecuta la auditoría sobre la portada, el índice de componentes, una página de normas y una de componente
- **THEN** las cuatro superan 90 en accesibilidad y tienen un CLS de 0,1 o menos, y el resumen enseña su puntuación de rendimiento

#### Scenario: Página fuera de presupuesto
- **WHEN** el HTML de una página pasa de su presupuesto
- **THEN** el CI falla y nombra la página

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

### Requirement: Playground de componente
La página de cada componente del catálogo SHALL ofrecer un ejemplo interactivo que pinta el componente real y su código para Next.js y Astro, actualizados al momento con cada cambio. En escritorio, el lienzo y el código SHALL ir a la izquierda y los controles a la derecha, con desplazamiento propio, de modo que el lienzo no salga de la vista al recorrer los controles.

#### Scenario: Cambiar una prop
- **WHEN** en el ejemplo interactivo de `Button` se elige `secondary` en `hierarchy`
- **THEN** el botón del ejemplo pasa a secundario y el código muestra `hierarchy="secondary"`

#### Scenario: Todos los componentes
- **WHEN** se abre la página de cualquiera de los componentes del catálogo, incluidos los de Stream
- **THEN** tiene ejemplo interactivo con al menos un control

#### Scenario: En móvil
- **WHEN** se abre el ejemplo de `Input` a 390 px y se recorren sus controles
- **THEN** el componente sigue a la vista arriba, los grupos van en una columna y «Copiar código» queda a mano en una barra inferior

#### Scenario: Código copiable
- **WHEN** el usuario copia el código del ejemplo interactivo
- **THEN** el texto copiado es JSX válido que importa de `@jotis-me/react` y, si usa iconos, de `@untitledui/icons`

#### Scenario: Con teclado
- **WHEN** el usuario recorre los controles con Tab y cambia uno con el teclado
- **THEN** todos los controles activos reciben el foco, los desactivados se anuncian con su motivo y el ejemplo se actualiza

### Requirement: Controles del playground
El ejemplo interactivo SHALL tener un control para cada prop que cambia lo que se ve, estados incluidos (`disabled`, `error`, `loading`): un selector, un interruptor, un campo numérico con sus límites, un selector de icono o, si recibe contenido (nodos, listas u objetos), un selector de valores preparados. Una prop que no cambia nada a la vista, como un nombre para lectores de pantalla, MUST NOT tener control, y tampoco las controladas, de callback o internas.

#### Scenario: Prop numérica
- **WHEN** en el ejemplo de `ProgressBar` se escribe 75 en `value`
- **THEN** la barra se pinta al 75 % y el código muestra `value={75}`

#### Scenario: Elegir un icono
- **WHEN** en el ejemplo de `Button` se elige el icono `Plus` en `iconLeading`
- **THEN** el botón muestra ese icono y el código muestra `iconLeading={Plus}` con `import { Plus } from "@untitledui/icons"`

#### Scenario: Contenido preparado
- **WHEN** en el ejemplo de `Badge` se elige un avatar en `avatar`
- **THEN** la insignia lo muestra y el código incluye el JSX equivalente

#### Scenario: Estado
- **WHEN** en el ejemplo de `Input` se activa `disabled`
- **THEN** el campo se pinta deshabilitado y el código muestra `disabled`

#### Scenario: Prop que no se ve
- **WHEN** se abre el ejemplo de `ActivityGauge`
- **THEN** no hay control de `aria-label`, y la tabla de props sí lo tiene

#### Scenario: Pieza opcional
- **WHEN** en el ejemplo de `HeaderNav` se elige un buscador en `search`
- **THEN** la cabecera lo enseña y el código lo incluye

### Requirement: Grupos de controles del playground
Los controles SHALL ir en grupos plegables, con el primero abierto, y SHALL haber un filtro por nombre de prop cuando hay más de doce controles.

#### Scenario: Muchas props
- **WHEN** se abre el ejemplo de `Input`, que tiene más de doce controles, y se escribe «label» en el filtro
- **THEN** solo quedan los controles cuyo nombre contiene «label», con sus grupos abiertos

### Requirement: Atajos del playground
El ejemplo interactivo SHALL ofrecer atajos solo para casos reales que juntan dos o más props, en un único desplegable, nunca como fila de botones. Sin ninguno, MUST NOT haber desplegable. Un atajo pone esas props de una vez, sobre los valores por defecto, y queda elegido mientras no cambien. Todo lo que pone SHALL poder alcanzarse también con los controles, igual que cada tipo del Figma.

#### Scenario: Atajo de un tipo del Figma
- **WHEN** un tipo del Figma de `Input` cambia una sola prop
- **THEN** no tiene atajo y se alcanza con el control de esa prop

#### Scenario: Atajo de un caso real
- **WHEN** en el ejemplo de `HeaderNav` se elige el atajo de una cabecera con menús y tarjeta destacada
- **THEN** se ve ese menú abierto, los controles reflejan las props que puso y el desplegable lo muestra elegido

#### Scenario: Atajo que repite un control
- **WHEN** alguien añade un atajo que cambia una sola prop
- **THEN** un test falla y dice cuál

#### Scenario: Componente sin atajos
- **WHEN** se abre el ejemplo de un componente sin ningún caso que junte varias props
- **THEN** no hay desplegable de atajos

### Requirement: Cambios a la vista en el playground
Cada control con un valor distinto del de por defecto SHALL marcarse con texto, no solo con color, y SHALL poder restablecerse solo; cada grupo SHALL decir cuántos cambios tiene; y SHALL haber una lista de las props cambiadas y una acción que restablece todas.

#### Scenario: Ver lo cambiado
- **WHEN** en el ejemplo de `Input` se cambian `size` e `icon`
- **THEN** las dos filas dicen «Cambiado» con un «Restablecer», sus grupos dicen cuántas props tienen cambiadas, la lista de cambios tiene las dos y el código marca sus líneas

#### Scenario: Restablecer
- **WHEN** se quita de la lista de cambios la etiqueta de `size`
- **THEN** `size` vuelve a su valor por defecto, su fila deja de decir «Cambiado» y el código deja de incluirla

### Requirement: Reglas de incompatibilidad del playground
Cada control que no aplica con los valores actuales de otros SHALL aparecer desactivado, con el motivo visible y anunciado a los lectores de pantalla, y su prop no SHALL pasarse al componente ni aparecer en el código.

#### Scenario: Prop incompatible
- **WHEN** en el ejemplo de `Button` se activa `iconOnly`
- **THEN** el control `iconTrailing` queda desactivado con su motivo, el botón no lo recibe y el código no lo incluye; al desactivar `iconOnly`, el control vuelve con su valor anterior

#### Scenario: Reglas comprobadas
- **WHEN** una regla de incompatibilidad nombra una prop o un valor que el componente no tiene
- **THEN** los tests de la web fallan diciendo qué componente y qué regla

### Requirement: Navegación dentro de la página
Las páginas de normas y de componente SHALL mostrar migas de pan, un índice "En esta página" de sus secciones y enlaces a la página anterior y siguiente de su sección. El índice SHALL ser una lista de enlaces que marca la sección que se está leyendo. Las de componente SHALL enlazar además a componentes relacionados. En móvil, el índice no se muestra.

#### Scenario: Anterior y siguiente
- **WHEN** se abre la página de color
- **THEN** enlaza a contenido como anterior y a tipografía como siguiente

#### Scenario: Índice como enlaces
- **WHEN** se abre la página de `Button` y se baja hasta «Props»
- **THEN** el índice «En esta página» es una navegación con enlaces de ancla, sin pestañas, y «Props» lleva `aria-current="location"`

### Requirement: Índice de componentes
La web SHALL tener en `/components/` un índice de todos los componentes del catálogo agrupados por tipo, con su descripción, incluidos los de Stream. Arriba SHALL tener un buscador que encuentra un componente por su nombre, su descripción o lo que hace, y un mapa de los grupos, cada uno con una frase de para qué sirve y un badge con cuántos componentes tiene. El mapa SHALL ser la única forma de ir a un grupo desde el contenido de la página.

#### Scenario: Todos en el índice
- **WHEN** se abre `/components/`
- **THEN** aparecen todos los componentes que exporta `@jotis-me/react`, cada uno enlazado a su página, y ninguno más

#### Scenario: Buscar por lo que hace
- **WHEN** el usuario escribe «fecha» en el buscador del índice
- **THEN** quedan `DatePicker` y `CalendarView`, aunque su nombre no contenga «fecha»

#### Scenario: Mapa de grupos
- **WHEN** se abre `/components/`
- **THEN** antes de las cards hay un enlace por cada uno de los 13 grupos, con su frase y su recuento, que lleva al grupo

### Requirement: Historial de cambios
La web SHALL tener en `/changelog/` el historial de versiones de los paquetes, generado de sus CHANGELOG en el build. El texto de cada entrada SHALL pintarse con su formato: párrafos, listas a cualquier profundidad (también las que van dentro de una entrada o empiezan en su primera línea), tablas, negrita, también con código dentro, y código en línea. MUST NOT quedar a la vista guiones, barras ni asteriscos del Markdown.

#### Scenario: Versión publicada
- **WHEN** se publica una versión con una entrada en el CHANGELOG
- **THEN** tras el despliegue `/changelog/` muestra esa versión con su entrada

#### Scenario: Entrada con listas
- **WHEN** se abre `/changelog/` y se mira la entrada de la 0.4.0, que lista los componentes nuevos y después las variantes
- **THEN** cada lista se pinta como una lista con un elemento por línea, sin los guiones del Markdown, y el texto de entre las dos listas como un párrafo

#### Scenario: Sublistas
- **WHEN** se mira la entrada de la 0.9.0, cuyo elemento `ChatBox` lleva su propia lista
- **THEN** esa lista se pinta dentro de su elemento, sin guiones sueltos

#### Scenario: Negrita con código
- **WHEN** una entrada dice «**Cambio que rompe: `Select`.**»
- **THEN** se pinta en negrita, con `Select` como código, y sin asteriscos

#### Scenario: Subidas de dependencias
- **WHEN** el CHANGELOG de `@jotis-me/react` anota `- @jotis-me/tokens@0.9.0` en «Patch Changes»
- **THEN** `/changelog/` no lo enseña como un arreglo

#### Scenario: Tabla
- **WHEN** se mira la entrada de la 0.8.0, con su tabla «Antes (`0.7`)» y «Ahora»
- **THEN** se pinta como una tabla con su cabecera y una fila por cambio, y si no cabe se desplaza dentro de su caja, no la página

### Requirement: Lienzos a tamaño real
Los componentes de tamaño fijo (`StreamScene` y `ChannelBanner`) SHALL tener una página `/components/<slug>/full/` que los muestra a su tamaño de Twitch, sin escalar, enlazada desde su página.

#### Scenario: Escena a tamaño real
- **WHEN** se abre `/components/stream-scene/full/`
- **THEN** la escena mide 1920×1080 px

### Requirement: Menú móvil
En pantallas estrechas la web SHALL sustituir la navegación lateral y las secciones de la cabecera por el menú móvil de `HeaderNav`, con las cuatro secciones y lo que cada una lleva en su lateral. El menú SHALL atrapar el foco y cerrarse con Escape. La búsqueda y el tema SHALL estar solo en la barra. En el escritorio, la cabecera no SHALL cargar más JavaScript por ello.

#### Scenario: Abrir y cerrar
- **WHEN** a 390px de ancho se abre el menú y se pulsa Escape
- **THEN** el menú se cierra y el foco vuelve al botón que lo abrió

#### Scenario: Llegar al historial de cambios
- **WHEN** a 390 px, en la página de `Button`, se abre el menú, se pulsa «Empezar» y después «Historial de cambios»
- **THEN** se abre `/changelog/`

#### Scenario: Llegar a un componente
- **WHEN** a 390 px, en la portada, se abre el menú y se despliegan «Componentes» y «Acciones»
- **THEN** `Button` es un enlace a su página

### Requirement: Vista previa decorativa
La vista previa de una card SHALL ser decorativa: no SHALL recibir foco ni clics, no SHALL aparecer en el árbol de accesibilidad y no SHALL cambiar el nombre accesible de la card.

#### Scenario: Tab no entra en la vista previa
- **WHEN** el usuario recorre `/components/` con Tab
- **THEN** el foco pasa de una card a la siguiente sin detenerse en ningún botón, campo o enlace de las vistas previas

#### Scenario: Nombre de la card
- **WHEN** un lector de pantalla llega a la card de `ButtonGroup`
- **THEN** la anuncia como un enlace con el nombre del componente y su descripción, sin texto de la vista previa

#### Scenario: Clic en la vista previa
- **WHEN** el usuario hace clic sobre un botón dibujado en la vista previa
- **THEN** se abre la página del componente, igual que con un clic en cualquier otra parte de la card

### Requirement: Build sin capturas
El build de la web SHALL funcionar sin leer las capturas aprobadas de la paridad visual, que SHALL seguir siendo la referencia de los tests visuales, y SHALL terminar también cuando a un componente le falta la captura de su card: esa card SHALL mostrar el fondo de cuadros vacío.

#### Scenario: Componente nuevo sin captura
- **WHEN** se añade un componente al catálogo con su ficha, su ejemplo y su muestra, todavía sin sus capturas, y se construye la web
- **THEN** el build termina sin errores y su card muestra el fondo de cuadros vacío; los tests de catálogo siguen fallando por las capturas que faltan

### Requirement: JavaScript solo de lo que se usa
Cada página de la web SHALL descargar solo el código de los componentes que usan sus islas, y el JavaScript de cada página SHALL quedar dentro de un límite guardado en el repo y comprobado en CI. Subir un límite SHALL ser un cambio explícito de ese fichero. En las páginas de componente, el ejemplo interactivo SHALL cargar solo el componente de la página y los que necesiten sus controles y valores preparados.

#### Scenario: Componentes que la página no usa
- **WHEN** se abre `/` o `/components/`
- **THEN** ninguno de los archivos JavaScript que descarga contiene el código de componentes que ninguna de sus islas usa, como `Carousel`, `CalendarView`, `ColorPicker` o `StreamScene`

#### Scenario: Página de un componente
- **WHEN** se abre `/components/button/`
- **THEN** ninguno de los archivos JavaScript que descarga contiene el código de `CalendarView`, `ColorPicker`, `Carousel` o `StreamScene`

#### Scenario: Página que se pasa del límite
- **WHEN** un cambio hace que el JavaScript de `/` supere su límite
- **THEN** el paso de CI que mide el JavaScript falla y dice qué página, cuánto pesa y cuál es su límite

#### Scenario: Componente nuevo en el paquete
- **WHEN** se añade al paquete un componente que no usa ninguna isla de `/`
- **THEN** el JavaScript que descarga `/` no cambia

### Requirement: Composiciones de ejemplo
La web SHALL montar cada tipo del Figma de `Modal` (los 51), de `Slide out menu` (los 23) y el `Color picker modal` como composición de ejemplo hecha solo con componentes de Regula, en una página de composiciones de su componente, con su código copiable y su captura aprobada. Estas composiciones no se exportan del paquete.

#### Scenario: Modal de invitar usuarios
- **WHEN** el usuario abre la composición «Invitar usuarios» de la página de composiciones de Modal
- **THEN** ve el modal del Figma funcionando y su código solo importa componentes de `@jotis-me/react`

#### Scenario: Lista completa
- **WHEN** se comparan las composiciones de Modal y de Slideout con los tipos de sus conjuntos del Figma
- **THEN** cada tipo tiene su composición, sin que falte ninguno

### Requirement: Captura de muestra en las cards del índice
Cada card de `/components/` SHALL mostrar una imagen WebP de una muestra del componente tipo *showcase*: su forma más característica, bien compuesta y legible, sin obligación de ser una representación 1:1 de sus variantes ni de su tamaño real. La imagen SHALL corresponder al tema de la página (clara u oscura) y cambiar con él sin recargar; los componentes de Stream SHALL ir siempre en oscuro. La card no SHALL pintar el componente en vivo.

#### Scenario: Card con captura
- **WHEN** se abre `/components/` y se mira la card de `ButtonGroup`
- **THEN** su vista previa es una imagen WebP con el grupo de botones entero y sin deformar, no el componente montado en la página

#### Scenario: Solo lo principal
- **WHEN** se mira la card de `Button`
- **THEN** la captura enseña una composición con lo característico del botón, no todas sus jerarquías y tamaños

#### Scenario: Sigue el tema
- **WHEN** se cambia la web a oscuro
- **THEN** las cards de los componentes de aplicación muestran su captura oscura sin recargar, y las de Stream siguen en oscuro en los dos temas

#### Scenario: Solo se descarga lo que se ve
- **WHEN** se carga `/components/` en claro
- **THEN** el navegador no descarga las capturas oscuras ni las de las cards que aún no han entrado en pantalla, y cada imagen reserva su hueco para que la página no salte al cargarla

#### Scenario: Nítida en pantallas densas
- **WHEN** se mira una card en una pantalla con densidad 2×
- **THEN** el texto de la captura se lee nítido

### Requirement: Capturas regenerables y completas
Las capturas de las cards SHALL guardarse en el repo, optimizadas, y SHALL poder regenerarse con un comando para todo el catálogo o para los componentes que se le indiquen. Los tests de la web SHALL fallar si a un componente del catálogo le falta alguna de sus capturas o si una captura supera el peso máximo fijado en el repo.

#### Scenario: Regenerar una
- **WHEN** se ejecuta el comando de capturas con `Button`
- **THEN** se reescriben solo las capturas clara y oscura de `Button`

#### Scenario: Falta una captura
- **WHEN** un componente del catálogo no tiene su captura clara o la oscura (los de Stream, solo la oscura)
- **THEN** los tests de la web fallan diciendo qué componente y qué tema

#### Scenario: Captura pesada
- **WHEN** una captura pesa más que el máximo por imagen, o el conjunto más que el máximo total
- **THEN** los tests de la web fallan diciendo cuál y cuánto pesa

### Requirement: Controles del ejemplo alineados
Los controles del ejemplo interactivo SHALL alinearse por su borde superior en cada fila. Que un control muestre debajo el motivo por el que está desactivado no SHALL mover de sitio la etiqueta ni el campo de los demás controles de su fila.

#### Scenario: Control desactivado con motivo
- **WHEN** en el ejemplo de `Button` se activa `iconOnly` y `iconTrailing` queda desactivado con su motivo debajo
- **THEN** las etiquetas y los campos de los demás controles de esa fila siguen a la misma altura que antes de activarlo

#### Scenario: Interruptores junto a selectores
- **WHEN** una fila tiene selectores e interruptores y uno de los selectores muestra un motivo
- **THEN** los interruptores siguen a la altura del campo de los selectores, sin desplazarse

### Requirement: Esqueleto común de página
Todas las páginas salvo la portada y la 404 SHALL abrir con una cabecera de página (`PageHeader`) con migas, título y descripción, y cada sección SHALL abrir con un `SectionHeader`. El espaciado vertical, el ancho de lectura de los textos (720 px como máximo) y la jerarquía de títulos SHALL ser los mismos en todos los tipos de página.

#### Scenario: Mismo arranque
- **WHEN** se abren la página de `Button`, la de color y `/components/`
- **THEN** las tres empiezan con un `PageHeader` con un solo `h1`, y sus secciones son `h2` con el mismo espacio entre ellas

### Requirement: Reglas con ejemplos
Las normas de diseño y las páginas de componente SHALL enseñar sus reglas principales con pares de ejemplos hechos con componentes reales, uno que cumple la regla y otro que no, cada uno con su veredicto en texto («Esto sí», «Esto no», «En lugar de», «Mejor») y una frase.

#### Scenario: Una acción principal
- **WHEN** se abre la página de `Button`
- **THEN** «Cuándo usarlo» enseña un ejemplo con un primario y un secundario marcado «Esto sí» y otro con dos primarios marcado «Esto no», hechos con `Button`

#### Scenario: Contenido y tono
- **WHEN** se abre `/standards/content/`
- **THEN** el texto de un botón, de un error y de un estado vacío se enseña con el mismo componente con el texto malo y con el bueno

### Requirement: Explorador de tokens
Las páginas de tokens SHALL tener un explorador con filtro por nombre, valor o uso y una elección de familia, que enseña de cada token su nombre, su valor claro y su valor oscuro a la vez, la utilidad que se copia al pulsarla y su nota de uso. En móvil, cada token SHALL ser una tarjeta, sin tabla con desplazamiento horizontal.

#### Scenario: Filtrar
- **WHEN** en la página de color el usuario escribe «placeholder» en el filtro
- **THEN** queda `text-placeholder` con sus dos valores y su nota

#### Scenario: En móvil
- **WHEN** se abre la página de color a 390 px
- **THEN** cada token es una tarjeta con su nombre, sus dos muestras, su botón de copiar y su uso, y la página no se desplaza en horizontal

### Requirement: Estados de la web
La web SHALL tener estados de carga, sin resultados y error para sus partes que esperan o buscan: las muestras y el ejemplo interactivo SHALL enseñar que cargan; cada buscador sin coincidencias SHALL decir qué se buscó y ofrecer cómo salir; y un fallo al copiar SHALL avisar de qué ha pasado y cómo copiar a mano, sin cerrarse solo y sin humor.

#### Scenario: Sin resultados en el índice
- **WHEN** el usuario escribe «botonn» en el buscador de `/components/`
- **THEN** se ve un estado vacío que nombra «botonn» y un botón «Limpiar búsqueda»

#### Scenario: Copiar falla
- **WHEN** el navegador no deja usar el portapapeles y el usuario pulsa copiar en un fragmento de código
- **THEN** aparece un aviso de error que dice que no se ha podido copiar y que se puede seleccionar el texto y copiarlo a mano, y no se cierra hasta que el usuario lo cierra

### Requirement: Escena en 21:9
La ficha de `StreamScene` SHALL incluir un ejemplo en 21:9 (`width={2580}`) con el código para 3440×1440.

#### Scenario: Ejemplo ultrapanorámico
- **WHEN** se abre `/components/stream-scene/`
- **THEN** hay un ejemplo de la escena en 21:9 con su código, que usa `width={2580}` y `scale={4/3}`

### Requirement: Chat seleccionable en la ficha
La ficha de `ChatBox` SHALL incluir un ejemplo «Seleccionable» en el que, al pulsar un mensaje, este queda marcado como elegido.

#### Scenario: Elegir en la ficha
- **WHEN** en `/components/chat-box/` se pulsa un mensaje del ejemplo «Seleccionable»
- **THEN** ese mensaje queda marcado como elegido y el anterior deja de estarlo

### Requirement: Chat animado en el ejemplo
Con `animate` encendido, el ejemplo interactivo de `ChatBox` SHALL recibir mensajes nuevos cada pocos segundos, para que se vea su entrada. Con `animate` apagado, el chat del ejemplo MUST NOT moverse. El código del ejemplo SHALL enseñar solo el uso del componente, sin el temporizador.

#### Scenario: Encender la animación
- **WHEN** en `/components/chat-box/` se enciende «Animar último mensaje»
- **THEN** en los siguientes 5 segundos entra al menos un mensaje nuevo, con su animación de entrada, y el más antiguo sale si ya hay 8

#### Scenario: Animación apagada
- **WHEN** «Animar último mensaje» está apagado
- **THEN** el chat del ejemplo no cambia

### Requirement: URLs de la web en inglés
Las rutas de la web y los parámetros de sus URLs SHALL ir en inglés:
- las composiciones de un componente se sirven en `/components/<componente>/compositions/`;
- la galería abre un icono con `?icon=<nombre>`;
- las páginas `/visual/` y `/showcase/` cambian de tema con `?theme=dark`.

Las rutas antiguas `/components/<componente>/composiciones/` SHALL redirigir a las nuevas.

#### Scenario: Composiciones de Modal
- **WHEN** se abre `/components/modal/composiciones/`
- **THEN** la web redirige a `/components/modal/compositions`, que enseña las 51 composiciones

#### Scenario: Icono desde la búsqueda
- **WHEN** el usuario busca un icono con Ctrl+K y pulsa Enter
- **THEN** la galería se abre con `?icon=<nombre>` y el icono a la vista

#### Scenario: Ejemplo en oscuro
- **WHEN** se abre `/visual/button/?theme=dark`
- **THEN** la página se pinta en tema oscuro

### Requirement: Sección de normas
La web SHALL tener una sección Normas:
- un índice en `/standards/`, con todas las normas agrupadas por área, cada una con su ID, su título y su nivel;
- una página por área en `/standards/<area>/`, con cada norma completa.

Las páginas SHALL usar los componentes de Regula y el esqueleto común de página.

#### Scenario: Índice
- **WHEN** se abre `/standards/`
- **THEN** aparecen las áreas Nombres, Idioma, Git y Proceso, cada una con sus normas, y cada norma enlaza a su ancla en la página del área

#### Scenario: Accesibilidad
- **WHEN** se auditan `/standards/` y una página de área con axe en los dos temas
- **THEN** no hay errores

### Requirement: Cada norma en su página
Cada norma SHALL tener un ancla con su ID en minúsculas (`/standards/naming/#nam-001`). El nivel SHALL verse como texto («Debe», «Debería», «Puede») y no solo como color. Los ejemplos de código SHALL pintarse con `CodeSnippet` y los dibujados con componentes reales, sin interacción, con el veredicto («Esto sí», «Esto no») en texto.

#### Scenario: Enlace a una norma
- **WHEN** se abre `/standards/git/#git-001`
- **THEN** la página baja hasta la norma de Conventional Commits, que muestra su nivel, a qué se aplica, el porqué, los ejemplos y cómo se verifica

### Requirement: Página del MCP
La sección Empezar SHALL tener una página `/start/mcp/` que explica:
- la URL del servidor y que es solo de consulta;
- cómo conectarlo desde Claude Code (`claude mcp add --transport http regula https://regula.jotis.me/mcp`) y desde un cliente genérico por configuración JSON;
- qué herramientas hay y qué devuelve cada una;
- los JSON públicos que lo alimentan.

#### Scenario: Conectar desde la guía
- **WHEN** se abre `/start/mcp/`
- **THEN** aparece el comando de Claude Code en un `CodeSnippet` que se puede copiar y la lista de herramientas, y la navegación lateral marca la página dentro de Empezar

### Requirement: Metadatos de las páginas
Cada página indexable de la web SHALL llevar un `canonical` con su URL absoluta en `regula.jotis.me` y Open Graph con su título, su descripción, su URL y una imagen de la web. Las páginas con `noindex` SHALL NOT aparecer en el sitemap.

#### Scenario: Página de componente compartida
- **WHEN** alguien pega en un chat el enlace de `/components/button/`
- **THEN** la vista previa enseña el título y la descripción de Button y la imagen de Regula

### Requirement: Robots y sitemap
La web SHALL servir `/robots.txt`, que permite rastrear el sitio y enlaza al sitemap, y un sitemap con todas sus páginas indexables.

#### Scenario: Sitemap
- **WHEN** un buscador descarga el sitemap que nombra `/robots.txt`
- **THEN** encuentra la portada, las páginas de componentes y de normas, y ninguna de `/visual/` ni de `/showcase/`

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

### Requirement: Componentes vivos en la portada
Alrededor del titular de la portada SHALL haber al menos diez tarjetas con componentes reales de `@jotis-me/react`, desenfocadas, y al menos una SHALL ser del directo. Un puntero de muestra SHALL ir de una a otra usando su componente, y la tarjeta en uso SHALL verse nítida mientras dura. Las tarjetas no SHALL desplazarse. Lo que hace el puntero SHALL NOT anunciarse a un lector de pantalla ni recibir el foco del teclado. Un botón SHALL parar la muestra y seguirla.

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
- **THEN** el foco pasa de la cabecera al botón que para la muestra y al campo de búsqueda sin entrar en ninguna tarjeta, y las tarjetas no se leen

#### Scenario: Sin JavaScript
- **WHEN** se abre la portada con el JavaScript desactivado
- **THEN** el titular, el campo de búsqueda y las tarjetas se ven, quietas, y los enlaces a las secciones funcionan

### Requirement: Portada en pantallas estrechas
Por debajo del ancho en el que las tarjetas caben alrededor del titular, la primera pantalla de la portada SHALL llevar solo el titular, la frase, el campo de búsqueda y las búsquedas frecuentes, sin tarjetas ni puntero de muestra. El código de las tarjetas SHALL NOT descargarse.

#### Scenario: Portada a 390 px
- **WHEN** se abre la portada a 390 px de ancho
- **THEN** no hay tarjetas ni puntero, la instalación asoma en la primera pantalla y la página no se desplaza en horizontal

#### Scenario: Campo de búsqueda en un móvil
- **WHEN** se toca el campo de búsqueda de la portada en un móvil
- **THEN** se abre la búsqueda global y la página no se amplía

### Requirement: Ejemplos que responden como el componente
El ejemplo interactivo de cada componente SHALL verse entero y responder como el componente real: lo que se abre con un clic SHALL abrirse y cerrarse, y un botón cuyo fin es abrir otra pieza SHALL abrirla. Las props que controlan si algo está abierto MUST NOT tener control.

#### Scenario: Color picker dropdown
- **WHEN** el usuario pulsa el selector de color del ejemplo
- **THEN** se abre su panel, y Escape lo cierra

#### Scenario: Filter bar
- **WHEN** el usuario pulsa el botón de filtros del ejemplo
- **THEN** se abre un panel de filtros

#### Scenario: Slider
- **WHEN** se abre la página de `Slider`
- **THEN** se ven la barra, su parte rellena y el tirador

### Requirement: Ancho del ejemplo interactivo
El ejemplo interactivo SHALL dar al componente todo el ancho del lienzo, y el que se ajusta a su contenido SHALL quedar centrado. Un componente de página, como `HeaderNav` o `Footer`, SHALL tener el lienzo a todo el ancho del ejemplo y verse en su versión de escritorio o en la de móvil, a elegir. La de escritorio SHALL pintarse a su ancho real y encogerse para caber.

#### Scenario: Componente que ocupa su contenedor
- **WHEN** se abre la página de `ProgressBar`, `VideoPlayer` o `PhoneMockup`
- **THEN** el componente se ve entero y ocupa el ancho del lienzo, hasta su máximo

#### Scenario: Componente pequeño
- **WHEN** se abre la página de `Badge`
- **THEN** la insignia mide lo de siempre y sale centrada

#### Scenario: Componente nuevo
- **WHEN** se añade al catálogo un componente que se queda sin ancho o se sale del lienzo en su ejemplo
- **THEN** un test falla y dice cuál

#### Scenario: Cabecera en escritorio
- **WHEN** se abre el ejemplo de `HeaderNav` en una pantalla de 1440 px
- **THEN** se ven sus secciones y sus acciones, no el botón del menú móvil

### Requirement: Quitar el contenido de una prop en el ejemplo interactivo
El control de un icono o de un contenido SHALL ofrecer «Ninguno» solo si su prop es opcional. Una prop obligatoria SHALL tener siempre un valor, y así ninguna elección deja el ejemplo vacío ni roto.

#### Scenario: Contenido obligatorio
- **WHEN** en el ejemplo de `ContextMenu` se abre el control de `items`, que es obligatoria
- **THEN** ofrece los contenidos preparados y no «Ninguno»

#### Scenario: Contenido opcional
- **WHEN** en el ejemplo de `Button` se abre el control de `iconLeading`, que es opcional
- **THEN** ofrece «Ninguno» y, al elegirlo, el botón se queda sin icono

### Requirement: Las tarjetas de la portada contienen su componente
Mientras se anima la portada, cada componente SHALL quedar dentro del margen interior de su tarjeta, también en sus estados más anchos.

#### Scenario: Guardar mientras carga
- **WHEN** el puntero de muestra pulsa «Guardar» y el botón enseña su indicador de carga
- **THEN** el botón cabe dentro del margen de la tarjeta, y la tarjeta no cambia de tamaño

### Requirement: El puntero de la portada pulsa lo que cambia
El puntero de muestra SHALL visitar solo componentes que se pueden usar, y su punta SHALL caer en el control que cambia. Lo demás SHALL cambiar como resultado de una acción, con su tarjeta nítida a la vez.

#### Scenario: El puntero acierta
- **WHEN** el puntero de muestra usa la tarjeta de «Cancelar» y «Guardar»
- **THEN** su punta está sobre «Guardar» y es ese botón el que carga

#### Scenario: Una acción con resultado
- **WHEN** «Guardar» termina de cargar
- **THEN** la etiqueta de «Alquiler» pasa a «Pagado» y su tarjeta se ve nítida, sin que el puntero vaya a ella

### Requirement: Un solo grupo para el directo
El catálogo SHALL reunir todas las piezas del directo en un único grupo llamado «Stream», el último de la lista, y sus componentes SHALL pintarse siempre en oscuro.

#### Scenario: Navegación lateral
- **WHEN** se abre la página de `StreamAlert`
- **THEN** la navegación lateral enseña un solo grupo «Stream», abierto, con las 16 piezas

#### Scenario: Enlace antiguo
- **WHEN** alguien abre `/components/#stream-overlay`
- **THEN** la página lleva al grupo «Stream»

### Requirement: El historial enlaza lo que nombra
En `/changelog/`, el nombre de un componente del catálogo SHALL ser un enlace a su página, y cada versión SHALL enseñar los paquetes que se actualizan con un enlace a esa versión en npm.

#### Scenario: Componente nombrado
- **WHEN** una entrada dice «`Select`: ...»
- **THEN** `Select` lleva a `/components/select/`

#### Scenario: Código que no es un componente
- **WHEN** una entrada nombra `formData.getAll("x")`
- **THEN** se pinta como código, sin enlace

#### Scenario: Paquetes de la versión
- **WHEN** se mira la versión 0.19.0
- **THEN** están `react`, `tokens` y `assets`, y cada uno lleva a su 0.19.0 en npm

### Requirement: El historial está en Empezar
El historial de cambios SHALL ser una página de la sección Empezar, en la cabecera y en la navegación lateral.

#### Scenario: Abrir el historial
- **WHEN** se abre `/changelog/`
- **THEN** la cabecera marca Empezar y el lateral marca «Historial de cambios»

### Requirement: Iconos en el primer nivel de la navegación
Cada opción del primer nivel de la navegación lateral SHALL llevar un icono propio, distinto de los demás de su lista. Los componentes de dentro de un grupo no SHALL llevarlo.

#### Scenario: Grupos de componentes
- **WHEN** se abre `/components/button/`
- **THEN** cada grupo del lateral tiene su icono, y `Button`, dentro de «Acciones», no

### Requirement: Cambio de página sin saltos
Al abrir una página, la navegación lateral MUST NOT moverse después del primer pintado, y su filtro SHALL verse desde ese momento si el navegador tiene JavaScript. En los navegadores que permiten esperar, el primer pintado SHALL incluir ya el contenido y el índice «En esta página».

#### Scenario: De un componente a otro
- **WHEN** se pulsa un componente en la navegación lateral
- **THEN** el filtro no desaparece y el menú no sube ni baja

#### Scenario: Página que llega a trozos
- **WHEN** el HTML llega despacio en Chrome
- **THEN** la página anterior sigue a la vista hasta que la nueva puede pintarse con su contenido y su índice

#### Scenario: Sin JavaScript
- **WHEN** se abre la web sin JavaScript
- **THEN** el filtro no se ve, porque no funcionaría

### Requirement: Grupos del lateral en una línea
En la navegación lateral de escritorio, el nombre de cada grupo SHALL caber en una línea, también cuando la barra de desplazamiento ocupa sitio.

#### Scenario: Grupo de nombre largo
- **WHEN** se abre una página de componente en Windows
- **THEN** «Etiquetas e identidad» ocupa una línea, con su icono, su cifra y su flecha

### Requirement: Las tarjetas de la portada no dejan huecos de sobra
En la portada, la tarjeta de los botones SHALL medir lo que mide su contenido y no cambiar de ancho mientras «Guardar» carga. La tarjeta del slider SHALL dejar el mismo margen por encima del mando que por debajo del número.

#### Scenario: Guardar cambia a cargando
- **WHEN** el puntero de muestra pulsa «Guardar»
- **THEN** el botón y su tarjeta miden lo mismo que antes de pulsarlo

#### Scenario: Slider en reposo
- **WHEN** se mira la tarjeta del slider en escritorio o en móvil
- **THEN** hay 20 px por encima del mando y 20 px por debajo del número

### Requirement: Fichas de Stream con todo lo que admiten
La ficha de `ChatBadge` SHALL enseñar todas las insignias por familias, y la de `StreamAlert`, todos los eventos con su icono y sus tres tamaños. La de `ChatBox` SHALL enseñar un chat con dos plataformas y emotes, y SHALL explicar cómo se cargan los de 7TV y qué datos de quien mira llegan a 7TV. Los emotes de los ejemplos SHALL ser propios de la web, sin pedir nada a otros servidores.

#### Scenario: Todas las insignias
- **WHEN** se abre `/components/chat-badge/`
- **THEN** se ven las 29 insignias con su nombre, en cuatro familias

#### Scenario: Chat con emotes
- **WHEN** se abre `/components/chat-box/`
- **THEN** el ejemplo enseña emotes y los logos de Twitch y YouTube, y la página no pide nada a 7TV

### Requirement: Página de tipografía
La web SHALL tener en Empezar una página `/start/typography/` con las familias, la escala generada desde los tokens con la clase de cada tamaño, un Markdown de ejemplo con su resultado, y cómo se usa `prose` en Next y en Astro. SHALL enlazar a las normas de tipografía sin repetirlas.

#### Scenario: Ver un texto largo
- **WHEN** alguien abre la página
- **THEN** ve el Markdown de ejemplo y cómo queda con `prose`, en el tema que tenga puesto

#### Scenario: Encontrarla
- **WHEN** alguien busca «markdown» o «prose» en el buscador
- **THEN** la página sale entre los resultados

### Requirement: Iconos del ejemplo interactivo
El selector de icono del ejemplo interactivo SHALL ofrecer todos los iconos de Untitled UI y los logos de `@jotis-me/assets`. Los que la página no usa SHALL cargarse solo al abrir el selector.

#### Scenario: Buscar un icono cualquiera
- **WHEN** alguien abre el selector de icono de `Button` y escribe «rocket»
- **THEN** salen los iconos con ese nombre, y al elegir uno el botón lo enseña

#### Scenario: Un logo de red social
- **WHEN** alguien escribe «youtube» y elige el logo
- **THEN** el componente lo enseña y el código importa el logo de `@jotis-me/assets`

#### Scenario: Página sin abrir el selector
- **WHEN** alguien abre la página de un componente y no toca el selector
- **THEN** no se descarga la lista completa

### Requirement: Historial por versión mayor
`/changelog/` SHALL enseñar solo las versiones de la mayor más reciente, y cada mayor anterior SHALL tener su página en `/changelog/<mayor>.x/`. Con más de una, la página SHALL llevar un desplegable para ir a cada una. Cada página SHALL llevar un índice de sus versiones. Una versión previa SHALL ir con su mayor.

#### Scenario: Dos versiones mayores
- **WHEN** se han publicado la 0.30.0 y la 1.0.0-beta.1
- **THEN** `/changelog/` enseña la 1.0.0-beta.1, y `/changelog/0.x/`, la 0.30.0 y las anteriores

#### Scenario: Una sola
- **WHEN** todas las versiones son 0.x
- **THEN** `/changelog/` las enseña todas y no hay desplegable

#### Scenario: Enlace antiguo
- **WHEN** alguien abre `/changelog/#v0.21.0` y la mayor actual es la 1.x
- **THEN** llega a esa versión en `/changelog/0.x/`

### Requirement: La sesión del agente en la portada
La sección del servidor MCP de la portada SHALL contar cada caso con una `Terminal`, con las respuestas reales del servidor, un `Spotlight` en la parte actual y las rayas que avanzan solas una vez.

#### Scenario: Elegir otro caso
- **WHEN** se elige «Una norma»
- **THEN** la terminal empieza a escribir ese caso desde su primera parte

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

### Requirement: Nombres de los ejemplos
Los ejemplos, las fichas y las normas de la web SHALL usar a Arthur Dent como persona de ejemplo y, si hacen falta varias, a otros personajes de la *Guía del autoestopista galáctico*. La app de ejemplo SHALL ser Regula. SHALL NOT nombrar apps de la suite sin construir, salvo donde se explican sus iconos.

#### Scenario: Una persona
- **WHEN** se abre un ejemplo con una sola persona
- **THEN** se llama Arthur Dent

#### Scenario: Varias personas
- **WHEN** se abre un ejemplo con una lista de personas
- **THEN** la primera es Arthur Dent y las demás son personajes distintos de la misma obra

#### Scenario: App sin construir
- **WHEN** alguien escribe Pecunia en un ejemplo de la web
- **THEN** los tests fallan y dicen en qué fichero está

### Requirement: Apps en el pie de la web
El pie de la web SHALL enlazar solo a las apps de la suite que ya funcionan: Ornatus, Scaena e Iter.

#### Scenario: Pie
- **WHEN** se mira el pie de cualquier página
- **THEN** en «La suite» salen Ornatus, Scaena e Iter, y ninguna más

### Requirement: Orden de los componentes en cada grupo
Dentro de cada grupo, el catálogo SHALL poner primero los componentes más usados, cada variante detrás de su componente principal y al final los de casos raros. El menú lateral, el índice de componentes y los enlaces a la anterior y la siguiente SHALL seguir ese orden.

#### Scenario: Formularios
- **WHEN** se abre el grupo Formularios en el menú lateral
- **THEN** empieza por `Input`, `Textarea` y `Select`, con `MultiSelect` justo detrás de `Select`

#### Scenario: Anterior y siguiente
- **WHEN** se abre la ficha de `Tooltip`
- **THEN** la anterior es `HoverCard` y la siguiente, `HelpIcon`

### Requirement: Componentes en el grupo donde se buscan
`FilterBar` SHALL estar en Datos, con los demás filtros; `Accordion`, en Estructura de página, con `Disclosure`; `AppIcon`, en Etiquetas e identidad; y `ProgressSteps`, en Navegación.

#### Scenario: Filtros juntos
- **WHEN** se abre el grupo Datos en el menú lateral
- **THEN** `FilterBar`, `FilterMenu` y `FilterPanel` salen seguidos

#### Scenario: Dirección de siempre
- **WHEN** se abre `/components/accordion/`
- **THEN** la ficha carga y el menú lateral tiene abierto el grupo Estructura de página

### Requirement: La instalación dice lo que pone la app
La guía de instalación SHALL tener un apartado con lo que pone cada app, con un layout completo para Next.js y otro para Astro, y un enlace a `STK-008`.

#### Scenario: Copiar el layout
- **WHEN** alguien sigue la guía en un proyecto nuevo de Next.js o de Astro
- **THEN** con el CSS y el layout que copia, la app cumple `STK-008`

### Requirement: Tipos de las props explicados
La página de un componente SHALL explicar cada tipo del paquete que usan sus props, y los que usan esos tipos: sus campos, con su tipo, si son obligatorios y qué son. SHALL salir del código, y el nombre del tipo en la tabla de props SHALL enlazar a su explicación. Si no usa ninguno, el apartado no SHALL salir.

#### Scenario: Las líneas de Terminal
- **WHEN** se abre la página de `Terminal`
- **THEN** `TerminalItem` enlaza a lo que admite, y `TerminalTask` enseña `task`, `state` y `time` con su descripción

#### Scenario: Un tipo que se contiene
- **WHEN** se abre la página de `TreeView`
- **THEN** `TreeItem` sale una sola vez

#### Scenario: Sin tipos propios
- **WHEN** ninguna prop de un componente usa un tipo del paquete con campos
- **THEN** la página no tiene el apartado «Tipos»

### Requirement: Datos fuera del componente en los fragmentos
En los fragmentos de código y en el del ejemplo interactivo, una lista o un objeto que ocupa varias líneas y tiene un tipo del paquete SHALL ir en una constante con ese tipo, fuera del componente. Los fragmentos SHALL compilar.

#### Scenario: Las columnas de una tabla
- **WHEN** se mira el fragmento de Next.js de `Table`
- **THEN** importa `type TableColumn`, declara las columnas en una constante y se las pasa al componente

### Requirement: Ejemplos enteros en la ficha de Terminal
La ficha de `Terminal` SHALL enseñar una instalación y una sesión con un agente con su código entero, con las líneas en una constante con su tipo. Cada pieza SHALL tener al lado qué es.

#### Scenario: Copiar la sesión con un agente
- **WHEN** se copia el código de la sesión con un agente en un proyecto con Regula
- **THEN** compila y se ve como en la página

### Requirement: Logo del agente en la portada
La terminal de la portada SHALL llevar el logo de Claude en las líneas del agente.

#### Scenario: Abrir la portada
- **WHEN** la sesión llega a lo que dice el agente
- **THEN** su línea empieza con el logo de Claude

### Requirement: Instalación en Astro con sus propios comandos
La guía, el README y la portada SHALL instalar React y Tailwind en Astro con `astro add`, sin pedir los paquetes de Tailwind a mano.

#### Scenario: Seguir la guía en un proyecto nuevo
- **WHEN** se siguen los pasos de Astro en un proyecto recién creado
- **THEN** queda configurado sin editar `astro.config`, y un `Button` se ve con los estilos de Regula

### Requirement: Props solo en su tabla
La ficha de un componente SHALL explicar sus props solo en la tabla, sin un párrafo que las repita. Cada prop de la tabla SHALL tener descripción.

#### Scenario: Ficha de Button
- **WHEN** se abre la página de `Button`
- **THEN** debajo de la tabla no hay una lista de props, y la descripción de `size` dice cuánto mide cada tamaño

#### Scenario: Prop sin descripción
- **WHEN** un componente gana una prop sin descripción
- **THEN** un test falla y dice cuál es

### Requirement: Cabecera de la web al subir
La cabecera de la web SHALL volver al subir por la página, en el ordenador y en el móvil. A la vista, MUST NOT tapar el menú lateral, el índice de la página, la vista previa del ejemplo interactivo ni el título al que lleva un enlace.

#### Scenario: Ficha larga en el móvil
- **WHEN** se baja hasta el final de una ficha a 390 px y se sube un poco
- **THEN** la cabecera vuelve, con la búsqueda y el menú

#### Scenario: Enlace a un apartado de más arriba
- **WHEN** se pulsa en el índice un apartado que está más arriba
- **THEN** su título se ve entero

### Requirement: Ampliar el ejemplo interactivo
El ejemplo interactivo SHALL poder ocupar toda la ventana, con sus controles y los cambios ya hechos. Escape o su botón de cerrar SHALL devolverlo a su sitio, con el foco en el botón que lo amplió. Lo que se abre desde el componente, como un menú, SHALL verse entero en los dos tamaños.

#### Scenario: Ampliar y volver
- **WHEN** se cambia una prop, se pulsa «Ampliar» y después Escape
- **THEN** el ejemplo ocupa la ventana y vuelve a su sitio sin perder el cambio

#### Scenario: Ocultar los controles
- **WHEN** en un ordenador se amplía el ejemplo de `HeaderNav` y se pulsa «Ocultar controles»
- **THEN** el componente ocupa todo el ancho de la ventana, y «Mostrar controles» los devuelve

#### Scenario: Componente pequeño ampliado
- **WHEN** en un ordenador se amplía el ejemplo de `Input`
- **THEN** el campo no se estira por toda la ventana y sale centrado en los dos sentidos

#### Scenario: Con animación
- **WHEN** se pulsa «Ampliar»
- **THEN** el ejemplo crece desde su sitio en 300 ms como mucho, el componente va de un sitio a otro sin saltos y los controles aparecen poco a poco
- **THEN** con movimiento reducido cambia al momento

#### Scenario: Menú abierto
- **WHEN** en el ejemplo de `HeaderNav` se abre un menú grande
- **THEN** se ve entero, sin que el borde del lienzo lo corte

### Requirement: Aviso de que el ejemplo se ve encogido
Cuando un componente se pinta por debajo de su tamaño real, el ejemplo interactivo SHALL avisarlo junto al lienzo, con el porcentaje al que se ve y una acción para ampliarlo. Sin encoger MUST NOT haber aviso.

#### Scenario: Cabecera encogida
- **WHEN** se abre el ejemplo de `HeaderNav` en escritorio y su lienzo mide menos que su ancho real
- **THEN** un aviso dice a qué porcentaje se ve y ofrece ampliarlo

#### Scenario: A su tamaño
- **WHEN** se abre el ejemplo de `Badge`, o se elige la versión de móvil de `HeaderNav` y cabe entera
- **THEN** no hay aviso

### Requirement: El código de los avisos y de los bloques de código se puede copiar
El código del ejemplo interactivo de `ToastProvider` SHALL incluir el componente que llama a `useToast()`. El de `CodeSnippet` SHALL escribir en varias líneas un código de varias líneas.

#### Scenario: Copiar el de los avisos
- **WHEN** se copia el código del ejemplo de `ToastProvider` en una app y se pulsa el botón
- **THEN** sale el aviso, sin añadir nada

#### Scenario: Un código de varias líneas
- **WHEN** en el ejemplo de `CodeSnippet` se elige «Un componente»
- **THEN** el código para copiar no contiene `\n` escrito

### Requirement: La forma de cada celda
La ficha de `Table`, en la web, en `/components.json` y en `get_component`, SHALL decir qué forma tiene el dato de cada `type` de celda, con sus campos.

#### Scenario: Una celda de insignia
- **WHEN** se abre la ficha de `Table`
- **THEN** se lee que con `type: "badge"` el dato es un texto o un objeto con `label`, `color`, `dot` e `icon`

### Requirement: Todo lo que hay que instalar
La guía de instalación SHALL nombrar todos los paquetes que hacen falta en una app nueva de Next.js y de Astro.

#### Scenario: Una app nueva de Next.js
- **WHEN** alguien sigue la guía en un proyecto sin Tailwind
- **THEN** encuentra la orden que instala también `tailwindcss` y `@tailwindcss/postcss`

### Requirement: Recetas por tipo de página
La web SHALL tener una receta para la portada de un producto, un negocio local, una carta o catálogo, los precios y un panel. Cada una SHALL decir a qué viene quien entra, qué se ve primero, qué suele sobrar y con qué componentes se hace. SHALL presentarse como punto de partida y no como norma. Ninguna receta, de estas o de las de pantallas de trabajo, SHALL dictar en una lista el orden de la página ni repetir lo que ya dice una norma: la enlaza.

#### Scenario: Preparar una portada
- **WHEN** alguien abre la receta de portada de producto
- **THEN** encuentra las preguntas que hay que contestar antes de dibujar y enlaces a los componentes

#### Scenario: Borrar desde una lista
- **WHEN** alguien lee la receta de la lista de gestión
- **THEN** encuentra cómo se hace con Regula y un enlace a `CPS-015`, que dice cuándo se pregunta

### Requirement: Recetas de pantallas de trabajo
La web y el MCP SHALL tener una receta para una lista de gestión, un formulario con cambios sin guardar, un tablero por columnas y el panel de quien emite en directo. La del directo SHALL explicar la página del overlay y qué enseñar cuando se corta la conexión.

#### Scenario: Hacer un tablero
- **WHEN** alguien abre la receta del tablero
- **THEN** ve con qué componentes se hace y cómo mover una tarjeta con ratón, con el dedo y con teclado

#### Scenario: Página del overlay
- **WHEN** alguien lee la receta del directo
- **THEN** encuentra cómo dejar el fondo transparente y quitar la cabecera de la app solo en esa página

### Requirement: Buscar con las palabras de quien hace la app
El buscador del MCP SHALL devolver el componente o la receta útil entre los cinco primeros para lo que las apps de prueba buscaron sin encontrarlo.

#### Scenario: Palabras de una app
- **WHEN** se busca «importe dinero euros», «deshacer borrar», «arrastrar», «cambios sin guardar» u «OBS»
- **THEN** salen `NumberInput`, `ToastProvider`, `TreeView` y las recetas del formulario y del directo

### Requirement: La ficha de Table dice qué ordena
La ficha de `Table` SHALL decir que ordena solo las filas que recibe, y enseñar cómo ordenar antes de paginar y qué columnas esconder en un móvil.

#### Scenario: Tabla con páginas
- **WHEN** alguien busca en la ficha cómo ordenar una tabla con `Pagination`
- **THEN** encuentra un ejemplo que ordena todo y después corta la página

### Requirement: Ejemplos y receta del detalle de un evento
La ficha de `EventDetail` SHALL enseñar una reunión, un vuelo, un plan con foto y una entrega con tareas, con su código copiable. La web y el MCP SHALL tener una receta de calendario que explique abrir, crear y borrar un evento, también en un móvil.

#### Scenario: Copiar el vuelo
- **WHEN** alguien copia el ejemplo del vuelo en su app
- **THEN** ve las dos horas con sus ciudades y la duración, hechas solo con piezas de Regula

### Requirement: Los ejemplos usan los componentes de Regula
Un ejemplo de la web SHALL usar el componente de Regula cuando exista uno para lo que enseña, y no dibujarlo a mano. Los ejemplos se copian: lo que dibujan a mano acaba dibujado a mano en las apps.

#### Scenario: Un código QR
- **WHEN** un ejemplo enseña un código QR
- **THEN** lo pinta con `QRCode`

### Requirement: El código que se copia funciona
El código que la web da para copiar, en la ficha, en el ejemplo interactivo y en las composiciones, SHALL compilar tal cual en Next.js y en Astro, sin nombres que no existan y con sus iconos.

#### Scenario: Icono en Astro
- **WHEN** se copia de la pestaña Astro el código de un ejemplo interactivo con un icono
- **THEN** el icono se ve

#### Scenario: Composición con tipos
- **WHEN** una composición usa un tipo de React
- **THEN** el código copiado lo importa

#### Scenario: Ejemplo roto
- **WHEN** una PR añade un ejemplo que usa una función sin declarar
- **THEN** falla un test que nombra el componente

### Requirement: La página del MCP enseña a que se use
`/start/mcp/` SHALL dar para copiar el `.mcp.json` con `alwaysLoad`, el hook con su configuración y la regla de OpenSpec. SHALL decir qué cuesta `alwaysLoad` y qué no garantiza el hook. El hook de la página SHALL ser el mismo archivo que usa este repo.

#### Scenario: Copiar el hook
- **WHEN** cambia el hook del repo
- **THEN** la página enseña el nuevo sin tocarla a mano

### Requirement: La receta del tablero usa Card
La receta del tablero SHALL hacer sus tarjetas con `Card`.

#### Scenario: Código de la receta
- **WHEN** se lee el código de una tarjeta del tablero
- **THEN** usa `Card` y no escribe a mano el borde, el radio ni el fondo

### Requirement: La portada anuncia siempre la última versión con novedades
Encima del titular, la portada SHALL enseñar siempre un aviso con enlace a la última versión que trae novedades. El aviso SHALL decir el número de la versión y SHALL NOT llamarla nueva. Una versión solo con arreglos SHALL NOT tener aviso ni quitar el de la anterior. El aviso SHALL ir en el HTML, sin depender de JavaScript, y SHALL NOT mover lo que ya se ha pintado.

#### Scenario: Versión reciente
- **WHEN** alguien abre la portada 3 días después de la 0.22.0, que trae novedades
- **THEN** ve el aviso de la 0.22.0 encima del titular, y al pulsarlo llega a esa versión en el historial

#### Scenario: Seis meses después
- **WHEN** alguien vuelve seis meses después y no ha salido otra versión con novedades
- **THEN** el aviso sigue ahí, con el número de esa versión

#### Scenario: Un arreglo después
- **WHEN** dos días después de la 0.22.0 se publica la 0.22.1, solo con arreglos
- **THEN** el aviso sigue siendo el de la 0.22.0

#### Scenario: Versión sin fecha
- **WHEN** la última versión con novedades no tiene fecha en el historial
- **THEN** no hay aviso

### Requirement: Descripciones de las props en español
En las páginas en español, las tablas de props y de tipos de la web SHALL enseñar sus descripciones en español; en las páginas en inglés, en inglés. Un test SHALL fallar si a una descripción le falta su versión en español o si una traducción ya no corresponde a ninguna.

#### Scenario: Ficha de un componente
- **WHEN** se abre la ficha de `Tabs`
- **THEN** la descripción de `variant` y la línea de cada valor se leen en español

#### Scenario: Cambia el inglés
- **WHEN** alguien cambia el JSDoc de una prop y no su versión en español
- **THEN** los tests fallan y nombran la prop

#### Scenario: Prop en la web en inglés
- **WHEN** se abre `/en/components/button/`
- **THEN** la descripción de cada prop es la del paquete, en inglés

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

### Requirement: La web en español y en inglés
Cada página pública de la web SHALL existir en español, en su dirección de siempre, y en inglés, en la misma dirección con `/en` delante. Los títulos, los textos, las etiquetas accesibles y los ejemplos de una página SHALL ir en su idioma. Las páginas internas (`/visual/` y `/showcase/`) quedan fuera.

#### Scenario: Página de un componente en inglés
- **WHEN** se abre `/en/components/button/`
- **THEN** la ficha, las props, el ejemplo interactivo y la navegación están en inglés, y `<html>` lleva `lang="en"`

#### Scenario: Direcciones de antes
- **WHEN** se abre `/components/button/`
- **THEN** la página sale en español, como antes de este cambio

#### Scenario: Página que no existe
- **WHEN** se abre una dirección de `/en/` que no existe
- **THEN** la página de error ofrece volver a la portada en inglés

### Requirement: Cambio de idioma
La cabecera SHALL tener un enlace a la misma página en el otro idioma, con el nombre de ese idioma escrito en él. En pantallas estrechas SHALL estar en el menú. La web SHALL recordar el idioma elegido con ese enlace. Fuera de la portada, la web SHALL NOT cambiar de idioma por la configuración del navegador ni por una visita anterior.

#### Scenario: De español a inglés
- **WHEN** alguien pulsa «English» en `/standards/states/`
- **THEN** llega a `/en/standards/states/`

#### Scenario: Navegador en inglés
- **WHEN** alguien con el navegador en inglés abre `/components/`
- **THEN** ve la página en español, con el enlace «English» en la cabecera

### Requirement: Idioma al entrar por la portada
Al llegar a `/` desde fuera de la web, quien tenga el navegador en un idioma que no sea español, catalán, gallego ni euskera SHALL ir a `/en/`. Si antes eligió un idioma en la web, SHALL mandar ese. La redirección SHALL ser temporal. Quien no dice su idioma, como un buscador, SHALL ver `/` en español. Moverse por la web SHALL NOT redirigir.

#### Scenario: Primera visita en inglés
- **WHEN** alguien con el navegador en inglés abre `/` por primera vez
- **THEN** llega a `/en/`

#### Scenario: Idioma elegido
- **WHEN** esa persona pulsa «Español» y otro día vuelve a abrir `/`
- **THEN** ve la portada en español

#### Scenario: Buscador
- **WHEN** un buscador pide `/` sin decir su idioma
- **THEN** recibe la portada en español, sin redirección

### Requirement: Aviso de que la página está en otro idioma
Si una página no está en el idioma del navegador y existe en él, la web SHALL decirlo con un aviso escrito en ese idioma y con un enlace a esa versión. El aviso SHALL NOT mover el contenido ni tapar la navegación, y SHALL NOT volver a salir después de cerrarlo o de elegir idioma.

#### Scenario: Enlace compartido
- **WHEN** alguien con el navegador en inglés abre `/components/button/`
- **THEN** ve la página en español y un aviso en inglés que lleva a `/en/components/button/`

#### Scenario: Aviso cerrado
- **WHEN** cierra el aviso y abre otra página en español
- **THEN** el aviso no sale

### Requirement: Versiones de una página enlazadas
Cada página indexable SHALL enlazar con `hreflang` su versión en cada idioma y la de `x-default`, que es la española. El sitemap SHALL traer las de los dos idiomas. El `canonical` y Open Graph de una página SHALL ser los de su idioma.

#### Scenario: Buscador en inglés
- **WHEN** un buscador lee `/en/components/button/`
- **THEN** su `canonical` es ella misma y encuentra el enlace a la versión en español

### Requirement: Búsqueda en el idioma de la página
La búsqueda SHALL dar páginas, componentes, normas y texto del idioma de la página desde la que se busca.

#### Scenario: Buscar en inglés
- **WHEN** en `/en/` se busca «dropdown menu»
- **THEN** los resultados están en inglés y llevan a direcciones de `/en/`

### Requirement: Traducciones al día
Un test SHALL fallar si a un texto en español le falta el inglés, si el español ha cambiado desde que se tradujo o si sobra una traducción. El error SHALL decir qué texto es.

#### Scenario: Ficha cambiada solo en español
- **WHEN** alguien cambia la ficha de `Button` y no revisa la inglesa
- **THEN** el test falla y nombra la ficha de `Button`

### Requirement: Historial en dos idiomas
Desde la 0.30.0, cada versión del historial SHALL leerse en el idioma de la página. En `/en/changelog/`, las versiones anteriores SHALL decir que están en español y enlazar a su texto. Una entrada SHALL NOT enseñar los dos idiomas a la vez.

#### Scenario: Versión nueva en inglés
- **WHEN** se abre `/en/changelog/` tras publicar una versión
- **THEN** sus entradas están en inglés y no se ve el texto en español

#### Scenario: Versión antigua en inglés
- **WHEN** se mira la 0.12.0 en `/en/changelog/`
- **THEN** pone que sus cambios están en español y enlaza a ellos

### Requirement: Guía para actualizar de versión
Empezar SHALL tener una guía que diga, en orden, cómo saber la versión instalada, dónde leer lo que cambia desde ella, con qué comando se sube y qué se comprueba después. SHALL decir cómo se instala una beta y cómo se vuelve a la estable. SHALL NOT copiar la lista de cambios de cada versión.

#### Scenario: Pasar de una menor a la siguiente antes de la 1.0
- **WHEN** se abre `/start/update/` con la 0.30.0 instalada
- **THEN** dice que `bun update` no pasa de la 0.30 y da el comando que sí

#### Scenario: Probar la beta
- **WHEN** se busca en la guía cómo instalar la beta
- **THEN** da el comando con la etiqueta `beta` y el que devuelve a la estable

### Requirement: Guía para poner tu marca
Empezar SHALL tener una guía que diga cómo poner el color, el gris, el nombre, el logo, el favicon y la letra de una app. Para el color SHALL empezar por el bloque de variables con los nombres de Tailwind, y decir qué colores suben un escalón para que se lea el botón; después, SHALL decir cómo poner tonos propios, cómo cambiar otro token y cuándo sirve `brandCss`. SHALL decir qué contrastes asegura cada forma y cuáles hay que mirar. La referencia de color SHALL enlazarla y no repetirla.

#### Scenario: Poner el color
- **WHEN** se abre `/start/brand/`
- **THEN** trae el código para los tonos propios, para un color fijo y para uno distinto por cliente

#### Scenario: Azul de Tailwind
- **WHEN** alguien pega el bloque en su hoja de estilos y cambia `indigo` por `blue`
- **THEN** la marca de su app es ese azul, sin instalar nada más

#### Scenario: Un color claro
- **WHEN** alguien quiere orange
- **THEN** la guía le dice que `--brand-600` lleve el 700, para que se lea el texto blanco

#### Scenario: Llegar desde las normas
- **WHEN** se abre la referencia de color
- **THEN** enlaza la guía, y el código de `brandCss` no está en las dos

### Requirement: Versiones con nombre
Una versión importante SHALL poder tener un nombre. Abierta, el historial SHALL enseñarlo debajo de su número, en una franja a todo el ancho con una frase y un dibujo. Plegada, SHALL enseñar el nombre junto al número, sin la franja. El nombre SHALL ser el mismo en los dos idiomas, y la frase SHALL ir en el de la página. Una versión sin nombre SHALL verse como hasta ahora.

#### Scenario: La beta, abierta
- **WHEN** se abre `/changelog/`
- **THEN** debajo del número 1.0.0-beta.0 está la franja de «The Beta Update», y después sus cambios

#### Scenario: La beta, plegada
- **WHEN** se pliega esa versión
- **THEN** la franja se pliega con ella y el nombre se lee junto al número

#### Scenario: En inglés
- **WHEN** se abre `/en/changelog/`
- **THEN** el nombre es el mismo y la frase está en inglés

#### Scenario: Versión sin nombre
- **WHEN** se mira la 0.31.0 en su página
- **THEN** no tiene franja

#### Scenario: Enlace a una versión con nombre
- **WHEN** se abre `/changelog/#v1.0.0-beta.0`
- **THEN** se ven el número de la versión y su franja, sin que la cabecera los tape

### Requirement: La franja se lee en cualquier sitio
El nombre y la frase de la franja SHALL ser texto, no parte de una imagen. El dibujo SHALL quedar fuera del lector de pantalla y del teclado. La franja SHALL verse entera en el móvil y en los dos temas, sin desbordar la página.

#### Scenario: Lector de pantalla
- **WHEN** alguien recorre el historial con un lector de pantalla
- **THEN** oye el nombre, pronunciado en inglés, y la frase, y nada del dibujo

#### Scenario: Teclado
- **WHEN** alguien recorre la página con el tabulador
- **THEN** el foco no entra en los componentes del dibujo

#### Scenario: Móvil
- **WHEN** se abre a 390 px de ancho
- **THEN** el nombre va encima del dibujo, no se corta nada y la página no se desplaza de lado

### Requirement: La portada nombra la versión
Si la última versión con novedades tiene nombre, el aviso de la portada SHALL decirlo junto a su número. Si no, SHALL decir lo de siempre.

#### Scenario: Con nombre
- **WHEN** la última versión con novedades es la 1.0.0-beta.0
- **THEN** el aviso dice «1.0.0-beta.0» y «The Beta Update»

#### Scenario: Sin nombre
- **WHEN** después sale una versión con novedades y sin nombre
- **THEN** el aviso dice su número y «Qué trae esta versión»

### Requirement: Imagen al compartir el historial
Una página del historial con alguna versión con nombre SHALL compartirse con la imagen de la más reciente de ellas, a 1200 por 630 y con su texto alternativo. Sin ninguna, SHALL llevar la de la web.

#### Scenario: Historial de la 1.x
- **WHEN** alguien pega el enlace de `/changelog/` en un chat
- **THEN** la tarjeta enseña «The Beta Update»

#### Scenario: Historial de la 0.x
- **WHEN** alguien pega el enlace de `/changelog/0.x/`
- **THEN** la tarjeta lleva la imagen de la web

### Requirement: El índice de la página no enseña su barra
Si «En esta página» no cabe en la ventana, SHALL poder desplazarse y SHALL seguir la lectura, sin enseñar una barra de desplazamiento propia. Sus enlaces SHALL medir lo mismo quepa o no.

#### Scenario: Cambiar de versión mayor
- **WHEN** en un ordenador se pasa de la 1.x a la 0.x con el desplegable
- **THEN** no aparece una barra junto al índice

#### Scenario: Índice largo
- **WHEN** se baja hasta la última versión de `/changelog/0.x/`, o se recorre el índice con el tabulador
- **THEN** el índice se desplaza y se ve el enlace que toca

### Requirement: La marca de lo que rompe no se repite
En el apartado «Cambios que rompen», una entrada SHALL NOT empezar por la marca «Cambio que rompe:», y su texto SHALL empezar en mayúscula. En los demás apartados la marca SHALL seguir, y `/changes.json` y `list_changes` SHALL conservar el texto entero.

#### Scenario: La beta
- **WHEN** se mira la 1.0.0-beta.0 en `/changelog/` y en `/en/changelog/`
- **THEN** bajo «Cambios que rompen» pone «Ninguno respecto a la 0.31.0.», y bajo «Breaking changes», «None compared with 0.31.0.»

#### Scenario: Una menor de la 0.x
- **WHEN** una entrada de «Novedades» lleva la marca
- **THEN** la marca se sigue leyendo, porque el apartado no lo dice

### Requirement: Los valores de base, en la hoja de estilos de la app
La guía de instalación SHALL dar un bloque con los valores de base (marca, gris, letras, tamaños, radios, sombras, espaciado y anchos), los colores con su nombre de Tailwind, para pegarlo en la hoja de estilos de la app, y SHALL decir que ahí se cambian. SHALL decir que sin él todo se ve igual y que, con él, la app deja de recibir los cambios de esos valores.

#### Scenario: Cambiar un tono
- **WHEN** alguien cambia `--brand-600` en el bloque que pegó
- **THEN** cambian todos los componentes que usan ese tono

### Requirement: Cambiar los colores de un texto largo
La guía de tipografía SHALL decir qué variables tiene `prose`, qué pinta cada una y cómo se cambian, con un ejemplo.

#### Scenario: Color de los puntos
- **WHEN** alguien busca en la guía cómo cambiar el color de los puntos de una lista
- **THEN** encuentra `--prose-bullets` y el código para ponerlo
