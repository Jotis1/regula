## ADDED Requirements

### Requirement: Aspecto y tipo
La prop que cambia el aspecto de un componente sin cambiar qué es SHALL llamarse `variant`, y la que dice qué cosa es, `type`. El aspecto de una de sus partes SHALL acabar en `Variant`. `hierarchy` SHALL decir la importancia de un botón; `layout`, cómo se colocan las partes; y `theme`, el tono.

#### Scenario: Lo mismo en tres componentes
- **WHEN** se piden `Alert`, `Banner` y `Testimonial` a todo el ancho
- **THEN** los tres llevan `variant="full"`

#### Scenario: Nombre anterior
- **WHEN** una app escribe `type="pill"` en `Badge`
- **THEN** la compilación falla con un error de tipo

### Requirement: Valores que dicen lo que son
Ningún valor de una prop SHALL ser un número de catálogo. Cada valor de `variant` y de `type` SHALL llevar una línea que diga qué es, salvo en `Input` y `ChatBadge`. Esa línea SHALL verse en el editor, en la ficha y en `get_component`.

#### Scenario: Elegir un pie sin verlo
- **WHEN** un agente pide `Footer` con `get_component`
- **THEN** lee qué lleva cada valor, como `columns-newsletter`, y puede elegir sin ver el dibujo

#### Scenario: Valor sin explicar
- **WHEN** se añade un valor a `variant` sin su línea
- **THEN** los tests fallan

### Requirement: Un nombre para cada gesto
Elegir un valor SHALL usar `value` y `onChange`, también en `Dropdown` y en las secciones de `ContextMenu`; dar formato a un número, `format`; la entrada y la salida de una pieza del directo, `motion`; el sitio de una cifra, `valuePosition`; y un campo con un icono a cada lado, `iconLeading` e `iconTrailing`.

#### Scenario: Menú de elección única
- **WHEN** se pinta un `Dropdown` con `value="fecha"` y se elige otra opción
- **THEN** `onChange` recibe el valor de esa opción

### Requirement: Aviso de copiado en un campo
Cuando el elemento con `copyAttribute` envuelve un campo, `CopyTooltip` SHALL poner su aviso junto a la caja del campo, sin contar la etiqueta ni la ayuda.

#### Scenario: Campo con etiqueta
- **WHEN** se pulsa «Copiar» en un `Input` con etiqueta, dentro de un bloque con `data-copy`
- **THEN** «Copiado» sale centrado sobre la caja del campo, entre la etiqueta y el campo o tapando la etiqueta, y no por encima de ella

## MODIFIED Requirements

### Requirement: Familia Stream para directos
Los componentes de Stream SHALL pintarse siempre con el tema oscuro, sea cual sea el tema de la página; lo que aparece o se va SHALL entrar en 250 ms con fundido y 8px de subida y salir en 200 ms, solo con fundido si el usuario pide movimiento reducido; las cifras de reloj SHALL usar números tabulares; los textos que llegan del público SHALL pintarse como texto plano; y los lienzos de tamaño fijo SHALL medir su tamaño de Twitch multiplicado por `scale`.

#### Scenario: Oscuro en una página clara
- **WHEN** se pinta `StreamAlert` dentro de una página en tema claro
- **THEN** la tarjeta usa los valores oscuros de los tokens

#### Scenario: Entrada con movimiento reducido
- **WHEN** se pinta `StreamAlert` con `motion="enter"` y `prefers-reduced-motion: reduce`
- **THEN** la tarjeta aparece con fundido y sin desplazamiento

#### Scenario: Cuenta atrás
- **WHEN** se pinta `StreamCountdown` con `seconds={90}`
- **THEN** muestra "01:30", lleva `role="timer"` y `aria-live="off"`, y al llegar a "00:00" se queda ahí

#### Scenario: Mensaje con HTML
- **WHEN** `ChatBox` recibe un mensaje con `text="<b>hola</b>"`
- **THEN** se ve el texto literal `<b>hola</b>`, sin negrita

