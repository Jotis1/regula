# mcp-server Specification

## Purpose
El servidor MCP remoto de Regula en regula.jotis.me/mcp: las herramientas de consulta sobre normas, componentes, tokens e iconos, los JSON públicos que lo alimentan y cómo se comprueba, para que un agente consulte la guía sin navegar la web.

## Requirements

### Requirement: Servidor MCP remoto
Regula SHALL servir un servidor MCP en `https://regula.jotis.me/mcp` por Streamable HTTP, sin sesión y sin autenticación. El servidor SHALL ser solo de consulta: ninguna herramienta SHALL escribir, borrar ni llamar a servicios externos. SHALL anunciarse con el nombre `regula` y la versión del contrato (requisito «Versión del contrato»).

#### Scenario: Conectar un cliente
- **WHEN** un cliente MCP envía `initialize` a `https://regula.jotis.me/mcp`
- **THEN** recibe el nombre `regula`, la versión del contrato y la capacidad de herramientas, sin pedir credenciales

#### Scenario: Listar herramientas
- **WHEN** el cliente pide `tools/list`
- **THEN** recibe las herramientas de normas, componentes, tokens, iconos y la búsqueda global, todas marcadas como de solo lectura

#### Scenario: Petición que no es MCP
- **WHEN** se abre `/mcp` con un `GET` desde el navegador
- **THEN** la respuesta es un error 405 con un enlace a `/start/mcp/`, no una página rota

### Requirement: Idioma de las herramientas
Los nombres de las herramientas y de sus parámetros SHALL ir en inglés, en `snake_case`, y sus descripciones SHALL ir en inglés. Los textos que devuelven SHALL ser los de la guía, en español o en el idioma que se pida con `lang` (`es` o `en`). Cada resultado SHALL llevar la URL absoluta de su página en la web, en ese idioma.

#### Scenario: Resultado con su página
- **WHEN** una herramienta devuelve la norma `NAM-001`
- **THEN** el resultado trae su enunciado en español y la URL `https://regula.jotis.me/standards/naming/#nam-001`

#### Scenario: Norma en inglés
- **WHEN** se llama a `get_standard` con `NAM-001` y `lang: "en"`
- **THEN** el resultado trae su enunciado en inglés y la URL `https://regula.jotis.me/en/standards/naming/#nam-001`

#### Scenario: Buscar en inglés
- **WHEN** se llama a `search` con `delete button` y `lang: "en"`
- **THEN** busca en los textos en inglés y los devuelve en inglés

### Requirement: Herramientas de normas
El servidor SHALL tener:
- `list_standards`: las áreas con sus normas (ID, título y nivel), con un filtro opcional por área;
- `get_standard`: una norma completa por su ID, sin distinguir mayúsculas.

Una norma completa SHALL traer los mismos campos que `/standards.json`, incluidas sus excepciones si las tiene.

#### Scenario: Leer una norma por ID
- **WHEN** se llama a `get_standard` con `git-001`
- **THEN** devuelve la norma de Conventional Commits con su nivel, a qué se aplica, el enunciado, el porqué, los ejemplos y cómo se verifica

#### Scenario: ID que no existe
- **WHEN** se llama a `get_standard` con `NAM-999`
- **THEN** devuelve un error de herramienta que dice que no existe y sugiere `list_standards`

#### Scenario: Norma con excepciones
- **WHEN** se llama a `get_standard` con `COD-009`
- **THEN** la norma trae sus excepciones, entre ellas los archivos especiales de Next

### Requirement: Herramientas de componentes
El servidor SHALL tener:
- `list_components`: los componentes con su grupo y su descripción, con un filtro opcional por grupo;
- `get_component`: la ficha de un componente por su nombre, sin distinguir mayúsculas.

La ficha SHALL traer la descripción, la guía de uso, las props (nombre, tipo, si es obligatoria, valor por defecto y descripción), los atributos nativos que reenvía (requisito «Atributos nativos de la ficha»), si necesita `client:*` en Astro y los fragmentos de Next y de Astro.

#### Scenario: Props de Button
- **WHEN** se llama a `get_component` con `button`
- **THEN** devuelve la ficha de `Button` con la prop `hierarchy` y sus valores `primary - secondary - tertiary - link-color - link-gray`, y los dos fragmentos de código

#### Scenario: Componente que no existe
- **WHEN** se llama a `get_component` con `Botón`
- **THEN** devuelve un error de herramienta con los nombres más parecidos

### Requirement: Atributos nativos de la ficha
Cada entrada de los atributos nativos de la ficha SHALL nombrar un elemento HTML al que el componente puede reenviarlos y los atributos propios de ese elemento que acepta su tipo. Los globales de HTML, `aria-*` y los eventos no SHALL listarse: se dan por incluidos. Si el tipo solo hereda los globales, la entrada SHALL tener el elemento sin determinar y ningún atributo; si no hereda nada, la lista SHALL ir vacía.

#### Scenario: Atributos nativos de Button
- **WHEN** se llama a `get_component` con `button`
- **THEN** los atributos nativos traen una entrada `button` con `type` y otra `a` con `target`, y ninguna lista `className`, `onClick` ni `aria-label`

#### Scenario: Atributos nativos de Input
- **WHEN** se llama a `get_component` con `Input`
- **THEN** los atributos nativos traen una entrada `input` con `placeholder` y `autoComplete`

#### Scenario: Solo atributos globales
- **WHEN** se llama a `get_component` con `TransparencyGrid`
- **THEN** los atributos nativos traen una sola entrada, sin elemento y sin atributos

#### Scenario: Componente sin atributos nativos
- **WHEN** se llama a `get_component` con `Avatar`
- **THEN** los atributos nativos son una lista vacía

### Requirement: Herramienta de tokens
El servidor SHALL tener `search_tokens`, que busca tokens por texto en su nombre, o en su uso, con un filtro opcional por categoría (`color`, `type`, `spacing`, `radius`, `width`, `shadow`, `blur`, las de `@jotis-me/tokens`). Cada token SHALL traer su nombre, su categoría, su uso y su valor, por tema cuando cambia entre temas.

#### Scenario: Texto secundario
- **WHEN** se llama a `search_tokens` con `text-secondary`
- **THEN** el primer resultado es el token `text-secondary` con su valor en claro y en oscuro

### Requirement: Herramienta de iconos
El servidor SHALL tener `search_icons`, que busca en las galerías de la web (iconos de línea, banderas, tipos de archivo, pagos y cursores) por nombre, en PascalCase o con guiones, y por título, sin tildes ni mayúsculas. Cada resultado SHALL traer su galería, su nombre, sus variantes y cómo se importa.

#### Scenario: Icono de buscar
- **WHEN** se llama a `search_icons` con `search-lg`
- **THEN** aparece `SearchLg` de la galería de línea con su import `import { SearchLg } from "@untitledui/icons"`

#### Scenario: Bandera por país
- **WHEN** se llama a `search_icons` con `españa` y la galería `flags`
- **THEN** aparece la bandera `es`

### Requirement: Búsqueda global
El servidor SHALL tener `search`, que busca un texto en normas, componentes, tokens e iconos a la vez y devuelve los resultados agrupados por tipo, con un máximo por grupo. Cada resultado SHALL decir qué herramienta da su detalle.

#### Scenario: Buscar «dominio inverso»
- **WHEN** se llama a `search` con `dominio inverso`
- **THEN** el grupo de normas trae `NAM-001` y dice que su detalle sale de `get_standard`

#### Scenario: Buscar «semánticos»
- **WHEN** se llama a `search` con `semánticos`
- **THEN** el grupo de normas trae `COL-001` y dice que su detalle sale de `get_standard`

### Requirement: Límites de las respuestas
Cada herramienta SHALL validar sus parámetros y responder con un error de herramienta, no con un fallo del servidor, si no son válidos. Las búsquedas SHALL devolver como mucho 20 resultados por defecto y 50 si se piden más. Una petición SHALL llevar como mucho 3 mensajes; con más, SHALL rechazarse entera con un error que dice el límite. Ninguna respuesta SHALL pasar de 500 kB.

#### Scenario: Parámetro inválido
- **WHEN** se llama a `search_icons` sin `query`
- **THEN** la respuesta es un error de herramienta que nombra el parámetro que falta

#### Scenario: Demasiados mensajes
- **WHEN** una petición trae 4 mensajes
- **THEN** la respuesta es un error que dice el límite, y no se ejecuta ninguno

#### Scenario: La petición más cara
- **WHEN** una petición trae 3 mensajes que piden todos los cambios desde la primera versión
- **THEN** la respuesta los trae enteros y pesa menos de 500 kB