#### Scenario: Escena escalada
- **WHEN** se pinta `StreamScene` con `scale={0.5}`
- **THEN** ocupa 960×540 px

#### Scenario: En directo sin rojo
- **WHEN** se pinta `StreamStatus` con `status="live"`
- **THEN** el punto usa `fg-success-secondary` y va junto a la palabra "En directo"

### Requirement: Anterior y siguiente
`Pager` SHALL pintar al final de una página una navegación «Anterior y siguiente» con hasta dos enlaces, cada uno con su dirección y el nombre de la página a la que lleva. Sin ninguno de los dos, no SHALL pintar nada. El alto de cada enlace SHALL ser el de su contenido, en cualquier ancho.

#### Scenario: Solo siguiente
- **WHEN** se pinta un `Pager` con `next={{ href: "/b/", label: "Button group" }}` y sin `previous`
- **THEN** hay una navegación llamada «Anterior y siguiente» con un solo enlace, que lleva a `/b/` y dice «Siguiente» y «Button group»

#### Scenario: En un móvil
- **WHEN** se pinta un `Pager` con los dos enlaces en una pantalla de 390 px
- **THEN** van uno encima del otro y miden de alto lo mismo que en escritorio

### Requirement: Pestañas verticales
`Tabs` SHALL admitir `orientation="vertical"`, que apila las pestañas y se recorre con ↑ y ↓, y los tipos `button-minimal` y, solo en vertical, `line`. Por debajo del ancho de escritorio, las pestañas verticales SHALL pasar a un desplegable con las mismas opciones. Sin las props nuevas, `Tabs` SHALL comportarse como hasta ahora.

#### Scenario: Vertical
- **WHEN** se pinta un `Tabs` con `orientation="vertical"` y `variant="line"` y se pulsa ↓ sobre la primera pestaña
- **THEN** la lista tiene `aria-orientation="vertical"`, pasa a la segunda pestaña y la actual lleva una raya vertical de 2px en `fg-brand-primary`

#### Scenario: En móvil
- **WHEN** se pinta en vertical a 390px
- **THEN** en lugar de las pestañas se ve un desplegable con la actual elegida, y elegir otra cambia el panel

### Requirement: Pestañas que navegan
Cuando todos los elementos de `Tabs` llevan `href`, `Tabs` SHALL pintarse como una navegación de enlaces con el mismo aspecto que las pestañas, sin `tablist`, con `aria-current` en el actual: `location` si su `href` es un ancla y `page` si no.

#### Scenario: Índice de la página
- **WHEN** se pinta `Tabs` en vertical con `variant="line"`, tres elementos con `href` de ancla y el segundo como actual
- **THEN** es una `<nav>` con nombre y tres enlaces, el segundo con `aria-current="location"` y la raya de 2 px a su izquierda, y no hay ningún elemento con `role="tab"`

#### Scenario: Sin href
- **WHEN** se pinta `Tabs` sin `href` en sus elementos
- **THEN** el HTML es el mismo que antes de este cambio

#### Scenario: Enlaces en vertical y en móvil
- **WHEN** se pinta en vertical a 390 px un `Tabs` con `href` en todos sus elementos
- **THEN** sigue siendo la lista de enlaces, sin pasar al desplegable de las pestañas verticales

### Requirement: Variantes de navegación
`SidebarNav` SHALL ofrecer los tipos simple, dos niveles, estrecho, secciones con divisores y secciones con subtítulos, con submenús desplegables, las tarjetas destacadas del Figma y la tarjeta de cuenta abierta y cerrada. `Breadcrumbs` SHALL ofrecer el divisor chevron y barra, y los tipos texto, texto con línea, botón y desplegables de cuenta. `Pagination` SHALL ofrecer los diez tipos del Figma en forma cuadrada y circular.

#### Scenario: Barra estrecha
- **WHEN** se pinta `SidebarNav` con `variant="slim"`
- **THEN** solo enseña iconos, cada uno con su nombre en un tooltip, y el submenú se abre en un segundo panel