### Requirement: Datos públicos en JSON
La web SHALL publicar, desde las fuentes de sus páginas:
- `/components.json`: cada componente con su grupo, su ficha, sus props y sus atributos nativos;
- `/tokens.json`: los tokens con sus valores por tema;
- `/icons.json`: las entradas de cada galería con su import.

Los nombres de campo SHALL ir en inglés. Cada JSON SHALL llevar `version` (la de Regula) y `apiVersion` (la del contrato). El MCP SHALL responder con ellos y con `/standards.json`, sin otra fuente.

#### Scenario: Mismo dato en la web y en el MCP
- **WHEN** cambia la descripción de `Button` en su ficha y se despliega
- **THEN** la página de `Button`, `/components.json` y `get_component` devuelven la descripción nueva

#### Scenario: Mismos atributos en la web y en el JSON
- **WHEN** se compara la línea de atributos reenviados de la página de un componente con su entrada en `/components.json`
- **THEN** nombran los mismos elementos y los mismos atributos

#### Scenario: Norma de diseño cambiada
- **WHEN** cambia el enunciado de una norma de tipografía y se despliega
- **THEN** la página, `/standards.json` y `get_standard` devuelven el enunciado nuevo

### Requirement: Servidor comprobado
Los tests SHALL ejercitar el servidor MCP con un cliente MCP real contra el manejador de `/mcp`: `initialize`, `tools/list` y al menos una llamada con éxito y una con error por cada herramienta. Tras desplegar, SHALL comprobarse a mano que un cliente se conecta a la URL pública.

#### Scenario: Test del manejador
- **WHEN** corre la suite de tests de la web
- **THEN** un cliente MCP conecta con el manejador, lista las herramientas y llama a cada una

### Requirement: Versión del contrato
El contrato del MCP (sus herramientas, sus parámetros y la forma de sus resultados) y el de los JSON públicos SHALL tener una versión SemVer propia, distinta de la de los paquetes. Mientras Regula esté en 0.x, SHALL ser también 0.x, y cada cambio SHALL subir la menor. Desde la `1.0.0`, añadir SHALL subir la menor, y quitar, renombrar o cambiar un significado SHALL subir la mayor. Este cambio SHALL dejarlo en `0.4.0`.

#### Scenario: Herramientas nuevas
- **WHEN** se despliega este cambio
- **THEN** el MCP anuncia `0.4.0` y cada JSON lleva `"apiVersion": "0.4.0"`

#### Scenario: Herramientas cambiadas sin subir la versión
- **WHEN** una PR añade o quita una herramienta del MCP y no cambia la versión del contrato
- **THEN** los tests fallan y dicen que hay que subir la versión

### Requirement: Deprecación en el contrato
Desde la primera beta, lo que se vaya a quitar del contrato SHALL marcarse antes como deprecado, con `Deprecated: use <lo que lo sustituye>` en su descripción, y SHALL seguir funcionando al menos durante una versión menor. Solo SHALL quitarse en la siguiente mayor. Antes de la beta SHALL poder quitarse sin ese aviso, y el historial SHALL decirlo.

#### Scenario: Herramienta que se va a quitar
- **WHEN** se decide quitar `search_icons` en favor de `search` después de la primera beta
- **THEN** una menor marca `search_icons` como deprecada y sigue respondiendo, y la mayor siguiente la quita

### Requirement: Historial del contrato
`/start/mcp/` SHALL enseñar el historial del contrato: cada versión con su fecha y lo que añadió, deprecó o quitó. La versión más reciente del historial SHALL ser la que anuncia el servidor. Las versiones que se anunciaron como `1.0.0`, `1.1.0` y `1.2.0` SHALL figurar como `0.1.0`, `0.2.0` y `0.3.0`.

#### Scenario: Historial al día
- **WHEN** se abre `/start/mcp/` tras desplegar este cambio
- **THEN** el historial trae `0.4.0`, con lo que se quita y lo que lo sustituye, y debajo `0.3.0`, `0.2.0` y `0.1.0`

### Requirement: Instrucciones del servidor
Al conectarse un cliente, el servidor SHALL mandar instrucciones en la respuesta a `initialize`. Las instrucciones SHALL pedir al agente que, antes de crear un componente, una pantalla o un estilo, busque en Regula con `search`, `list_components` o `get_component` y use lo que haya. También SHALL decir que las normas, también las de diseño, se consultan con `list_standards` y `get_standard`. SHALL estar en inglés, como las descripciones de las herramientas.

#### Scenario: Instrucciones al conectar
- **WHEN** un cliente MCP envía `initialize`
- **THEN** la respuesta trae `instructions`, que nombra `search` y `list_components` y pide buscar antes de crear un componente

### Requirement: Áreas en la descripción de list_standards
La descripción de `list_standards` y su texto en `/start/mcp/` SHALL nombrar todas las áreas de la guía, en su orden. SHALL salir de la misma lista que usa la guía, para que un área nueva aparezca sin tocar esos textos.

#### Scenario: Todas las áreas en la descripción
- **WHEN** el cliente pide `tools/list`
- **THEN** la descripción de `list_standards` nombra las 27 áreas, de `naming` a `agents`, y `/start/mcp/` nombra las mismas

#### Scenario: Área nueva
- **WHEN** una PR añade un área a la guía
- **THEN** la descripción de `list_standards` y `/start/mcp/` la nombran sin editar sus textos

### Requirement: Detalle de un área
`list_standards` SHALL admitir `detail`, un booleano opcional. Con un área, SHALL añadir el enunciado de cada norma y la referencia del área. Sin área, SHALL devolver un error de herramienta que pide una.

#### Scenario: Leer el color entero
- **WHEN** se llama a `list_standards` con `area: "color"` y `detail: true`
- **THEN** devuelve las normas de color con su enunciado, y la referencia con las excepciones de contraste

#### Scenario: Detalle sin área
- **WHEN** se llama a `list_standards` con `detail: true` y sin área
- **THEN** devuelve un error que pide un área y nombra las que hay

### Requirement: Referencia en JSON
Cada área de `/standards.json` con referencia SHALL llevarla en `reference`: sus secciones, con título, URL y texto en Markdown, incluido lo que dicen sus componentes. Los ejemplos dibujados SHALL llevar solo su frase. Si la referencia usa un componente del que no se sabe si aporta texto, los tests SHALL fallar y nombrarlo.

#### Scenario: Ejemplo dibujado
- **WHEN** un programa lee en `/standards.json` una norma con ejemplos dibujados
- **THEN** cada ejemplo trae su frase, sin el nombre del dibujo

#### Scenario: Componente sin clasificar
- **WHEN** una PR usa en una referencia un componente nuevo sin clasificar
- **THEN** los tests fallan y nombran el componente y el archivo

### Requirement: Origen de los datos del servidor
El servidor SHALL leer sus datos solo de producción, del mismo despliegue o del equipo local, diga lo que diga la petición.

#### Scenario: Dominio ajeno en la petición
- **WHEN** llega una petición con un `Host` que no es del proyecto
- **THEN** los datos salen de producción y no se pide nada a ese dominio

#### Scenario: Vista previa
- **WHEN** se llama al `/mcp` de una vista previa
- **THEN** responde con los datos de esa vista previa

### Requirement: Herramienta de cambios entre versiones
El servidor SHALL tener `list_changes`, que recibe la versión de Regula que usa una app y devuelve los cambios de cada versión posterior, de la más nueva a la más antigua, y cuáles de ellas rompen algo. SHALL aceptar la versión con `^`, `~` o `v` delante. Con un componente, SHALL dejar solo las entradas que lo nombran y decir cuántas ha dejado fuera.

#### Scenario: App desactualizada
- **WHEN** se llama a `list_changes` con `from: "0.16.2"` y la última es la 0.19.0
- **THEN** devuelve los cambios de la 0.17.0, la 0.18.0, la 0.18.1 y la 0.19.0, no los de la 0.16.2, y nombra la 0.19.0 entre las que rompen algo

#### Scenario: App al día
- **WHEN** `from` es la última versión publicada
- **THEN** devuelve una lista vacía y dice cuál es la última, sin error

#### Scenario: Un solo componente
- **WHEN** se llama con `from: "0.18.0"` y `component: "multiselect"`
- **THEN** devuelve la entrada de la 0.19.0 que lo nombra y cuántas entradas ha dejado fuera

#### Scenario: Rango de package.json
- **WHEN** `from` es `^0.16.2`
- **THEN** responde lo mismo que con `0.16.2`