#### Scenario: Paginación de tarjeta
- **WHEN** se pinta `Pagination` con `variant="card-minimal"` y `align="right"`
- **THEN** se ve el texto «Página 2 de 10» y los botones anterior y siguiente alineados a la derecha

### Requirement: Submenús nativos de la navegación lateral
`SidebarNav` SHALL admitir `disclosure="native"`, con el que cada elemento con `children` de los tipos `simple`, `sections-dividers` y `sections-subheadings` SHALL pintarse como `<details>` con su `<summary>` y abrirse y cerrarse sin JavaScript, con el mismo aspecto que con `disclosure="script"`. SHALL estar abierto de inicio el elemento que lleva `defaultOpen` o el que contiene el activo. Sin la prop, `SidebarNav` SHALL comportarse como hasta ahora.

#### Scenario: Sin JavaScript
- **WHEN** se pinta en el servidor un `SidebarNav` con `disclosure="native"` y dos grupos, el segundo con el elemento activo, y se abre la página con el JavaScript desactivado
- **THEN** el segundo grupo se ve abierto con el activo marcado con `aria-current="page"`, y el primero se abre y se cierra al pulsar su título

#### Scenario: Sin la prop
- **WHEN** se pinta `SidebarNav` sin `disclosure`
- **THEN** el HTML es el mismo que antes de este cambio

#### Scenario: Tipos con segundo panel
- **WHEN** se pinta `SidebarNav` con `variant="slim"` y `disclosure="native"`
- **THEN** se comporta como con `disclosure="script"`

### Requirement: Carrusel en tira
`Carousel` SHALL admitir `variant="strip"`, que enseña las diapositivas en una fila que se desplaza en horizontal, se detiene en cada una y deja ver parte de la siguiente, sin flechas y sin JavaScript para desplazarse.

#### Scenario: Deslizar
- **WHEN** a 390 px se pinta un `Carousel` con `variant="strip"` y seis diapositivas, con el JavaScript desactivado
- **THEN** se ve la primera entera y parte de la segunda, la fila se desplaza con el dedo y se detiene en cada diapositiva, y no hay flechas

#### Scenario: Lista con nombre
- **WHEN** un lector de pantalla llega a la tira
- **THEN** la anuncia como lista con su nombre y seis elementos

### Requirement: Puntos de la tira hasta el final
En `Carousel` con `variant="strip"`, los puntos SHALL marcar el último al llegar al final de la fila. Si todas las diapositivas caben a la vez, no SHALL haber puntos.

#### Scenario: Pantalla ancha
- **WHEN** caben cuatro de cinco diapositivas y la fila se desplaza hasta el final
- **THEN** se marca el quinto punto

### Requirement: Tarjetas de marketing
Regula SHALL ofrecer las tarjetas de marketing del Figma con su variante de escritorio y móvil:
- `BlogPostCard`, en sus ocho tipos, vertical y horizontal;
- `SubscribeCard`, default y con línea;
- `PricingCard`, en sus diez tipos;
- `TeamMemberCard`, en sus siete tipos;
- `Testimonial`, la cita con imagen, flotante o a todo el ancho, en `sm` y `md`;
- `JobPostCard`, simple y en sus dos tipos de tarjeta.

#### Scenario: Tarjeta de precio
- **WHEN** se pinta `PricingCard` con `variant="badge"`, un precio y una lista de ventajas
- **THEN** se ve el badge del plan, el precio con su periodo y cada ventaja con un `CheckItem`

### Requirement: Variantes de avatar
`Avatar` SHALL ofrecer, además de los estados en línea y desconectado, la insignia de verificado, un contador y un avatar pequeño de empresa en la esquina, en sus seis tamaños, y sin foto ni iniciales SHALL pintar el icono de usuario. `AvatarGroup` SHALL ofrecer un botón de añadir al final, con nombre accesible. `AvatarLabel` SHALL ofrecer los tamaños `sm`, `md` y `lg`.