#### Scenario: Versión que no se entiende
- **WHEN** `from` es `latest`, o es mayor que la última publicada
- **THEN** devuelve un error de herramienta que dice cuál es la última y qué formato espera

### Requirement: Historial en JSON
La web SHALL publicar `/changes.json` con todas las versiones, sus paquetes y sus entradas, cada una con su tipo, su texto en Markdown y si rompe algo. SHALL salir de los mismos CHANGELOG que `/changelog/`, y `list_changes` SHALL leer de él. Una entrada SHALL contar como que rompe solo si es de una versión mayor o lleva la marca «Cambio que rompe».

#### Scenario: Versión nueva
- **WHEN** se publica una versión y se despliega la web
- **THEN** `/changelog/`, `/changes.json` y `list_changes` la traen con las mismas entradas

#### Scenario: Entrada marcada
- **WHEN** una entrada empieza por «**Cambio que rompe:**»
- **THEN** en el JSON lleva `breaking: true`

### Requirement: Instrucciones para actualizar
Las instrucciones que el servidor manda al conectarse SHALL pedir al agente que, antes de actualizar Regula en una app, mire la versión instalada, llame a `list_changes` con ella y lea la guía `update` con `get_guide`.

#### Scenario: Instrucciones al conectar
- **WHEN** un cliente MCP envía `initialize`
- **THEN** las `instructions` nombran `list_changes` y la guía `update`, y dicen de dónde sacar la versión instalada

### Requirement: Búsqueda con frases
Cuando ningún resultado contiene todas las palabras, las búsquedas del servidor SHALL devolver los que contienen más, sin contar las palabras de menos de cuatro letras. Entre los que coinciden por su texto, SHALL ir antes el que empieza por lo buscado.

#### Scenario: Frase
- **WHEN** se llama a `search` con «elegir una fecha»
- **THEN** `DatePicker` está entre los componentes

#### Scenario: Nombre en español
- **WHEN** se llama a `search` con «botón»
- **THEN** `Button` es el primer componente

#### Scenario: Nada parecido
- **WHEN** ninguna palabra está en el catálogo
- **THEN** la respuesta sale vacía

### Requirement: Tipos de las props en la ficha
La ficha de `get_component` y de `/components.json` SHALL traer en `types` los mismos tipos que explica la página del componente: su nombre y, si es un objeto, sus campos con tipo, si son obligatorios y descripción; si es una unión, lo que admite. Sin ninguno, la lista SHALL ir vacía.

#### Scenario: Construir una terminal solo con el MCP
- **WHEN** se llama a `get_component` con `Terminal`
- **THEN** `types` trae `TerminalItem`, `TerminalOutput`, `TerminalTask`, `TerminalDiff` y `TerminalPart` con sus campos

#### Scenario: Componente sin tipos propios
- **WHEN** se llama a `get_component` con `Kbd`
- **THEN** `types` es una lista vacía

### Requirement: Herramienta de guías
El servidor SHALL tener `get_guide`. Sin nombre SHALL devolver las guías de la web con su título, su descripción y su enlace. Con nombre, SHALL devolver la guía entera en Markdown, con su código. El texto SHALL salir del mismo archivo que pinta la web.

#### Scenario: Cómo se instala
- **WHEN** se llama a `get_guide` con `install`
- **THEN** devuelve los pasos de Next.js y de Astro, con el código del layout y de la hoja de estilos

#### Scenario: Una guía que no existe
- **WHEN** se llama a `get_guide` con un nombre desconocido
- **THEN** devuelve un error de herramienta con los nombres que hay

### Requirement: Las guías se encuentran
`search` SHALL buscar también en las guías y decir que su detalle sale de `get_guide`. Las instrucciones del servidor SHALL decir que una app nueva empieza por `get_guide` con `install`.

#### Scenario: Buscar cómo instalar
- **WHEN** se llama a `search` con `instalar Next.js`
- **THEN** el grupo de guías trae la de instalación

### Requirement: Las guías en un JSON público
La web SHALL publicar `/guides.json`, con el nombre, el título, la descripción, el enlace y el Markdown de cada guía. SHALL llevar la versión del contrato, como los demás JSON.

#### Scenario: Una guía nueva
- **WHEN** se añade una página a las guías
- **THEN** sale en `/guides.json` y en `get_guide` sin tocar el servidor