#### Scenario: Verificado
- **WHEN** se pinta `Avatar` con `badge="verified"`
- **THEN** lleva en la esquina la marca de verificado del Figma, con un texto para lectores que lo dice

#### Scenario: Añadir al grupo
- **WHEN** se pinta `AvatarGroup` con `onAdd` y `labels={{ add: "Invitar" }}`
- **THEN** al final hay un botón redondo con el icono de más que se llama «Invitar»

### Requirement: Botones de redes y de tiendas
`SocialButton` SHALL pintar el botón de inicio de sesión de Google, Facebook, Apple, X, Figma y Dribbble en `md` y `lg`, con texto o solo logo, y en los temas marca, gris y color. `SocialButtonGroup` SHALL agruparlos en fila o en columna. `AppStoreBadge` SHALL pintar el badge de Google Play, App Store, Mac App Store, Galaxy Store y AppGallery en `md` y `lg`, relleno o con contorno, como enlace.

#### Scenario: Botón de Google
- **WHEN** se pinta `SocialButton` con `provider="google"` y `variant="gray"`
- **THEN** es un botón con el logo de Google y el texto por defecto en castellano para entrar con Google

#### Scenario: Badge de tienda
- **WHEN** se pinta `AppStoreBadge` con `store="app-store"` y `href`
- **THEN** es un enlace con el badge de App Store cuyo nombre accesible dice la tienda

### Requirement: Variantes de progreso y slider
`ProgressBar` SHALL ofrecer la etiqueta flotante encima y debajo. `Slider` SHALL ofrecer el rango con dos mandos, la etiqueta debajo y la flotante encima con tooltip, manejable con el teclado en los dos mandos. Con la etiqueta debajo, `Slider` SHALL reservar solo el alto que esta ocupa.

#### Scenario: Rango
- **WHEN** el usuario mueve con las flechas el mando izquierdo de un `Slider` con `range`
- **THEN** cambia solo el mínimo, que nunca pasa del máximo, y cada mando tiene su nombre accesible

#### Scenario: Etiqueta debajo
- **WHEN** se pinta un `Slider` con `valuePosition="bottom"`
- **THEN** la caja del componente termina donde termina la etiqueta, con un píxel de diferencia como mucho

### Requirement: Progreso que se lee bien
`ProgressBar` SHALL enseñar y anunciar el porcentaje sin decimales, y su burbuja no SHALL salirse de la barra por los lados. En `ProgressCircle`, una etiqueta larga SHALL quedar dentro del anillo.

#### Scenario: Un tercio
- **WHEN** `ProgressBar` recibe 33,333
- **THEN** se lee «33%»

#### Scenario: Al final
- **WHEN** `ProgressBar` con `valuePosition="top-floating"` llega a 100
- **THEN** la burbuja queda entera dentro del ancho de la barra

### Requirement: Fondos y marcos
`BackgroundPattern` SHALL ofrecer también el patrón tech grid. `BackgroundOverlay` SHALL pintar las capas de fondo del Figma (sólida, degradado y transparente, con desenfoque opcional) que se ponen detrás de un modal o una imagen. `CreditCard` SHALL ofrecer los trece temas del Figma. `BrowserFrame` SHALL ofrecer Safari, minimal monocromo y minimal en color, en claro y oscuro. `FeaturedIcon` SHALL ofrecer los estilos light, gradient, dark, modern, modern neue y outline.

#### Scenario: Tema de tarjeta
- **WHEN** se pinta `CreditCard` con `variant="gradient-strip-vertical"`
- **THEN** la tarjeta lleva la banda vertical con degradado del Figma

### Requirement: Encuesta y predicción del directo
`StreamPoll` SHALL enseñar una encuesta o una predicción con su título, cada opción con su cifra, su porcentaje y su barra, y el tiempo que queda a partir de `seconds`. Bloqueada, SHALL decir «Votación cerrada». Terminada, SHALL marcar la opción ganadora y decir cuál ha ganado. En una predicción, SHALL enseñar además cuánta gente ha apostado en cada opción. La entrada y la salida SHALL ir en `motion`.

#### Scenario: Encuesta en marcha
- **WHEN** se pinta `StreamPoll` con `type="poll"`, «Sí» a 12 votos, «Ni loco» a 30 y `seconds={42}`
- **THEN** enseña «Encuesta», «Quedan 0:42», «Sí» con 29 % y «Ni loco» con 71 %

#### Scenario: Predicción bloqueada
- **WHEN** se pinta `StreamPoll` con `type="prediction"` y `state="locked"`
- **THEN** enseña «Predicción», «Votación cerrada», los puntos de cada opción y cuántas personas han apostado

#### Scenario: Resultado
- **WHEN** se pinta `StreamPoll` con `state="ended"` y `winnerId` en «Ni loco»
- **THEN** «Ni loco» lleva la marca de ganadora con su barra en índigo, las demás barras quedan apagadas y el pie dice «Ha ganado Ni loco»

#### Scenario: Sin votos
- **WHEN** todas las opciones están a 0
- **THEN** todas enseñan 0 % y ninguna barra tiene relleno

### Requirement: Escena con el chat al lado
`StreamScene` SHALL admitir un contenido al lado, como el chat, y hasta tres datos con su rótulo en el pie. Sin ellos, SHALL verse como antes.

#### Scenario: Pausa con chat
- **WHEN** se pinta `StreamScene` con `type="brb"`, un `ChatBox` al lado y tres datos
- **THEN** el título y la cuenta van a la izquierda, el chat a la derecha y los tres datos abajo, sin taparse

#### Scenario: Escena de siempre
- **WHEN** se pinta `StreamScene` sin contenido al lado y sin datos
- **THEN** se ve centrada y con el pie del canal

### Requirement: Cifras y barras del directo
En los componentes de Stream, una cifra o una barra SHALL ir hasta su valor nuevo en 300 ms como mucho cuando cambia el dato, y al momento con movimiento reducido. La cifra de una alerta SHALL contar desde cero solo cuando la alerta entra. Un lector de pantalla SHALL encontrar siempre el valor final.

#### Scenario: Meta que sube
- **WHEN** `current` de `StreamGoal` pasa de 840 a 900
- **THEN** la cifra y la barra van juntas hasta 900, y un lector de pantalla no encuentra ningún valor intermedio

#### Scenario: Alerta que entra
- **WHEN** se pinta un raid de 1.284 con `motion="enter"` y movimiento reducido
- **THEN** se lee 1.284 desde el principio

### Requirement: Slider en un formulario
`Slider` SHALL admitir `disabled` y `name`. Con `range` SHALL enviar dos campos con ese nombre, el mínimo y el máximo. Los lectores de pantalla SHALL decir el valor con el texto de `valueText` o, sin él, con el de `format` cuando sea texto.

#### Scenario: Porcentaje
- **WHEN** se pinta un `Slider` en 40 cuyo `format` escribe «40 %»
- **THEN** el mando se anuncia como «40 %»

#### Scenario: Desactivado
- **WHEN** se pulsa la flecha derecha en un `Slider` con `disabled`
- **THEN** su valor no cambia y no se envía con el formulario

### Requirement: El buscador de la navegación lateral avisa
`SidebarNav` con `search` SHALL llamar a `onSearchChange` con el texto cada vez que cambia. En `sections-subheadings`, la lupa SHALL enseñar el campo y darle el foco.

#### Scenario: Escribir
- **WHEN** se escribe «inf» en el buscador
- **THEN** `onSearchChange` recibe «inf»

#### Scenario: Lupa
- **WHEN** se pulsa la lupa de `sections-subheadings`
- **THEN** sale el campo de búsqueda, con el foco dentro

### Requirement: Buscador de FilterBar solo si se pide
`FilterBar` SHALL pintar el buscador solo con `search`, `searchValue` u `onSearchChange`, en todos sus tipos.