### Requirement: Las excepciones se leen con su área
`list_standards` con `detail` SHALL traer las excepciones de cada norma que las tenga.

#### Scenario: El área de marca
- **WHEN** se llama a `list_standards` con `area: "brand"` y `detail: true`
- **THEN** `BRA-001` trae la excepción de la web de un cliente

### Requirement: Un índice de normas ligero
`list_standards` sin `area` SHALL dar cada área con su identificador, su título y su dirección, y una línea por norma con su identificador y su título. SHALL ocupar menos de 25.000 caracteres con todas las normas.

#### Scenario: Pedir el índice
- **WHEN** se llama a `list_standards` sin argumentos
- **THEN** salen todas las normas, y la respuesta no pasa del límite

### Requirement: Norma retirada en el MCP
`get_standard` con el identificador de una norma retirada SHALL dar la norma que la sustituye y decir que el identificador pedido se retiró.

#### Scenario: Una norma que se juntó con otra
- **WHEN** se llama a `get_standard` con `ICN-006`
- **THEN** devuelve `ICN-002` y avisa del cambio

### Requirement: Los componentes se encuentran por sus otros nombres
`search` SHALL encontrar un componente por los nombres con que se le conoce en otros sistemas, en inglés y en español.

#### Scenario: Nombre de otro sistema
- **WHEN** se busca `switch`, `drawer`, `combobox`, `stepper` o `snackbar`
- **THEN** salen `Toggle`, `Slideout`, `Autocomplete`, `ProgressSteps` y `ToastProvider`

#### Scenario: En español
- **WHEN** se busca «contraseña», «cargando» o «estado vacío»
- **THEN** salen `Input`, `Spinner` y `EmptyState`

### Requirement: Buscar en plural
Cuando una búsqueda no encuentra nada tal como se ha escrito, el servidor SHALL probar cada palabra en singular, en inglés y en español, antes de buscar por palabras sueltas.

#### Scenario: Plural en inglés
- **WHEN** se busca `cards`, `drawers`, `switches` o `notifications`
- **THEN** salen `Card`, `Slideout`, `Toggle` y `Notification`

#### Scenario: Palabra que acaba en s
- **WHEN** se busca `progress`
- **THEN** salen los mismos componentes que antes de este cambio

### Requirement: Los alias pesan más que la descripción
Un componente que tiene lo buscado entre sus alias SHALL salir antes que otro que solo lo tiene en su descripción, y después de los que lo tienen en el nombre.

#### Scenario: Nombre de otro sistema
- **WHEN** se busca `side panel`
- **THEN** `Slideout` es el primer componente

### Requirement: Búsquedas habituales comprobadas
Un test SHALL comprobar sobre el catálogo real una lista de búsquedas habituales con el componente que tiene que salir entre los cinco primeros, y las que no deben devolver ninguno.

#### Scenario: Cifra destacada
- **WHEN** se busca `kpi`
- **THEN** sale `MetricCard`

#### Scenario: Lo que Regula no tiene
- **WHEN** se busca `stack`
- **THEN** no sale ningún componente

### Requirement: Los JSON públicos en inglés
La web SHALL publicar en `/en/` los JSON públicos que llevan textos de la guía, con los mismos campos y los textos en inglés. Los de la raíz SHALL seguir en español. Los ID, los nombres y los niveles SHALL ser los mismos en los dos.

#### Scenario: Mismas normas
- **WHEN** se comparan `/standards.json` y `/en/standards.json`
- **THEN** traen las mismas normas, con los mismos ID y niveles, y cambian solo los textos y las URL

### Requirement: Normas de composición antes de una pantalla
Las instrucciones del servidor SHALL decir que se lean las normas de composición antes de componer una pantalla. `list_standards` SHALL decir cuáles son obligatorias y cuáles recomendaciones, y que de estas uno se puede apartar con un motivo. `get_guide` con el nombre de una receta retirada SHALL decir dónde está lo que traía.

#### Scenario: Una portada
- **WHEN** un agente va a componer una portada y sigue las instrucciones
- **THEN** lee las normas de composición y no recibe un orden ni una forma para la página

#### Scenario: Una receta que ya no está
- **WHEN** se llama a `get_guide` con `management-list`
- **THEN** la respuesta nombra la ficha de `Table` y las normas de composición