#### Scenario: Barra simple sin búsqueda
- **WHEN** se pinta `variant="simple"` sin ninguna de las tres
- **THEN** no hay buscador

### Requirement: Textos de FilterBar
`labels` de `FilterBar` SHALL admitir todos los textos que trae, también los de `advanced`.

#### Scenario: App en inglés
- **WHEN** se pinta `variant="advanced"` con todos sus `labels` en inglés
- **THEN** no queda ningún texto en español

### Requirement: Gráfica sin datos
Sin datos, `LineChart`, `BarChart`, `PieChart` y `RadarChart` SHALL enseñar «Sin datos» o el contenido de `empty`, sin una escala inventada y con el mismo alto.

#### Scenario: Sin etiquetas
- **WHEN** `LineChart` recibe `categories` vacío
- **THEN** se lee «Sin datos» y no hay números en el eje

#### Scenario: Circular a cero
- **WHEN** todas las porciones de `PieChart` valen 0
- **THEN** se ve un anillo gris y se lee «Sin datos»

### Requirement: Pie que cabe
`Footer` SHALL enseñar sus columnas, su marca y su bloque lateral sin que se pisen ni se salgan, desde 320 px y en todos sus tipos. Los enlaces legales SHALL saltar de línea si no caben. Un enlace con `onClick` en lugar de `href` SHALL ser un botón con el mismo aspecto.

#### Scenario: En una tableta
- **WHEN** se pinta `Footer` `columns-newsletter` con cinco columnas a 768 px
- **THEN** ningún texto se pisa y la página no se desplaza de lado

#### Scenario: Enlaces legales largos
- **WHEN** los tres enlaces legales no caben en una línea a 320 px
- **THEN** saltan de línea dentro del pie

#### Scenario: Configurar cookies
- **WHEN** un enlace legal lleva `onClick`
- **THEN** es un botón y al pulsarlo se llama a la función

### Requirement: Tarjetas de marketing con contenido real
En las tarjetas de marketing, una palabra larga SHALL partirse dentro de la tarjeta, el foco SHALL verse entero, una imagen dentro de `<picture>` SHALL llenar su marco y el nombre de la persona, del plan o del puesto SHALL leerse completo. El autor y la categoría de `BlogPostCard` SHALL verse aunque no haya imagen.

#### Scenario: Foco en una entrada
- **WHEN** se llega con Tab a un `BlogPostCard` con `variant="card"`
- **THEN** se ve el anillo de foco

#### Scenario: Biografía larga
- **WHEN** un `TeamMemberCard` `image-glass-floating` de 280 px lleva cinco líneas de texto
- **THEN** la tarjeta crece y el nombre se ve entero

#### Scenario: Foto al lado
- **WHEN** se pinta `TeamMemberCard` `image-left` a 1200 px
- **THEN** la foto va al lado del texto

### Requirement: El error de un grupo de opciones se ve
`RadioGroup` con `error` SHALL marcar en rojo el borde de sus opciones sin elegir, en la lista y en tarjetas, lleve texto el error o no.

#### Scenario: Error sin texto en tarjetas
- **WHEN** `RadioGroup` recibe `variant="card"` y `error={true}`
- **THEN** las tarjetas llevan el borde de error

### Requirement: Textos de cada componente sustituibles
Todo texto propio de un componente SHALL poder cambiarse en él, con `labels`, y lo que llegue por ahí SHALL mandar sobre el proveedor y sobre el catálogo `es`. En un Server Component, que no ve el proveedor, esa SHALL ser la forma de cambiar sus textos.

#### Scenario: Un caso suelto
- **WHEN** dentro de un `RegulaMessages` en inglés se pinta `<Pagination labels={{ previous: "Atrás" }} />`
- **THEN** el botón de la página anterior dice «Atrás» y el resto, lo del proveedor

#### Scenario: Server Component
- **WHEN** un Server Component de Next pinta `<Spinner labels={{ loading: "Loading…" }} />`
- **THEN** su texto accesible es «Loading…»
