# component-library Specification

## Purpose
Da a las apps de la suite los componentes de la guía de diseño ya construidos en React, con la API, los estados y las reglas de sus fichas, para usarlos igual en Next.js y en Astro sin rediseñarlos en cada proyecto.

## Requirements

### Requirement: Catálogo completo de componentes
La librería SHALL exportar cada componente del catálogo del sistema, con su tipo de props, y el catálogo SHALL ser el mismo en el paquete, en la web y en el artefacto generado. El catálogo parte de los 74 componentes de la guía original y crece con cada cambio que añade uno.

#### Scenario: Exportaciones
- **WHEN** se lista lo que exporta el punto de entrada del paquete
- **THEN** aparecen, como mínimo, Accordion, ActivityFeed, ActivityGauge, Alert, AppIcon, AppStoreBadge, Avatar, AvatarGroup, AvatarLabel, AvatarProfilePhoto, BackgroundOverlay, BackgroundPattern, Badge, BadgeGroup, Banner, BarChart, BlogPostCard, Breadcrumbs, BrowserFrame, Button, ButtonGroup, ButtonUtility, CalendarView, CardHeader, Carousel, ChartLegend, ChartMarker, CheckIcon, CheckItem, Checkbox, CloseButton, CodeSnippet, ColorPicker, ColorPickerDropdown, CommandMenu, CompareSlider, ContentDivider, ContextMenu, CopyTooltip, CreditCard, DatePicker, Disclosure, Dropdown, EmptyState, ExampleCard, FeaturedIcon, FileUpload, FilterBar, FilterMenu, FilterPanel, Footer, HeaderNav, HelpIcon, IconTile, InlineCTA, Input, JobPostCard, Kbd, LaptopMockup, LineChart, LinkCard, Message, MessageInput, MetricCard, Modal, MultiSelect, Notification, NumberInput, PageHeader, Pager, Pagination, PaginationDots, PhoneMockup, PieChart, PricingCard, ProgressBar, ProgressCircle, ProgressSteps, RadarChart, Radio, RadioGroup, Rating, RatingBadge, ScaledPreview, ScreenMockup, SectionFooter, SectionHeader, SectionLabel, Select, SidebarNav, Skeleton, Slideout, Slider, SocialButton, SocialButtonGroup, Spinner, Spotlight, SubscribeCard, Table, Tabs, Tag, TagInput, TeamMemberCard, Testimonial, TextEditor, Textarea, Toggle, TokenSwatch, Tooltip, TransparencyGrid, TreeView, VerificationCodeInput y VideoPlayer, y los de Stream: CamFrame, ChannelBanner, ChannelPanel, ChatBadge, ChatBox, NowPlaying, StreamAlert, StreamCounter, StreamCountdown, StreamEvents, StreamGoal, StreamMeter, StreamPinnedMessage, StreamPoll, StreamScene y StreamStatus, todos con sus tipos de props

#### Scenario: Catálogo coherente
- **WHEN** se compara lo que exporta el paquete con los componentes que tienen página en la web
- **THEN** son la misma lista, sin componentes de más ni de menos en ninguno de los dos lados

### Requirement: API pública según las fichas
Las props de cada componente SHALL coincidir en nombre, tipo y valores por defecto con sus tipos publicados y con la ficha de su página en la web; un cambio incompatible en ellas SHALL considerarse ruptura de API.

#### Scenario: Props del botón
- **WHEN** se usa `Button` con `hierarchy="secondary" size="lg" iconLeading={Plus}`, con `Plus` de `@untitledui/icons`
- **THEN** se pinta un botón secundario de 44px de alto con el icono `Plus` a la izquierda del texto

#### Scenario: Prop inexistente
- **WHEN** un proyecto TypeScript pasa `hierarchy="ghost"` a `Button`
- **THEN** la compilación falla con un error de tipo

### Requirement: Aspecto fiel a la guía
Cada componente SHALL reproducir, en claro y en oscuro, la captura aprobada de su ejemplo que se guarda en el repo, usando solo utilidades de los tokens semánticos y nunca hex ni paleta cruda (`bg-indigo-600`). Las capturas de los 74 componentes originales parten de la vista previa de la guía; las de un componente nuevo, o las de uno existente cuyo aspecto cambia a propósito, se aprueban en el PR que las añade o sustituye, revisando la PNG en el diff.

#### Scenario: Comparación visual
- **WHEN** se compara la captura de cada ejemplo de la web con su captura aprobada, en ambos temas
- **THEN** no hay diferencias visibles de color, tamaño, radio, sombra ni tipografía

#### Scenario: Componente sin captura aprobada
- **WHEN** se ejecutan los tests visuales y un componente del catálogo no tiene captura aprobada en algún tema
- **THEN** el test falla indicando qué componente y qué tema faltan

#### Scenario: Cambio de aspecto aprobado
- **WHEN** un PR cambia a propósito el aspecto de un componente que ya tiene captura aprobada, también uno de los 74 originales
- **THEN** el PR sustituye sus dos PNG por capturas nuevas de su ejemplo, explica el motivo, y los tests visuales pasan contra las nuevas

#### Scenario: Sin colores crudos
- **WHEN** se analiza el código fuente de los componentes
- **THEN** no aparece ningún color hex ni utilidad de paleta cruda de Tailwind, salvo en los componentes cuya paleta fija documenta la guía: AppIcon (el tono de cada app), CreditCard (la tarjeta es un objeto y no cambia con el tema), BrowserFrame (el semáforo) y VideoPlayer (controles en blanco y negro sobre el vídeo); y las líneas sueltas que la guía fija y que se marcan con su motivo, como el brillo interior del botón primario

### Requirement: Estados comunes de interacción
Los controles SHALL mostrar hover cambiando el fondo o el texto un escalón, deshabilitado al 50 % de opacidad en todo el control y foco de teclado con `focus-ring-shadow` (`focus-ring-error-shadow` si hay error), salvo los campos de formulario, cuyo foco es solo el borde de 2px `border-brand` (`border-error` si hay error), como en el Figma, con transiciones de color de 100-150 ms. Cualquier otro movimiento SHALL cumplir `STA-003`, y la entrada y salida de la familia Stream, su requisito propio.

#### Scenario: Foco con teclado
- **WHEN** el usuario llega a un `Input` con Tab
- **THEN** el borde del control pasa a 2px `border-brand` y no hay anillo de foco por fuera, ni con teclado ni con ratón

#### Scenario: Foco con teclado en un botón
- **WHEN** el usuario llega a un `Button` con Tab
- **THEN** el botón muestra el anillo de foco `focus-ring-shadow`

#### Scenario: Deshabilitado
- **WHEN** un `Button` tiene `disabled`
- **THEN** se pinta al 50 % de opacidad, no responde a clics y no recibe foco

### Requirement: Reglas de uso aplicadas por los componentes
Los componentes SHALL incorporar las reglas de su ficha que no dependen del contexto: `iconOnly` exige `label`, los campos de formulario muestran etiqueta visible cuando se pasa `label`, los estados de error llevan texto además del color y `Button` con `href` se pinta como enlace.

#### Scenario: Botón solo icono sin etiqueta
- **WHEN** un proyecto TypeScript usa `Button` con `iconOnly` y sin `label`
- **THEN** la compilación falla con un error de tipo

#### Scenario: Botón como enlace
- **WHEN** se pasa `href="/ajustes"` a `Button`
- **THEN** el elemento pintado es `<a href="/ajustes">` con el mismo aspecto

#### Scenario: Error de campo
- **WHEN** un `Input` recibe `error="Introduce un correo válido."`
- **THEN** se muestra ese texto bajo el campo, el borde pasa a error y el campo lleva `aria-invalid="true"` enlazado al mensaje

### Requirement: Accesibilidad
Cada componente interactivo SHALL ser operable solo con teclado y exponer roles, nombres y estados ARIA correctos; los modales y paneles SHALL atrapar el foco, cerrarse con Escape y devolver el foco al disparador.

#### Scenario: Modal con teclado
- **WHEN** se abre un `Modal` y el usuario pulsa Tab repetidamente y luego Escape
- **THEN** el foco recorre solo los elementos del modal, el modal se cierra con Escape y el foco vuelve al botón que lo abrió

#### Scenario: Auditoría automática
- **WHEN** se ejecuta axe sobre cada ejemplo de la web en claro y en oscuro
- **THEN** no hay violaciones de nivel serio o crítico, salvo las excepciones de contraste documentadas en la guía

### Requirement: Compatibilidad con Next.js
La librería SHALL funcionar en Next.js con App Router: los componentes sin estado SHALL poder renderizarse como Server Components y los interactivos SHALL declararse como componentes de cliente, sin errores de hidratación. Un enlace de un componente de servidor SHALL ser lo único de él que llega al navegador como JavaScript.

#### Scenario: Server Component
- **WHEN** una página de servidor de Next.js importa y pinta `Badge` y `PageHeader`
- **THEN** la página compila y se renderiza sin marcarla como cliente ni enviar JavaScript de esos componentes, salvo el de sus enlaces

#### Scenario: Componente interactivo en página de servidor
- **WHEN** una página de servidor pinta un `Modal` desde el paquete
- **THEN** compila sin error de "use client" y el modal funciona tras la hidratación sin avisos en consola

### Requirement: Compatibilidad con Astro
La librería SHALL funcionar en Astro con la integración de React: los componentes SHALL renderizarse en el servidor sin directiva y SHALL ser interactivos con cualquier directiva `client:*`.

#### Scenario: Render estático en Astro
- **WHEN** una página Astro pinta `Alert` sin directiva `client:*`
- **THEN** el HTML resultante incluye el componente con su aspecto final y no se envía JavaScript para él

#### Scenario: Isla interactiva
- **WHEN** una página Astro pinta `Tabs` con `client:load`
- **THEN** el cambio de pestaña funciona con ratón y teclado

### Requirement: Estilos a través de Tailwind del proyecto
La librería SHALL apoyarse en la instalación de Tailwind v4 del proyecto consumidor con una sola importación CSS que añade el tema y declara las fuentes de clases del paquete; no SHALL inyectar CSS en tiempo de ejecución.

#### Scenario: Instalación mínima
- **WHEN** un proyecto con Tailwind v4 añade la importación CSS del paquete a su hoja principal
- **THEN** todos los componentes se pintan con su aspecto final sin otra configuración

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

### Requirement: Gráficas con la paleta de series
LineChart, BarChart, PieChart, RadarChart y ActivityGauge SHALL asignar por defecto, en este orden, `utility-brand-600`, `utility-pink-500`, `utility-sky-500`, `utility-orange-500` y `utility-purple-400`, y SHALL mostrar leyenda por defecto cuando haya dos series o más. ActivityGauge SHALL mostrarla solo si se pide. El `color` de una serie o de una porción SHALL usarse solo como color: no SHALL cargar nada de fuera ni añadir otros estilos, y si lo intenta SHALL usarse el de la paleta.

#### Scenario: Tres series
- **WHEN** se pinta un `LineChart` con tres series sin `legend`
- **THEN** las líneas usan los tres primeros colores de la paleta y aparece la leyenda

#### Scenario: Una sola serie
- **WHEN** se pinta un `BarChart` con una serie sin `legend`
- **THEN** no aparece la leyenda

#### Scenario: Daltonismo
- **WHEN** se simula protanopia o deuteranopia sobre dos colores vecinos de la paleta, o sobre el último y el primero, en claro y en oscuro
- **THEN** su diferencia es de 8 o más (ΔE en OKLab × 100)

#### Scenario: Color propio
- **WHEN** una serie trae `color`
- **THEN** se pinta con ese color y las demás conservan el de su posición

#### Scenario: Color que no es un color
- **WHEN** una serie trae `color="url(https://example.com/x.png)"` o `color="red;position:fixed"`, en el navegador o en el servidor
- **THEN** se pinta con el color de su posición, sin peticiones ni estilos de más

### Requirement: Campos de formulario con la misma forma
Los campos de formulario nuevos (`NumberInput`, `TagInput`, `VerificationCodeInput` y `MultiSelect`) SHALL admitir las mismas props `label`, `required`, `hint` y `error` que `Input`, con el mismo aspecto y el mismo enlace accesible del error. Cuando tengan alto propio, SHALL ofrecer los tamaños `sm`, `md` y `lg` de `Input`.

#### Scenario: Error en un campo nuevo
- **WHEN** un `NumberInput` recibe `label="Invitados"` y `error="Como mucho, 12."`
- **THEN** la etiqueta se ve encima del campo, el mensaje se ve debajo en `text-error-primary`, el borde pasa a error y el campo lleva `aria-invalid="true"` enlazado al mensaje

#### Scenario: Misma altura que Input
- **WHEN** se pintan en una fila un `Input`, un `NumberInput`, un `TagInput` y un `MultiSelect`, todos con `size="lg"`
- **THEN** los cuatro controles miden 44px de alto mientras no haya etiquetas que hagan crecer el campo

### Requirement: Campo con texto o desplegable delante y detrás
`Input` SHALL admitir un texto fijo delante del valor y un desplegable delante o detrás, dentro del mismo marco. Lo que se escribe y la opción elegida SHALL ser dos valores distintos, cada uno con su nombre accesible.

#### Scenario: Texto fijo delante
- **WHEN** se pinta un `Input` con el texto fijo `https://` y el usuario escribe `jotis.me`
- **THEN** el campo muestra `https://` en `text-tertiary`, separado por un borde del valor, y el valor del campo es `jotis.me`

#### Scenario: Desplegable de prefijo
- **WHEN** se pinta un `Input` con un desplegable delante con las opciones `+34` y `+351`, y el usuario elige `+351`
- **THEN** el desplegable avisa del cambio con su propio valor, el texto escrito no cambia y un lector de pantalla anuncia el desplegable con su etiqueta, distinta de la del campo

### Requirement: Contraseña que se puede mostrar
Un `Input` con `type="password"` SHALL incluir un botón para mostrar u ocultar lo escrito. El botón SHALL tener un nombre accesible que diga qué hace en cada momento, sin `aria-pressed`, y SHALL dejar el foco en el botón.

#### Scenario: Mostrar la contraseña
- **WHEN** el usuario escribe en un campo de contraseña y pulsa el botón «Mostrar contraseña»
- **THEN** el texto se ve en claro, el botón pasa a llamarse «Ocultar contraseña» y el texto escrito no se pierde

#### Scenario: Sin botón
- **WHEN** se desactiva el botón en un campo de contraseña
- **THEN** el campo se pinta como un `Input` normal de contraseña, sin botón

### Requirement: Campo numérico con pasos
`NumberInput` SHALL ofrecer un valor numérico con botones de restar y sumar, en horizontal o en vertical, y SHALL respetar el mínimo, el máximo y el paso. SHALL mostrar el número con el formato `es-ES` y aceptar la coma como separador decimal.

#### Scenario: Pasos con teclado
- **WHEN** el foco está en un `NumberInput` con valor 3, paso 1 y máximo 4, y el usuario pulsa la flecha arriba dos veces
- **THEN** el valor pasa a 4, se queda en 4 y el botón de sumar queda deshabilitado

#### Scenario: Decimal con coma
- **WHEN** el usuario escribe `12,5` en un `NumberInput` con paso 0,5
- **THEN** el valor es 12.5 y el campo muestra `12,5`

### Requirement: Campo de etiquetas
`TagInput` SHALL convertir el texto escrito en una etiqueta al pulsar Enter o coma. SHALL mostrar las etiquetas dentro del campo o debajo, dejar quitar cada una con su botón o con Retroceso en el campo vacío y no admitir etiquetas repetidas ni vacías.

#### Scenario: Añadir y quitar
- **WHEN** el usuario escribe `diseño`, pulsa Enter, escribe `diseño` otra vez, pulsa Enter y luego pulsa Retroceso con el campo vacío
- **THEN** tras el primer Enter hay una etiqueta `diseño`, el segundo no añade otra y Retroceso la quita, todo avisado con el valor nuevo

#### Scenario: Quitar con su botón
- **WHEN** el usuario llega con Tab al botón de cerrar de la etiqueta `diseño` y pulsa Enter
- **THEN** la etiqueta desaparece y el foco vuelve al campo de texto

### Requirement: Código de verificación
`VerificationCodeInput` SHALL pedir un código de 4 o 6 dígitos con una casilla por dígito. El foco SHALL pasar solo a la casilla siguiente o a la anterior. Pegar o autocompletar el código entero SHALL rellenar todas las casillas desde la primera, esté donde esté el foco. Al completarse, y cada vez que llegue un código entero, SHALL avisar con el código.

#### Scenario: Escribir y borrar
- **WHEN** el usuario escribe `4`, `8` y `1` en un código de 6 dígitos y luego pulsa Retroceso dos veces
- **THEN** el foco avanza a la cuarta casilla, el primer Retroceso borra el `1` y deja el foco en la tercera, y el segundo borra el `8`

#### Scenario: Pegar el código
- **WHEN** el usuario pega `482913` en la primera casilla
- **THEN** las seis casillas quedan rellenas, el foco va a la última y el componente avisa del código completo `482913` una sola vez

#### Scenario: Pegar otro código encima
- **WHEN** las casillas tienen `482913`, el foco está en la última y el usuario pega `705518`
- **THEN** las seis casillas quedan con `705518` y el componente avisa de ese código una vez

#### Scenario: Corregir una cifra
- **WHEN** las casillas tienen `482913` y el usuario cambia solo la tercera
- **THEN** el componente avisa del cambio con `onChange` y no con `onComplete`

#### Scenario: Casillas con nombre
- **WHEN** un lector de pantalla recorre las casillas de un código de 6 dígitos con la etiqueta «Código de verificación»
- **THEN** cada casilla se anuncia como «Dígito 1 de 6» a «Dígito 6 de 6» dentro de un grupo con esa etiqueta, solo admite cifras y la primera pide el autocompletado de código de un solo uso

### Requirement: Selección múltiple con búsqueda
`MultiSelect` SHALL dejar elegir varias opciones de una lista con casillas y un buscador en su cabecera. El campo SHALL resumir lo elegido («2 elegidos»). La lista SHALL tener un pie para quitar todo o elegir todo, manejarse entero con teclado y avisar en castellano cuando la búsqueda no encuentra nada.

#### Scenario: Elegir con teclado
- **WHEN** el foco está en un `MultiSelect` sin nada elegido, el usuario pulsa Enter, escribe `mar` en el buscador, baja con la flecha a «Marketing» y pulsa Enter
- **THEN** «Marketing» queda elegida con su casilla marcada, la lista sigue abierta con el texto buscado y el campo dice «1 elegido»

#### Scenario: Búsqueda sin resultados
- **WHEN** el usuario escribe en el buscador un texto que no coincide con ninguna opción
- **THEN** la lista muestra en castellano que no hay resultados y un botón «Borrar búsqueda» que vacía el buscador, con textos sustituibles por props

#### Scenario: Restablecer y elegir todo
- **WHEN** hay una opción elegida y el usuario pulsa «Elegir todo» y después «Restablecer» en el pie de la lista
- **THEN** primero quedan elegidas todas las opciones y después ninguna, y el campo vuelve a mostrar su placeholder

#### Scenario: Cerrar sin perder la selección
- **WHEN** hay dos opciones elegidas y el usuario pulsa Escape
- **THEN** la lista se cierra, el campo sigue diciendo «2 elegidos» y el foco vuelve al campo

### Requirement: Opciones en tarjetas
`RadioGroup` SHALL admitir un aspecto de tarjeta, en el que cada opción es una tarjeta con borde que puede llevar un icono, un avatar o un logo de pago. La tarjeta elegida SHALL marcarse con borde `border-brand` y su indicador. El teclado y la semántica SHALL ser los mismos del grupo normal.

#### Scenario: Elegir una tarjeta
- **WHEN** se pinta un `RadioGroup` de tarjetas con tres planes y el usuario pulsa la flecha abajo desde el primero
- **THEN** el segundo plan queda elegido, su tarjeta muestra el borde `border-brand` y el indicador marcado, y la primera vuelve a su borde normal

#### Scenario: Aspecto por defecto
- **WHEN** se pinta un `RadioGroup` sin indicar el aspecto
- **THEN** se ve igual que su captura aprobada anterior a este cambio

### Requirement: Interruptor fino
`Toggle` SHALL admitir la variante `slim` del Figma: una pista más pequeña y sin relleno, con el tirador a su misma altura y con borde, en los dos tamaños, con los mismos estados, teclado y semántica de `role="switch"` del interruptor normal.

#### Scenario: Interruptor fino con teclado
- **WHEN** el foco está en un `Toggle` `slim` apagado y el usuario pulsa Espacio
- **THEN** pasa a encendido con la pista en `bg-brand-solid` y el anillo de foco visible, y un lector de pantalla lo anuncia como interruptor activado

### Requirement: Menú con una opción elegida
`Dropdown` SHALL admitir, además de acciones, una elección única entre sus opciones: la opción elegida se marca con un check a la derecha y se anuncia como opción de radio de menú marcada. Elegir otra opción SHALL avisar con su valor y cerrar el menú. Sin elección configurada, el menú SHALL comportarse como hasta ahora.

#### Scenario: Opción elegida
- **WHEN** se pinta un `Dropdown` con las opciones Sistema, Claro y Oscuro y Claro como elegida, y se abre
- **THEN** Claro lleva el check y se anuncia como `menuitemradio` con `aria-checked="true"`, y Sistema y Oscuro como `menuitemradio` con `aria-checked="false"`

#### Scenario: Elegir otra
- **WHEN** en ese menú se elige Oscuro con el teclado (flechas y Enter)
- **THEN** el menú avisa con el valor de Oscuro, se cierra y el foco vuelve al botón que lo abrió

#### Scenario: Sin elección
- **WHEN** se pinta un `Dropdown` solo con acciones, como antes de este cambio
- **THEN** sus elementos se anuncian como `menuitem`, sin check, y cada acción llama a su `onSelect`

### Requirement: Damero de transparencia
`TransparencyGrid` SHALL pintar detrás de su contenido un damero que indica transparencia, hecho con los tokens de fondo para que siga el tema. SHALL ofrecer un tamaño de cuadro pequeño y otro grande, y ser decorativo: sin papel en el árbol de accesibilidad.

#### Scenario: Sigue el tema
- **WHEN** un `TransparencyGrid` se pinta en claro y después dentro de un contenedor con `dark-mode`
- **THEN** sus cuadros usan en cada caso los colores de `bg-primary` y `bg-secondary` de ese tema

#### Scenario: Decorativo
- **WHEN** se pinta con un componente dentro
- **THEN** el damero no añade nada al árbol de accesibilidad y el componente de dentro se anuncia como siempre

### Requirement: Vista previa encogida
`ScaledPreview` SHALL pintar su contenido a un ancho real dado y encogerlo para que quepa en una caja de ancho y alto dados, sin desbordarla. Sin caja, SHALL llenar su contenedor y encogerse con él, sin JavaScript. Con una escala explícita SHALL usar esa; sin ella, la mayor que cabe sin pasar de 1: encoge, no amplía.

#### Scenario: Cabe sin escala dada
- **WHEN** un `ScaledPreview` con ancho real de 1920 y caja de 360×202 pinta una escena
- **THEN** la caja mide 360×202, el contenido se encoge a 0,1875 y nada sale de la caja

#### Scenario: No amplía
- **WHEN** un `ScaledPreview` de ancho real 200 se pinta en una caja de 360×100
- **THEN** el contenido se pinta a escala 1, sin ampliarlo

#### Scenario: Escala dada
- **WHEN** se le pasa `scale={0.5}` con ancho real de 400 y caja de 300×120
- **THEN** el contenido se pinta a 400 de ancho encogido a la mitad y lo que no cabe queda recortado por la caja

#### Scenario: Dentro de una maqueta en el móvil
- **WHEN** un `ScaledPreview` de ancho real 1200 y sin caja va dentro de un `ScreenMockup` a 390 px
- **THEN** el contenido ocupa el ancho de la pantalla y no se corta por la derecha

### Requirement: Tecla de atajo
`Kbd` SHALL pintar una tecla o atajo como elemento `kbd` en dos variantes: `menu`, la de los atajos de los menús, y `field`, la de la pista de un campo como «Ctrl K». Dropdown y CommandMenu SHALL usar la variante `menu`, con el mismo aspecto que hasta ahora.

#### Scenario: Dos variantes
- **WHEN** se pinta `<Kbd>⌘K</Kbd>` y `<Kbd variant="field">Ctrl K</Kbd>`
- **THEN** los dos son `kbd`; el primero lleva el texto de 12px de la fuente del cuerpo con filo `border-secondary`, y el segundo mide 22px de alto, con fondo `bg-secondary` y Geist Mono

#### Scenario: Menús sin cambios
- **WHEN** se compara la captura aprobada de Dropdown y CommandMenu antes y después de este cambio
- **THEN** son iguales

### Requirement: Card enlazada
`LinkCard` SHALL ser una card cuyo enlace cubre toda su superficie, con título, descripción y una zona de vista previa opcional que queda fuera del enlace, inerte y oculta a los lectores de pantalla. El foco y el paso del ratón SHALL marcar la card entera.

#### Scenario: Toda la card lleva al enlace
- **WHEN** se pulsa en cualquier punto de una `LinkCard`, también sobre su vista previa
- **THEN** se abre su enlace, cuyo nombre accesible es el título seguido de la descripción

#### Scenario: Vista previa inerte
- **WHEN** la vista previa contiene botones o enlaces dibujados
- **THEN** no reciben foco ni clics, y no aparecen en el árbol de accesibilidad

### Requirement: Anterior y siguiente
`Pager` SHALL pintar al final de una página una navegación «Anterior y siguiente» con hasta dos enlaces, cada uno con su dirección y el nombre de la página a la que lleva. Sin ninguno de los dos, no SHALL pintar nada. El alto de cada enlace SHALL ser el de su contenido, en cualquier ancho.

#### Scenario: Solo siguiente
- **WHEN** se pinta un `Pager` con `next={{ href: "/b/", label: "Button group" }}` y sin `previous`
- **THEN** hay una navegación llamada «Anterior y siguiente» con un solo enlace, que lleva a `/b/` y dice «Siguiente» y «Button group»

#### Scenario: En un móvil
- **WHEN** se pinta un `Pager` con los dos enlaces en una pantalla de 390 px
- **THEN** van uno encima del otro y miden de alto lo mismo que en escritorio

### Requirement: Copiar con aviso junto a lo pulsado
El hook `useCopy` SHALL copiar un texto al portapapeles y avisar con `CopyTooltip`: una burbuja como la de `Tooltip`, junto al elemento pulsado, que dice solo «Copiado» (sin repetir lo copiado) o que no se pudo copiar. El aviso SHALL anunciarse sin mover el foco y desaparecer solo. `CodeSnippet` SHALL conservar su propia confirmación.

#### Scenario: Copia bien
- **WHEN** se pulsa un botón que copia `bg-brand-solid`
- **THEN** el portapapeles tiene `bg-brand-solid` y sobre el botón aparece una burbuja con `role="status"` que dice solo «Copiado», con el aspecto de `Tooltip`, y se va sola

#### Scenario: Valor largo
- **WHEN** se copia una variable de 60 caracteres
- **THEN** la burbuja sigue diciendo solo «Copiado» y mide lo mismo que con un valor corto

#### Scenario: Sin sitio arriba
- **WHEN** el elemento pulsado está pegado al borde superior de la ventana
- **THEN** la burbuja aparece debajo del elemento, sin salirse de la ventana

#### Scenario: HTML sin JavaScript propio
- **WHEN** en una página se monta un `CopyTooltip` con `copyAttribute="data-copy"` y se pulsa un botón de HTML estático con `data-copy="var(--bg-primary)"`
- **THEN** se copia `var(--bg-primary)` y la burbuja «Copiado» sale sobre ese botón

#### Scenario: Varios montados
- **WHEN** hay dos `CopyTooltip` montados en la misma página y se copia un valor
- **THEN** sale una sola burbuja, la del primero montado

#### Scenario: El portapapeles falla
- **WHEN** el navegador rechaza escribir en el portapapeles
- **THEN** la burbuja dice «No se pudo copiar: selecciónalo a mano»

#### Scenario: CodeSnippet no cambia
- **WHEN** se copia el código de un `CodeSnippet`
- **THEN** el botón muestra su ✓ y «Copiado» como hasta ahora, sin burbuja

### Requirement: Desplegable con el menú del Figma
`Select` SHALL abrir, en lugar del menú nativo del navegador, una lista bajo el campo como la del Figma: cada opción con su texto, un texto de apoyo opcional y un icono, avatar o punto delante, y la elegida con un check de marca. SHALL elegirse con ratón y con teclado, y enviar su valor en un formulario con `name`. Los desplegables de `Input` SHALL usar la misma lista.

#### Scenario: Abrir y elegir
- **WHEN** se pulsa un `Select` de miembros del equipo y se elige «Olivia Rhye»
- **THEN** se abre una lista de opciones bajo el campo (no el menú del sistema), «Olivia Rhye» queda en el campo con su texto de apoyo «@olivia» y, al volver a abrir, lleva el check de marca

#### Scenario: Teclado
- **WHEN** con el foco en el campo se pulsa ↓, después ↓ y Enter
- **THEN** la lista se abre, se mueve a la siguiente opción y la elige, y el foco vuelve al campo

#### Scenario: Formulario
- **WHEN** un `Select` con `name="miembro"` está dentro de un formulario que se envía
- **THEN** el formulario envía `miembro` con el valor de la opción elegida

#### Scenario: Desplegable de un Input
- **WHEN** se abre el `leadingSelect` de prefijo telefónico de un `Input`
- **THEN** se abre la misma lista del Figma, no el menú del sistema

### Requirement: Pasos de un proceso
`ProgressSteps` SHALL pintar los pasos de un proceso, cada uno completo, actual o pendiente, en los cinco tipos del Figma: iconos centrados, iconos con texto, texto con línea, iconos mínimos e iconos mínimos unidos. El paso actual SHALL marcarse con `aria-current="step"` y el estado de cada paso SHALL poder leerse, no solo verse.

#### Scenario: Paso actual
- **WHEN** se pinta un `ProgressSteps` de cuatro pasos con el segundo como actual
- **THEN** es una lista ordenada, el segundo paso lleva `aria-current="step"`, el primero se anuncia como completo y el tercero y el cuarto como pendientes

#### Scenario: Iconos mínimos
- **WHEN** se pinta en el tipo de iconos mínimos con el tercero de cuatro como actual
- **THEN** se ve «Paso 3 de 4» junto a los cuatro iconos, sin los títulos de los pasos

#### Scenario: Número y check
- **WHEN** los pasos usan el marcador de número
- **THEN** los pendientes y el actual enseñan su número, y los completos un círculo verde (`bg-success-solid`) con un check

### Requirement: Pasos en columna
`ProgressSteps` SHALL admitir orientación horizontal y vertical: en vertical, cada paso pone su título y su texto de apoyo a la derecha del marcador, y la línea que los une va en vertical.

#### Scenario: Vertical
- **WHEN** se pinta con `orientation="vertical"`
- **THEN** los pasos se apilan, el texto de cada uno queda a la derecha de su marcador y la línea entre marcadores es vertical

### Requirement: Progreso circular
`ProgressCircle` SHALL pintar un valor de 0 a 100 como un arco sobre una pista, en círculo o semicírculo, con el valor en el centro y una etiqueta opcional, en los tamaños `xxs`, `xs`, `sm`, `md` y `lg`. SHALL anunciarse como barra de progreso con su valor.

#### Scenario: Valor
- **WHEN** se pinta un `ProgressCircle` de valor 40 con la etiqueta «Usuarios activos»
- **THEN** tiene `role="progressbar"` con `aria-valuenow="40"`, nombre «Usuarios activos», el centro dice «40%» y el arco cubre el 40 % de la pista

#### Scenario: Semicírculo
- **WHEN** se pinta con `shape="half"`
- **THEN** la pista y el arco son medio círculo y la caja mide la mitad de alto más el valor

### Requirement: Puntos de paginación
`PaginationDots` SHALL pintar un punto o una raya por página, con la actual en `bg-brand-solid`, en `md` y `lg`, con o sin marco. Con `onChange` SHALL ser un control que lleva a cada página; sin él, una indicación que dice «n de N» a los lectores de pantalla.

#### Scenario: Indicador
- **WHEN** se pinta con 3 páginas y la segunda como actual, sin `onChange`
- **THEN** se ven tres puntos, el segundo en color de marca, y un lector oye «2 de 3»

#### Scenario: Control
- **WHEN** se pinta con `onChange` y se pulsa el tercer punto
- **THEN** se llama a `onChange(3)`, y cada punto es un botón con nombre «Ir a la página n de 3»

### Requirement: Carrusel
`Carousel` SHALL pasar diapositivas de una en una con flechas a los lados, puntos de paginación, las flechas del teclado y deslizando el dedo, sin pasar solo. Las flechas SHALL deshabilitarse en la primera y en la última diapositiva.

#### Scenario: Pasar con las flechas
- **WHEN** en un `Carousel` de tres diapositivas se pulsa la flecha de la derecha
- **THEN** se ve la segunda diapositiva, el segundo punto pasa a actual y la flecha de la izquierda deja de estar deshabilitada

#### Scenario: Teclado
- **WHEN** con el foco dentro del carrusel se pulsa → y después ←
- **THEN** pasa a la siguiente diapositiva y vuelve a la anterior

#### Scenario: Accesible
- **WHEN** un lector de pantalla recorre el carrusel
- **THEN** lo anuncia como región con `aria-roledescription="carrusel"` y su nombre, cada diapositiva como «Diapositiva n de N», y las diapositivas que no se ven quedan fuera del árbol de accesibilidad

### Requirement: Cabecera de navegación
`HeaderNav` SHALL pintar la cabecera de una app en los tipos Simple, Dual-tier, Tabs y Centered, con marca, secciones, acciones y cuenta. La sección actual SHALL llevar `aria-current="page"`. En Dual-tier y Tabs SHALL haber una segunda fila con las subsecciones de la sección actual.

#### Scenario: Simple
- **WHEN** se pinta un `HeaderNav` Simple con cinco secciones y la segunda como actual
- **THEN** hay un `banner` con la marca, una navegación con las cinco secciones y la segunda con `aria-current="page"`, y las acciones y la cuenta a la derecha

#### Scenario: Dual-tier
- **WHEN** se pinta Dual-tier con subsecciones en la sección actual
- **THEN** debajo de la primera fila hay otra navegación con las subsecciones y la actual marcada

#### Scenario: Tabs
- **WHEN** se pinta con el tipo Tabs
- **THEN** las subsecciones van como pestañas `underline` bajo la primera fila

### Requirement: Menú móvil de la cabecera
Por debajo del ancho de escritorio, `HeaderNav` SHALL sustituir las secciones por un botón de menú que abre un panel a pantalla completa con buscador opcional, la navegación (las secciones con subsecciones se despliegan), los enlaces de pie y la cuenta. El panel SHALL atrapar el foco y cerrarse con Escape, devolviendo el foco al botón. Las acciones con `mobileActions` SHALL seguir en la barra con el menú abierto.

#### Scenario: Abrir y cerrar
- **WHEN** a 390px se pulsa el botón de menú y después Escape
- **THEN** el panel se abre con la navegación y el foco dentro, y al cerrarse el foco vuelve al botón

#### Scenario: Desplegar una sección
- **WHEN** en el panel se pulsa una sección con subsecciones
- **THEN** se despliegan sus subsecciones debajo y el botón de la sección pasa a `aria-expanded="true"`

### Requirement: Menú contextual
`ContextMenu` SHALL abrirse sobre una zona con el botón derecho, en el punto del puntero, o con el teclado (Mayús+F10 o la tecla de menú), con opciones que pueden llevar icono, atajo, marca de check o de punto, separadores y submenús. Escape SHALL cerrarlo y devolver el foco.

#### Scenario: Botón derecho
- **WHEN** se hace clic derecho dentro de la zona de un `ContextMenu`
- **THEN** no sale el menú del navegador, se abre el menú en el punto del clic con el foco en la primera opción, y elegir una opción la ejecuta y lo cierra

#### Scenario: Submenú
- **WHEN** con el foco en una opción con submenú se pulsa →
- **THEN** se abre el submenú a su lado con el foco en su primera opción, y ← lo cierra y vuelve a la opción

#### Scenario: Teclado
- **WHEN** con el foco en la zona se pulsa Mayús+F10
- **THEN** se abre el menú junto a la zona

### Requirement: Icono de ayuda
`HelpIcon` SHALL ser un botón con el icono de ayuda de 16px en `fg-quaternary` que, al pasar el ratón o enfocarlo, abre un tooltip con un título y un texto de apoyo opcional, en la posición que se le dé.

#### Scenario: Ayuda
- **WHEN** se enfoca un `HelpIcon` con título «Qué es esto» y posición `right`
- **THEN** es un botón con nombre «Ayuda: Qué es esto» y se abre a su derecha un tooltip con ese título

### Requirement: Pestañas verticales
`Tabs` SHALL admitir `orientation="vertical"`, que apila las pestañas y se recorre con ↑ y ↓, y los tipos `button-minimal` y, solo en vertical, `line`. Por debajo del ancho de escritorio, las pestañas verticales SHALL pasar a un desplegable con las mismas opciones. Sin las props nuevas, `Tabs` SHALL comportarse como hasta ahora.

#### Scenario: Vertical
- **WHEN** se pinta un `Tabs` con `orientation="vertical"` y `variant="line"` y se pulsa ↓ sobre la primera pestaña
- **THEN** la lista tiene `aria-orientation="vertical"`, pasa a la segunda pestaña y la actual lleva una raya vertical de 2px en `fg-brand-primary`

#### Scenario: En móvil
- **WHEN** se pinta en vertical a 390px
- **THEN** en lugar de las pestañas se ve un desplegable con la actual elegida, y elegir otra cambia el panel

### Requirement: Tooltip con posición
`Tooltip` SHALL admitir la posición (arriba, abajo, izquierda o derecha), la alineación de la flecha (al centro, al principio o al final) y quitar la flecha. Sin esas props SHALL comportarse como hasta ahora: arriba y con la flecha centrada.

#### Scenario: Abajo
- **WHEN** se pinta un `Tooltip` con `placement="bottom"`
- **THEN** la burbuja sale debajo del elemento con la flecha arriba, apuntándole

#### Scenario: Sin cambios
- **WHEN** se compara la captura aprobada de `Tooltip` antes y después de este cambio
- **THEN** son iguales

### Requirement: Grupo de badges
`BadgeGroup` SHALL pintar un badge con su texto delante o detrás de un mensaje, dentro de un contenedor del mismo color, en los tipos `pill` y `modern`, los colores gris, marca, error, aviso y éxito y los tamaños `md` y `lg`. Con `href` o `onClick` SHALL ser un enlace o un botón con una flecha al final y cambio de fondo al pasar por encima.

#### Scenario: Aviso de novedad
- **WHEN** se pinta `BadgeGroup` con `badge="Nuevo"`, el mensaje «Hemos publicado una función» y `href="/novedades"`
- **THEN** es un enlace cuyo nombre accesible incluye «Nuevo» y el mensaje, y termina con una flecha decorativa

#### Scenario: Sin acción
- **WHEN** se pinta `BadgeGroup` sin `href` ni `onClick`
- **THEN** no es un control interactivo y no lleva flecha

### Requirement: Etiqueta de sección
`SectionLabel` SHALL pintar el título de una sección con texto de apoyo opcional, en `sm` y `md`. Con `required` SHALL añadir una marca de obligatorio que los lectores de pantalla anuncien como texto; con `help` SHALL añadir un `HelpIcon` con ese texto; y con `actions` SHALL pintar debajo sus acciones. Con `headingLevel`, de 1 a 6, SHALL cambiar el nivel del título.

#### Scenario: Obligatorio con ayuda
- **WHEN** se pinta `SectionLabel` con `title="Equipo"`, `required` y `help="Quién puede ver el proyecto"`
- **THEN** el título lleva un asterisco de color de marca con un texto para lectores que dice que es obligatorio, y un botón de ayuda que abre ese texto en un tooltip

#### Scenario: Nivel de encabezado
- **WHEN** se pinta `SectionLabel` con `headingLevel={2}`
- **THEN** el título es un `h2`; sin `headingLevel`, es un `h3`

### Requirement: Botón utilitario
`ButtonUtility` SHALL ser un botón de solo icono en tamaños `xs` y `sm` y jerarquías `secondary` y `tertiary`, con nombre accesible obligatorio, que SHALL mostrarse en un tooltip al pasar el ratón o enfocarlo con el teclado. Con `href` SHALL ser un enlace con el mismo aspecto.

#### Scenario: Nombre en tooltip
- **WHEN** el usuario llega con Tab a un `ButtonUtility` con `icon={Copy01}` y `label="Copiar"`
- **THEN** el botón se llama «Copiar», muestra el anillo de foco y abre un tooltip con «Copiar»

#### Scenario: Deshabilitado
- **WHEN** se pinta `ButtonUtility` con `disabled`
- **THEN** está al 50 % de opacidad, no responde y no abre su tooltip

### Requirement: Estilos de spinner
`Spinner` SHALL ofrecer los estilos `line-simple` (arco sobre su pista, el de siempre y el de por defecto), `line-spinner` (solo el arco) y `dot-circle` (un círculo de dieciséis puntos que se desvanecen), en sus cuatro tamaños. Todos SHALL girar más despacio con movimiento reducido y anunciar su texto como hasta ahora.

#### Scenario: Sin estilo
- **WHEN** se pinta `Spinner` sin `variant`
- **THEN** el HTML es el mismo que antes de este cambio

#### Scenario: Círculo de puntos
- **WHEN** se pinta `Spinner` con `variant="dot-circle"`
- **THEN** se ve un círculo de puntos que gira, y el estado se anuncia con «Cargando…»

### Requirement: Cabeceras del estado vacío
`EmptyState` SHALL ofrecer como cabecera el icono destacado (por defecto), una ilustración (`cloud`, `box`, `documents`, `credit-card`), un icono de archivo sobre cuadrícula, una carpeta, una carpeta translúcida, usuarios en círculos, usuarios en fila o integraciones, en `sm`, `md` y `lg`. Las cabeceras SHALL ser decorativas y adaptarse a los dos temas.

#### Scenario: Por defecto
- **WHEN** se pinta `EmptyState` solo con `title` y `description`
- **THEN** se ve igual que antes de este cambio, con el icono destacado

#### Scenario: Ilustración en oscuro
- **WHEN** se pinta `EmptyState` con `media="illustration"` e `illustration="box"` dentro de `.dark-mode`
- **THEN** la ilustración usa los colores del tema oscuro y queda oculta para los lectores de pantalla

### Requirement: Avatares y logos del estado vacío
Las cabeceras de usuarios e integraciones de `EmptyState` SHALL pintar los avatares o logos que reciban (`items`), sea cual sea su contenido (fotos, iniciales o logos), recortados y desvanecidos hacia los bordes como en el Figma, y SHALL pintarse sin ellos con su icono central.

#### Scenario: Integraciones con logos
- **WHEN** se pinta `EmptyState` con `media="integrations"` e `items` con doce logos de `@jotis-me/assets/logos`
- **THEN** se ven dos filas de logos que se desvanecen hacia los lados sobre el título

#### Scenario: Usuarios sin fotos
- **WHEN** se pinta `EmptyState` con `media="users-radius"` e `items` con avatares de iniciales
- **THEN** los avatares se reparten por los círculos concéntricos, con la lupa en el centro

### Requirement: Cobertura del Figma
Cada componente del Figma «Yoruverse UI v8.0» que no sea una sección de página, una página completa o una pieza interna (nombre con «_») SHALL tener su equivalente en Regula con todas sus variantes, como componente, como variante de un componente o como composición de ejemplo en la web. Cuando el Figma y una ficha no coincidan, SHALL valer el Figma y la ficha SHALL actualizarse.

#### Scenario: Variante del Figma
- **WHEN** se toma cualquier propiedad de variante de un componente incluido del Figma y cualquiera de sus valores
- **THEN** hay una forma documentada de pintar ese valor con los componentes de Regula

### Requirement: Iconos de cualquier set en los componentes
Las props de icono de los componentes (`icon`, `iconLeading`, `iconTrailing`, `iconOnly` y similares) SHALL aceptar un componente de icono (el de `@untitledui/icons` o cualquiera que acepte `size` y `className`) o un nodo ya pintado, y no SHALL aceptar nombres en cadena. Cuando reciben un componente, SHALL pintarlo con el tamaño y el color de su sitio. El paquete SHALL contener solo los dibujos de los iconos que usan sus propios componentes.

#### Scenario: Icono fuera del núcleo
- **WHEN** se pinta `Button` con `iconLeading={Rocket02}`
- **THEN** el botón pinta ese icono con el tamaño y el color de su sitio, igual en `sm` que en `xl`

#### Scenario: Icono como nodo
- **WHEN** se pinta `Button` con `iconLeading={<Rocket02 className="text-fg-brand-primary" />}`
- **THEN** el botón pinta el nodo tal cual, con el color que trae

#### Scenario: Nombre en cadena
- **WHEN** un proyecto TypeScript pasa `iconLeading="plus"` a `Button`
- **THEN** la compilación falla con un error de tipo

#### Scenario: Solo lo que se usa
- **WHEN** una app importa solo `Button` y construye para producción
- **THEN** el bundle de cliente contiene el icono de carga del botón y ningún otro dibujo de `@untitledui/icons`

### Requirement: Variantes de avatar
`Avatar` SHALL ofrecer, además de los estados en línea y desconectado, la insignia de verificado, un contador y un avatar pequeño de empresa en la esquina, en sus seis tamaños, y sin foto ni iniciales SHALL pintar el icono de usuario. `AvatarGroup` SHALL ofrecer un botón de añadir al final, con nombre accesible. `AvatarLabel` SHALL ofrecer los tamaños `sm`, `md` y `lg`.

#### Scenario: Verificado
- **WHEN** se pinta `Avatar` con `badge="verified"`
- **THEN** lleva en la esquina la marca de verificado del Figma, con un texto para lectores que lo dice

#### Scenario: Añadir al grupo
- **WHEN** se pinta `AvatarGroup` con `onAdd` y `labels={{ add: "Invitar" }}`
- **THEN** al final hay un botón redondo con el icono de más que se llama «Invitar»

### Requirement: Foto de perfil
`AvatarProfilePhoto` SHALL pintar la foto de perfil grande del Figma con su filo blanco y su sombra, en `sm`, `md` y `lg`, con foto, iniciales o icono, y con la insignia de verificado opcional.

#### Scenario: Sin foto
- **WHEN** se pinta `AvatarProfilePhoto` sin `src` ni `initials`
- **THEN** se ve el círculo con el icono de usuario del tamaño que toca

### Requirement: Variantes de badge y tag
`Badge` SHALL aceptar una bandera o un avatar delante, un icono detrás y el modo de solo icono con nombre accesible. `Tag` SHALL aceptar una bandera o un avatar delante y una casilla de selección que lo marque y lo desmarque.

#### Scenario: Badge con bandera
- **WHEN** se pinta `Badge` con `flag={<FlagEs />}` y el texto «España»
- **THEN** la bandera va delante, redonda y del tamaño del badge

#### Scenario: Tag con casilla
- **WHEN** el usuario pulsa la casilla de un `Tag` con `checkable`
- **THEN** la casilla cambia de estado, se anuncia como casilla marcada o no y el tag avisa con `onCheckedChange`

### Requirement: Variantes de grupo de botones y botón de cerrar
`ButtonGroup` SHALL ofrecer los tamaños `sm` y `md` y elementos con icono delante, de solo icono (con nombre accesible) o con punto. `CloseButton` SHALL ofrecer los tamaños `sm`, `md` y `lg` y la versión para fondo oscuro.

#### Scenario: Solo icono
- **WHEN** se pinta un elemento de `ButtonGroup` con `iconOnly={Grid01}` y `label="Cuadrícula"`
- **THEN** el elemento solo enseña el icono y se llama «Cuadrícula»

### Requirement: Botones de redes y de tiendas
`SocialButton` SHALL pintar el botón de inicio de sesión de Google, Facebook, Apple, X, Figma y Dribbble en `md` y `lg`, con texto o solo logo, y en los temas marca, gris y color. `SocialButtonGroup` SHALL agruparlos en fila o en columna. `AppStoreBadge` SHALL pintar el badge de Google Play, App Store, Mac App Store, Galaxy Store y AppGallery en `md` y `lg`, relleno o con contorno, como enlace.

#### Scenario: Botón de Google
- **WHEN** se pinta `SocialButton` con `provider="google"` y `variant="gray"`
- **THEN** es un botón con el logo de Google y el texto por defecto en castellano para entrar con Google

#### Scenario: Badge de tienda
- **WHEN** se pinta `AppStoreBadge` con `store="app-store"` y `href`
- **THEN** es un enlace con el badge de App Store cuyo nombre accesible dice la tienda

### Requirement: Variantes de menú desplegable
`Dropdown` SHALL ofrecer los tipos del Figma: búsqueda dentro del menú, lista de integraciones con sus logos, las seis variantes de cuenta (botón, avatar, tarjeta `xs`, `sm` y `md` y migas) con la cabecera de cuenta y la lista de cuentas, el disparador de tipo enlace y el pie con texto o botón.

#### Scenario: Buscar en el menú
- **WHEN** el usuario abre un `Dropdown` con `searchable` y escribe «inv»
- **THEN** solo quedan las opciones que contienen «inv» y el foco sigue en el buscador

#### Scenario: Cambiar de cuenta
- **WHEN** el usuario abre un `Dropdown` de cuenta y elige otra cuenta de la lista
- **THEN** la cuenta elegida queda marcada y el componente avisa con su valor

### Requirement: Variantes de campos de texto
`Input` SHALL ofrecer el campo de tarjeta de pago (con el logo de la red detectada), el botón detrás, el campo de fecha y hora y el campo de archivo. `Textarea` SHALL ofrecer etiquetas dentro y fuera del campo, como `TagInput`.

#### Scenario: Tarjeta de pago
- **WHEN** el usuario escribe un número que empieza por 4 en un `Input` con `type="card"`
- **THEN** el campo agrupa los dígitos de cuatro en cuatro y enseña delante el logo de Visa

#### Scenario: Botón detrás
- **WHEN** se pinta `Input` con `trailingButton={{ label: "Copiar", icon: "copy-01" }}`
- **THEN** el botón va pegado al campo por la derecha, con el filo compartido del Figma

### Requirement: Variantes de selección
`Select` SHALL ofrecer el tipo con búsqueda (el campo filtra mientras se escribe). Elegir varias con etiquetas SHALL ser `MultiSelect` con `display="tags"`. `RadioGroup` SHALL ofrecer los tipos con icono simple, avatar e icono de pago, además de los que ya tiene.

#### Scenario: Select con búsqueda
- **WHEN** el usuario escribe «mad» en un `Select` con `searchable`
- **THEN** la lista solo enseña las opciones que contienen «mad» y Enter elige la marcada

### Requirement: Variantes de progreso y slider
`ProgressBar` SHALL ofrecer la etiqueta flotante encima y debajo. `Slider` SHALL ofrecer el rango con dos mandos, la etiqueta debajo y la flotante encima con tooltip, manejable con el teclado en los dos mandos. Con la etiqueta debajo, `Slider` SHALL reservar solo el alto que esta ocupa.

#### Scenario: Rango
- **WHEN** el usuario mueve con las flechas el mando izquierdo de un `Slider` con `range`
- **THEN** cambia solo el mínimo, que nunca pasa del máximo, y cada mando tiene su nombre accesible

#### Scenario: Etiqueta debajo
- **WHEN** se pinta un `Slider` con `valuePosition="bottom"`
- **THEN** la caja del componente termina donde termina la etiqueta, con un píxel de diferencia como mucho

### Requirement: Variantes del editor de texto
`TextEditor` SHALL ofrecer la barra de herramientas simple y la avanzada, la barra flotante que aparece al seleccionar texto, los tamaños `sm` y `md`, y los tooltips de cada botón.

#### Scenario: Barra flotante
- **WHEN** el usuario selecciona una palabra en un `TextEditor` con `toolbar="floating"`
- **THEN** aparece una barra sobre la selección con los botones de formato, y Escape la cierra

### Requirement: Tamaños del reproductor de vídeo
`VideoPlayer` SHALL ofrecer los tamaños `sm`, `md` y `lg` del Figma, que cambian los controles y la barra de acciones. El póster SHALL ser solo una imagen: su dirección no SHALL poder añadir estilos.

#### Scenario: Reproductor pequeño
- **WHEN** se pinta `VideoPlayer` con `size="sm"`
- **THEN** la barra de acciones y sus botones son los de `sm` del Figma

#### Scenario: Póster con caracteres de CSS
- **WHEN** `poster` trae paréntesis y punto y coma y se pinta en el servidor
- **THEN** el HTML no lleva más estilos que los del componente

### Requirement: Variantes de feed y notificación
`ActivityFeed` SHALL ofrecer los divisores línea, conector y ninguno, el tipo de mensajes y los elementos de apoyo de etiquetas, archivo y texto. `Notification` SHALL ofrecer los tipos con imagen, con avatar y con indicador de progreso, además de los de icono.

#### Scenario: Notificación con progreso
- **WHEN** se pinta `Notification` con `progress={40}`
- **THEN** lleva debajo del texto una barra de progreso al 40 % anunciada como tal

### Requirement: Variantes de navegación
`SidebarNav` SHALL ofrecer los tipos simple, dos niveles, estrecho, secciones con divisores y secciones con subtítulos, con submenús desplegables, las tarjetas destacadas del Figma y la tarjeta de cuenta abierta y cerrada. `Breadcrumbs` SHALL ofrecer el divisor chevron y barra, y los tipos texto, texto con línea, botón y desplegables de cuenta. `Pagination` SHALL ofrecer los diez tipos del Figma en forma cuadrada y circular.

#### Scenario: Barra estrecha
- **WHEN** se pinta `SidebarNav` con `variant="slim"`
- **THEN** solo enseña iconos, cada uno con su nombre en un tooltip, y el submenú se abre en un segundo panel

#### Scenario: Paginación de tarjeta
- **WHEN** se pinta `Pagination` con `variant="card-minimal"` y `align="right"`
- **THEN** se ve el texto «Página 2 de 10» y los botones anterior y siguiente alineados a la derecha

### Requirement: Vistas de semana y día del calendario
`CalendarView` SHALL ofrecer las vistas de mes, semana y día, con el selector de vista, la columna de horas, los eventos de 30 a 120 minutos con sus nueve colores y la línea de la hora actual.

#### Scenario: Vista de semana
- **WHEN** se pinta `CalendarView` con `view="week"` y un evento de 10:00 a 11:30
- **THEN** el evento ocupa hora y media en la columna de su día, y la línea de la hora actual cruza el día de hoy

### Requirement: Variantes de gráficas
`LineChart` y `BarChart` SHALL ofrecer la leyenda arriba, a la derecha o ninguna, y los ejes con etiquetas o sin ellas. `ActivityGauge` SHALL pintar anillos concéntricos de progreso en `xs`, `sm`, `md` y `lg`, con leyenda abajo, a la derecha o ninguna. `RadarChart` SHALL pintar una o más series sobre ejes radiales con leyenda opcional. `ChartMarker` SHALL pintar el marcador de punto del Figma (línea, guion o mínimo) con su tooltip de valor.

#### Scenario: Gauge
- **WHEN** se pinta `ActivityGauge` con tres series de 80, 60 y 40 %
- **THEN** se ven tres anillos con esos avances, cada uno con su nombre y su valor accesibles

#### Scenario: Radar
- **WHEN** se pinta `RadarChart` con seis ejes y dos series
- **THEN** se ven dos polígonos con los colores de la paleta de series y una tabla accesible con sus valores

### Requirement: Variantes del selector de color
`ColorPicker` SHALL ofrecer los doce tipos del Figma: color sólido, paradas de degradado, subida de imagen, muestras, muestras guardadas `sm` y `md`, muestras de marca, muestras de grises, selector mínimo, barra de tono, barra de transparencia y selector de paleta. También SHALL ofrecer los modelos Hex, RGB, CSS, HSL y HSB. `ColorPickerDropdown` SHALL abrir el selector desde una muestra, un botón, un enlace, un campo hex o un select. El modal del selector SHALL estar como composición en la web.

#### Scenario: Cambiar de modelo
- **WHEN** el usuario cambia el modelo de un `ColorPicker` de Hex a HSL
- **THEN** los campos enseñan el mismo color en HSL y al editarlos el color cambia igual

#### Scenario: Degradado
- **WHEN** el usuario añade una parada en un `ColorPicker` con `type="gradient"`
- **THEN** aparece un mando nuevo en la barra, se puede mover y borrar con el teclado, y el componente avisa con la lista de paradas

### Requirement: Variantes del selector de fechas
`DatePicker` SHALL ofrecer el tipo de horas disponibles (una lista de horas elegibles junto al calendario) y la presentación en modal además del desplegable.

#### Scenario: Elegir hora
- **WHEN** el usuario elige un día y después «10:30» en un `DatePicker` con `times`
- **THEN** el componente avisa con la fecha y la hora, y la hora elegida queda marcada

### Requirement: Variantes de divisor, subida y CTA
`ContentDivider` SHALL ofrecer los tipos con botón, botón con icono y grupo de botones. `FileUpload` SHALL ofrecer el progreso como relleno del elemento además de la barra, y el icono simple o el de tipo de archivo. `InlineCTA` SHALL ofrecer los tipos de imagen, acciones, campo de email, cambio de plan, mejora de plan, método de pago y recibo.

#### Scenario: CTA con email
- **WHEN** el usuario escribe su correo en un `InlineCTA` con `type="email"` y pulsa el botón
- **THEN** el componente avisa con `onSubmit` y el correo escrito

### Requirement: Variantes de métricas y cabecera de página
`MetricCard` SHALL ofrecer los tipos simple, con icono (cuatro estilos) y con gráfica (cuatro estilos), con su mini gráfica y su cambio positivo o negativo. `PageHeader` SHALL ofrecer los estilos con avatar y con banner, centrados o no.

#### Scenario: Métrica con gráfica
- **WHEN** se pinta `MetricCard` con `chart={[…]}` y `trend="down"`
- **THEN** lleva a la derecha una mini gráfica en el color de error y el cambio en rojo con su flecha

### Requirement: Variantes de mensajería
`Message` SHALL ofrecer los tipos de mensaje, respuesta, archivo, audio, imagen, vídeo, vista previa de enlace, enlace mínimo y escribiendo. También SHALL ofrecer reacciones con contador, el panel de acciones y el estado de leído, sin leer o fallido. `MessageInput` SHALL ofrecer el tipo mínimo, el de área de texto y el avanzado con sus botones de adjuntar y formato.

#### Scenario: Mensaje fallido
- **WHEN** se pinta un `Message` enviado con `status="failed"`
- **THEN** lleva el icono de fallo con un texto para lectores, y pulsarlo avisa con `onRetry`

### Requirement: Variantes de cabecera de sección y árbol
`SectionHeader` SHALL ofrecer pestañas debajo, y a la derecha acciones (también un grupo de botones), búsqueda y menú. `TreeView` SHALL ofrecer los tamaños `sm` y `md` y el tipo avanzado con conectores.

#### Scenario: Cabecera con pestañas
- **WHEN** se pinta `SectionHeader` con `tabs` de tres pestañas
- **THEN** las pestañas van debajo del título como `Tabs` de tipo `button-border` (las del Figma) y se manejan con las flechas

### Requirement: Variantes de tabla
`Table` SHALL ofrecer los tipos de celda del Figma: texto, avatar, icono de archivo, método de pago, badge, varios badges, tendencia, grupo de avatares, select, progreso, estrellas, botones de acción, iconos de acción y menú. También SHALL ofrecer cabeceras con orden y ayuda, la acción inicial de casilla, radio o interruptor, y filas alternas.

#### Scenario: Ordenar
- **WHEN** el usuario pulsa una cabecera de `Table` con `sortable`
- **THEN** la cabecera anuncia el orden ascendente con `aria-sort`, enseña la flecha y la tabla avisa con la columna y el sentido

#### Scenario: Seleccionar filas
- **WHEN** el usuario marca la casilla de la cabecera de una `Table` con `selection="checkbox"`
- **THEN** se marcan todas las filas visibles y la casilla de la cabecera queda marcada

### Requirement: Filtros
`FilterBar` SHALL ofrecer los ocho tipos del Figma: simple, pestañas y búsqueda, pestañas y selector de fechas, filtros de fecha, desplegables, desplegables y selector de fechas, y avanzado con filtros inactivos y con filtros activos. `FilterMenu` SHALL ser el desplegable de filtros con sus estados vacío, inactivo y activo. `FilterPanel` SHALL ser el contenido de filtros que se pone dentro de `Slideout`, con sus mismos tres estados.

#### Scenario: Filtros activos
- **WHEN** el usuario marca dos opciones en `FilterMenu` y lo cierra
- **THEN** el disparador enseña el número 2 y el componente avisa con las opciones marcadas

### Requirement: Fondos y marcos
`BackgroundPattern` SHALL ofrecer también el patrón tech grid. `BackgroundOverlay` SHALL pintar las capas de fondo del Figma (sólida, degradado y transparente, con desenfoque opcional) que se ponen detrás de un modal o una imagen. `CreditCard` SHALL ofrecer los trece temas del Figma. `BrowserFrame` SHALL ofrecer Safari, minimal monocromo y minimal en color, en claro y oscuro. `FeaturedIcon` SHALL ofrecer los estilos light, gradient, dark, modern, modern neue y outline.

#### Scenario: Tema de tarjeta
- **WHEN** se pinta `CreditCard` con `variant="gradient-strip-vertical"`
- **THEN** la tarjeta lleva la banda vertical con degradado del Figma

### Requirement: Mockups de pantallas y dispositivos
`ScreenMockup` SHALL pintar una captura en el marco 3:2 (seis tamaños) o en el marco modern, para escritorio y móvil. `LaptopMockup` SHALL pintar el portátil del Figma con una imagen o un nodo dentro de la pantalla. `PhoneMockup` SHALL pintar el teléfono con barra de estado y barra de inicio. Todos SHALL ser decorativos salvo la imagen de dentro, que conserva su texto alternativo.

#### Scenario: Contenido en el portátil
- **WHEN** se pinta `LaptopMockup` con una imagen de `alt="Panel de ventas"`
- **THEN** la imagen ocupa la pantalla del portátil y es lo único que anuncian los lectores

### Requirement: Iconos de comprobación y valoraciones
`CheckIcon` SHALL pintar la marca de comprobación en los tipos default, línea y relleno, en `xs` a `lg` y en marca, gris y éxito. `CheckItem` SHALL pintar esa marca con un texto, en `sm` a `lg`. `Rating` SHALL pintar de una a cinco estrellas con relleno de 0 a 100 % en pasos de 10, en amarillo o gris, con su valor accesible. `RatingBadge` SHALL pintar el badge de valoración del Figma.

#### Scenario: Valoración parcial
- **WHEN** se pinta `Rating` con `value={4.5}`
- **THEN** se ven cuatro estrellas llenas y una a medias, y los lectores anuncian «4,5 de 5»

### Requirement: Pie de marketing
`Footer` SHALL pintar los veinte tipos del Figma en los temas default y marca, y SHALL adaptarse a móvil como sus variantes del Figma. `HeaderNav` SHALL cubrir los veinte tipos de cabecera de marketing del Figma.

#### Scenario: Menú a todo el ancho
- **WHEN** el usuario abre con el teclado un menú de `HeaderNav` con `menu="full-width"`
- **THEN** el panel ocupa el ancho de la cabecera, el foco entra en él y Escape lo cierra devolviendo el foco al disparador

#### Scenario: Pie en móvil
- **WHEN** se pinta `Footer` en un contenedor de 375px de ancho
- **THEN** las columnas de enlaces se apilan como en la variante móvil del Figma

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

### Requirement: Acordeón
`Accordion` SHALL pintar preguntas que abren y cierran su respuesta, con el aspecto del FAQ item del Figma, con divisor opcional e icono a la izquierda o a la derecha, y con la opción de dejar solo uno abierto.

#### Scenario: Abrir
- **WHEN** el usuario pulsa la pregunta de un `Accordion` cerrado
- **THEN** se abre la respuesta, el botón anuncia `aria-expanded="true"` y el icono pasa de más a menos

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

### Requirement: Pasos navegables
`ProgressSteps` SHALL admitir `onChange` y `children`. Con `onChange`, cada paso SHALL ser un botón que llama a `onChange` con su índice, cuyo texto visible es solo el marcador y el título; la descripción SHALL ir fuera del botón, debajo, enlazada con `aria-describedby`. Con `children`, el componente SHALL pintar el contenido del paso actual y anunciar su cambio a los lectores de pantalla. Sin las props nuevas, `ProgressSteps` SHALL comportarse como hasta ahora.

#### Scenario: Pulsar un paso
- **WHEN** en un `ProgressSteps` de cuatro pasos con `onChange` y el primero como actual se pulsa el tercero
- **THEN** se llama a `onChange(2)`, y cada paso es un botón con el título del paso como nombre

#### Scenario: Descripción fuera del botón
- **WHEN** se pinta un `ProgressSteps` con `onChange` y pasos con descripción
- **THEN** ningún botón contiene la descripción, cada uno la tiene como descripción accesible y axe no marca `label-content-name-mismatch`

#### Scenario: Contenido del actual
- **WHEN** se pinta en vertical con `children={(i) => <p>Paso {i}</p>}` y el segundo como actual
- **THEN** el texto «Paso 1» va dentro del segundo elemento de la lista, bajo su título, en una región que se anuncia al cambiar

#### Scenario: Con teclado
- **WHEN** el usuario llega con Tab a un paso y pulsa Enter
- **THEN** el paso lleva el anillo de foco y se llama a `onChange` con su índice

### Requirement: Cabecera a ancho completo
`HeaderNav` SHALL admitir `fullWidth`, con el que su contenido ocupa todo el ancho disponible con el relleno lateral de siempre, en lugar de centrarse en el contenedor de 1.280 px. Sin la prop, `HeaderNav` SHALL comportarse como hasta ahora.

#### Scenario: Ventana ancha
- **WHEN** se pinta `HeaderNav` con `fullWidth` en una ventana de 1.920 px
- **THEN** la marca empieza a 32 px del borde izquierdo y las acciones acaban a 32 px del derecho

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

### Requirement: Carrusel en tira
`Carousel` SHALL admitir `variant="strip"`, que enseña las diapositivas en una fila que se desplaza en horizontal, se detiene en cada una y deja ver parte de la siguiente, sin flechas y sin JavaScript para desplazarse.

#### Scenario: Deslizar
- **WHEN** a 390 px se pinta un `Carousel` con `variant="strip"` y seis diapositivas, con el JavaScript desactivado
- **THEN** se ve la primera entera y parte de la segunda, la fila se desplaza con el dedo y se detiene en cada diapositiva, y no hay flechas

#### Scenario: Lista con nombre
- **WHEN** un lector de pantalla llega a la tira
- **THEN** la anuncia como lista con su nombre y seis elementos

### Requirement: Interruptor sin etiqueta visible
`Toggle` SHALL aceptar `aria-label` y `aria-labelledby` como nombre accesible del interruptor, también sin `label`.

#### Scenario: En una fila
- **WHEN** se pinta `Toggle` sin `label` y con `aria-label="Activar recordatorio"`
- **THEN** el interruptor tiene `role="switch"` y se llama «Activar recordatorio»

### Requirement: Acompañante de la etiqueta
Los campos con etiqueta (`Input`, `Textarea`, `Select`, `MultiSelect`, `NumberInput` y `TagInput`) y `Toggle` SHALL admitir `labelAside`, un nodo que se pinta al final de la fila de la etiqueta, fuera del elemento `<label>`.

#### Scenario: Cambiado y restablecer
- **WHEN** se pinta `Select` con `label="size"` y `labelAside` con un `Badge` «Cambiado» y un `Button` «Restablecer»
- **THEN** los dos van en la fila de la etiqueta, alineados a la derecha, y pulsar «Restablecer» no abre el desplegable

### Requirement: Líneas destacadas en el código
`CodeSnippet` SHALL admitir `highlight`, en el código o en cada pestaña: una lista de números de línea, desde 1, que se pintan con fondo y raya de marca y que se anuncian como destacadas a los lectores de pantalla. El fondo SHALL cubrir todo el ancho que se desplaza, de borde a borde del bloque, aunque la línea destacada u otra línea sea más larga que el bloque.

#### Scenario: Líneas cambiadas
- **WHEN** se pinta `CodeSnippet` con un código de seis líneas y `highlight={[4, 5]}`
- **THEN** las líneas 4 y 5 llevan el fondo y la raya, y un lector oye una vez que están destacadas

#### Scenario: Línea destacada más larga que el bloque
- **WHEN** una línea destacada no cabe en el bloque y se desplaza hasta el final
- **THEN** el fondo destacado llega hasta el borde derecho del área desplazada, sin dejar texto ni relleno fuera

### Requirement: Buscador con texto inicial
`CommandMenu` SHALL admitir `defaultQuery`, el texto con el que se abre su buscador, y SHALL avisar de él con `onQueryChange` al abrirse.

#### Scenario: Abrir con texto
- **WHEN** se abre `CommandMenu` con `defaultQuery="input"`
- **THEN** el buscador muestra «input», los resultados ya están filtrados y se llama a `onQueryChange("input")`

### Requirement: Hoja inferior
`Slideout` SHALL admitir `side="bottom"`, que lo pinta como una hoja que sube desde abajo, a todo el ancho, con el alto de su contenido hasta el 85 % de la pantalla y su cuerpo con desplazamiento propio. El foco, Escape, la X y el clic fuera SHALL funcionar como en los otros lados.

#### Scenario: Detalle en móvil
- **WHEN** a 390 px se abre un `Slideout` con `side="bottom"` y se pulsa Escape
- **THEN** la hoja ocupa el ancho de la pantalla pegada abajo con el foco dentro, y al cerrarse el foco vuelve a quien la abrió

### Requirement: Comparador con línea
`CompareSlider` SHALL superponer dos capas y descubrir la de abajo hasta una línea que el usuario mueve con el ratón, el dedo o el teclado. El control SHALL ser un deslizador con nombre accesible que anuncia el porcentaje y la capa que se ve a cada lado. La capa tapada SHALL quedar fuera del árbol de accesibilidad.

#### Scenario: Arrastrar
- **WHEN** en un `CompareSlider` con `defaultValue={50}` el usuario lleva la línea al 80 %
- **THEN** se ve el 80 % izquierdo de `before` y el 20 % derecho de `after`, y se llama a `onChange(80)`

#### Scenario: Con teclado
- **WHEN** el usuario llega con Tab al control y pulsa → tres veces y después Fin
- **THEN** el valor pasa a 53 y después a 100, con el anillo de foco visible

#### Scenario: Sin JavaScript
- **WHEN** se pinta en el servidor con `defaultValue={30}`
- **THEN** la línea está al 30 % y las dos capas se ven a su lado

### Requirement: Foco sobre una zona
`Spotlight` SHALL envolver un contenido y, con `active`, rodearlo de un marco de selección y mostrar su nota, que SHALL enlazarse al contenido como descripción y anunciarse al activarse. El marco SHALL ser recto, de color de marca y con un cuadradito blanco de borde de marca en cada esquina, en claro y en oscuro. Sin `active`, SHALL pintar solo el contenido.

#### Scenario: Señalar un cambio
- **WHEN** un `Spotlight` con `note="Ahora en gris"` pasa a `active`
- **THEN** el contenido lleva el marco con sus cuatro cuadraditos, la nota aparece junto a él y un lector oye «Ahora en gris»

#### Scenario: Movimiento reducido
- **WHEN** el sistema pide movimiento reducido
- **THEN** el marco y la nota aparecen sin transición

### Requirement: Bloque plegable
`Disclosure` SHALL pintar un bloque con título, un acompañante opcional a la derecha y un contenido que se abre y se cierra con `<details>`, sin JavaScript, en `sm` y `md`.

#### Scenario: Grupo de propiedades
- **WHEN** se pinta `Disclosure` con `title="Iconos"`, `aside` con «3 props» y `defaultOpen`
- **THEN** se ve abierto, con «3 props» a la derecha del título, y se cierra al pulsar el título también con el JavaScript desactivado

### Requirement: Tarjeta de ejemplo
`ExampleCard` SHALL pintar un espécimen sobre el damero de transparencia con un pie que lleva un veredicto (`do`, `dont`, `instead` o `better`) como palabra e icono, y un texto. SHALL ser una figura con su leyenda.

#### Scenario: Esto no
- **WHEN** se pinta `ExampleCard` con `verdict="dont"`, dos botones primarios dentro y `caption="No apiles dos primarios."`
- **THEN** es un `<figure>` con los botones sobre el damero y una leyenda con un badge de error que dice «Esto no» y el texto

### Requirement: Baldosa de icono
`IconTile` SHALL pintar un icono con su nombre como botón que se puede elegir (o como enlace con `href`), con estado elegido que se anuncia y se ve sin depender solo del color, y con el nombre completo como nombre accesible aunque se recorte.

#### Scenario: Elegir
- **WHEN** se pulsa un `IconTile` con `label="Mail01"` y `onSelect`
- **THEN** se llama a `onSelect`, y con `selected` el botón tiene `aria-pressed="true"` y un filo de 2 px

### Requirement: Muestra de token
`TokenSwatch` SHALL pintar el nombre de un token de color con su valor claro y su valor oscuro a la vez, cada uno con su muestra y su hexadecimal, en fila o en tarjeta, y SHALL copiar su utilidad al pulsarla con el aviso de `CopyTooltip`.

#### Scenario: Los dos temas a la vez
- **WHEN** se pinta `TokenSwatch` de `text-primary` en una página oscura
- **THEN** se ven las muestras `#18181b` y `#fafafa` con sus valores, cada una con un filo que se distingue de su propio color

#### Scenario: Copiar
- **WHEN** el usuario pulsa la utilidad `text-primary`
- **THEN** se copia al portapapeles y se confirma con «Copiado»

### Requirement: Escena de ancho configurable
`StreamScene` SHALL admitir `width`, el ancho lógico del lienzo en px, con 1080 de alto siempre. Sin `width`, o con un valor que no sea un entero de al menos 1920, el lienzo SHALL medir 1920. La cuadrícula y el pie SHALL ocupar todo el ancho, y el bloque central SHALL seguir centrado y al mismo tamaño.

#### Scenario: Ultrapanorámica
- **WHEN** se pinta `StreamScene` con `width={2580}` y `scale={4/3}`
- **THEN** ocupa 3440×1440 px, el pie empieza y acaba a 80 px lógicos de los bordes y el titular está centrado en el lienzo

#### Scenario: Valor no válido
- **WHEN** se pinta `StreamScene` con `width={1280}` o `width={2000.5}`
- **THEN** el lienzo mide 1920×1080, como sin `width`

#### Scenario: Sin width
- **WHEN** se pinta `StreamScene` sin `width`
- **THEN** el HTML es el mismo que antes de este cambio

### Requirement: Acciones en la fila móvil
`HeaderNav` SHALL admitir `mobileActions`, con el que `actions` se pinta también en la fila móvil, entre la marca y el botón de menú (o lo que dé `mobileBar`). Sin la prop, `HeaderNav` SHALL comportarse como hasta ahora.

#### Scenario: Botón de tema en móvil
- **WHEN** se pinta `HeaderNav` con `mobileActions` y un botón de tema en `actions` en una cabecera de 390 px
- **THEN** se ven la marca, el botón de tema y el botón de menú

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

### Requirement: Contadores del directo
`StreamCounter` SHALL enseñar en horizontal hasta dos contadores, cada uno con su texto y su cifra tabular. Al cambiar una cifra, SHALL pasar por los valores intermedios, si los hay, sin desplazarse. Un valor que no sea un entero de 0 o más SHALL pintarse como 0.

#### Scenario: Dos contadores
- **WHEN** se pinta `StreamCounter` con «Muertes» a 37 y «Sustos» a 12
- **THEN** se ven los dos en una fila, con las cifras en números tabulares

#### Scenario: Cambio de cifra
- **WHEN** «Muertes» pasa de 37 a 60
- **THEN** la cifra sube hasta 60 sin moverse de su sitio y sin enseñar decimales

### Requirement: Mensaje destacado del directo
`StreamPinnedMessage` SHALL enseñar un mensaje del chat con su rótulo, sus insignias, el nombre en su tono y el texto como texto plano, con la misma fila que `ChatBox`. Un texto largo SHALL cortarse a cuatro líneas.

#### Scenario: Mensaje con HTML
- **WHEN** se pinta `StreamPinnedMessage` con `text="<b>hola</b>"`
- **THEN** se ve el texto literal `<b>hola</b>`, sin negrita

#### Scenario: Mensaje de 500 caracteres
- **WHEN** el mensaje tiene 500 caracteres
- **THEN** se ven como mucho cuatro líneas y la tarjeta no pasa de su ancho

### Requirement: Medidor del directo
`StreamMeter` SHALL enseñar su texto y una barra de 0 a 100 sin cifras, con `role="meter"`. Con `full`, SHALL marcarse como lleno con un anillo que entra y sale con un fundido.

#### Scenario: Nivel
- **WHEN** se pinta `StreamMeter` con `label="Nivel de miedo"` y `value={64}`
- **THEN** la barra está al 64 %, no hay cifras a la vista y el medidor tiene `aria-valuenow="64"` y se llama «Nivel de miedo»

#### Scenario: Valor fuera de rango
- **WHEN** `value` es 140, −5 o `NaN`
- **THEN** la barra se pinta al 100 %, al 0 % y al 0 %

#### Scenario: Lleno con movimiento reducido
- **WHEN** se pinta con `full` y `prefers-reduced-motion: reduce`
- **THEN** el anillo aparece con un fundido, sin escalas ni desplazamientos

### Requirement: Canje de puntos de canal
`StreamEventType` SHALL incluir `redemption`, con su icono y la etiqueta «Canje de puntos». `StreamAlert` y `StreamEvents` SHALL admitir `reward`, el nombre de la recompensa, que entra en su texto por defecto.

#### Scenario: Alerta de canje
- **WHEN** se pinta `StreamAlert` con `type="redemption"` y `reward="Elige el próximo susto"`
- **THEN** lleva el icono de canje y el texto «Ha canjeado Elige el próximo susto.»

#### Scenario: Canje en la lista
- **WHEN** `StreamEvents` recibe un canje de «Hidratarse»
- **THEN** su fila dice «Canje de puntos - Hidratarse»

### Requirement: Chat seleccionable
`ChatBox` SHALL admitir `onSelect` y `selectedId`. Con `onSelect`, cada mensaje con `id` y sin `selectable: false` SHALL ser un botón que llama a `onSelect` con su mensaje, y el elegido SHALL marcarse con `aria-pressed` y a la vista, con la raya de las líneas destacadas de `CodeSnippet` sobre un fondo de marca. Lo que dice cada botón está en el requisito «Qué hace el clic en el chat». Sin `onSelect`, `ChatBox` MUST NOT tener botones.

#### Scenario: Elegir un mensaje
- **WHEN** en un `ChatBox` con `onSelect` se pulsa el mensaje de «lucia_88»
- **THEN** se llama a `onSelect` con ese mensaje

#### Scenario: Elegido a la vista
- **WHEN** `selectedId` es el de un mensaje
- **THEN** ese mensaje lleva `aria-pressed="true"`, fondo de marca, la raya de 2px en `fg-brand-primary` y la marca «Destacado», y los demás `aria-pressed="false"`

#### Scenario: Con teclado
- **WHEN** se llega con Tab a un mensaje y se pulsa Enter
- **THEN** el mensaje lleva el anillo de foco y la marca «Destacar», y se llama a `onSelect`

#### Scenario: Mensaje no seleccionable
- **WHEN** un mensaje lleva `selectable: false` o no tiene `id`
- **THEN** no es un botón, no se puede elegir y no lleva marca

#### Scenario: Sin onSelect
- **WHEN** se pinta `ChatBox` sin `onSelect`
- **THEN** no hay ningún botón ni marca, y los mensajes se pintan como en el resto del chat

#### Scenario: Chat lleno
- **WHEN** un `ChatBox` con `onSelect` tiene más mensajes de los que caben
- **THEN** los de arriba se salen por arriba, enteros, y ningún mensaje se recorta por dentro

### Requirement: Qué hace el clic en el chat
Cada mensaje seleccionable de un `ChatBox` SHALL decir qué hace: con ratón, al pasar por encima o con el foco, una marca con la chincheta y «Destacar»; en táctil, la chincheta siempre; y el elegido, siempre, con «Destacado». Su nombre accesible SHALL empezar por la acción y decir de quién es el mensaje. Los textos SHALL poder cambiarse con `labels`, y el icono con `selectIcon`.

#### Scenario: Qué hace el clic
- **WHEN** con ratón se pasa por encima de un mensaje seleccionable
- **THEN** sale a su derecha la chincheta con «Destacar», y el texto del mensaje no se mueve

#### Scenario: En táctil
- **WHEN** se pinta un `ChatBox` con `onSelect` en una pantalla sin hover
- **THEN** cada mensaje seleccionable enseña la chincheta sin texto, y el elegido la chincheta con «Destacado»

#### Scenario: Nombre del botón
- **WHEN** un lector de pantalla llega al mensaje de «lucia_88» «¿Has mirado detrás del cuadro?»
- **THEN** lo lee como «Destacar el mensaje de lucia_88: ¿Has mirado detrás del cuadro?»

#### Scenario: Otros textos
- **WHEN** se pasa `labels={{ select: "Responder", selected: "Respondiendo" }}`
- **THEN** la marca y el nombre accesible usan esos textos

#### Scenario: Marca en la primera línea
- **WHEN** un mensaje seleccionable ocupa varias líneas
- **THEN** solo su primera línea deja sitio a la marca, y las demás ocupan todo el ancho

#### Scenario: Nombre muy largo
- **WHEN** a 320 px el nombre de quien escribe no cabe junto a la marca
- **THEN** el nombre se recorta y no queda una línea vacía encima

### Requirement: Enlaces en el chat
`ChatBox` y `StreamPinnedMessage` SHALL marcar como enlace, con el color de marca y subrayado, cada dirección del texto que empiece por `http://`, `https://` o `www.`, sin la puntuación del final. El enlace SHALL seguir siendo texto plano y MUST NOT poder pulsarse. Buscar los enlaces SHALL costar en proporción a la longitud del mensaje, sea cual sea su contenido.

#### Scenario: Mensaje con enlace
- **WHEN** un mensaje dice «mira https://jotis.me.»
- **THEN** `https://jotis.me` se ve subrayado y en el color de marca, el punto final no, y no hay ningún elemento `<a>`

#### Scenario: Con www
- **WHEN** un mensaje dice «www.jotis.me/videos»
- **THEN** `www.jotis.me/videos` se ve como enlace

#### Scenario: Sin protocolo
- **WHEN** un mensaje dice «voy por la v1.2, ok.vale»
- **THEN** no se marca nada como enlace

#### Scenario: Enlace con HTML
- **WHEN** un mensaje dice `https://x.com/<b>hola</b>`
- **THEN** se ve el texto literal, sin negrita

#### Scenario: Mensaje hecho para frenar la pantalla
- **WHEN** un mensaje trae un enlace seguido de 100.000 signos de puntuación
- **THEN** se pinta sin una pausa que se note

### Requirement: Insignias junto al nombre
En `ChatBox` y en `StreamPinnedMessage`, las insignias, el nombre y los dos puntos SHALL ir siempre en la misma línea, con las insignias centradas en altura con el nombre. Un texto largo SHALL partirse después del nombre, nunca entre las insignias y el nombre.

#### Scenario: Mensaje largo con insignias
- **WHEN** «TioBigotes», con las insignias de moderador, sub y VIP, escribe un mensaje de 300 caracteres en un `ChatBox` de 420 px
- **THEN** las tres insignias y «TioBigotes:» están en la primera línea, y el texto sigue a su lado y en las líneas de abajo

#### Scenario: Insignias centradas
- **WHEN** se pinta un mensaje con una insignia
- **THEN** el centro de la insignia y el centro del nombre están a la misma altura, con un píxel de diferencia como mucho

### Requirement: Nivel del título en los componentes de página
`PageHeader` y `StreamScene` SHALL pintar su título como `<h1>` por defecto y SHALL admitir una prop que elige otro nivel de encabezado, de `h1` a `h6`, sin cambiar su aspecto. Así una página que los muestra dentro de otro contenido conserva un solo `<h1>`.

#### Scenario: Por defecto
- **WHEN** se pinta `PageHeader` con un título y sin elegir nivel
- **THEN** el título es un `<h1>`, como hasta ahora

#### Scenario: Dentro de una página con su propio título
- **WHEN** se pinta `PageHeader` eligiendo el nivel `h2`
- **THEN** el título es un `<h2>` con el mismo aspecto, y la página no gana otro `<h1>`

### Requirement: Código sin colorear
`CodeSnippet` SHALL admitir `plain`: el código se pinta sin colorear la sintaxis, en el color del texto. Los números de línea, las líneas destacadas, las pestañas y el botón de copiar SHALL funcionar igual.

#### Scenario: Códigos de recuperación
- **WHEN** se pinta `CodeSnippet` con `plain` y diez códigos de recuperación
- **THEN** todos los códigos salen en el mismo color, y copiar da el mismo texto que sin `plain`

### Requirement: Cabecera dentro de una tarjeta redondeada
`CardHeader` SHALL NOT pintar un fondo propio: el fondo SHALL ser el de la tarjeta que lo contiene. Así no tapa el radio ni el borde de la tarjeta, se dibuje el borde con `border` o con una sombra interior, y sin que la app tenga que poner `overflow-hidden`.

#### Scenario: Tarjeta con borde de sombra interior
- **WHEN** se pinta `CardHeader` como primer hijo de un contenedor con `rounded-xl`, fondo `bg-primary` y el borde dibujado con una sombra interior
- **THEN** el borde se ve entero, también arriba y en las esquinas

#### Scenario: Tarjeta con borde de verdad
- **WHEN** el mismo contenedor dibuja el borde con `border`
- **THEN** las esquinas superiores siguen el radio y el borde se ve entero

### Requirement: Aviso solo con título
`Alert` y `Notification` sin descripción, acciones ni barra de progreso SHALL centrar en vertical el título con el icono. Con cualquiera de ellos, el título SHALL seguir arriba, alineado con el icono como hasta ahora.

#### Scenario: Alert de una línea
- **WHEN** se pinta `Alert` solo con `title="Guardado"`
- **THEN** el centro del título y el centro del icono están a la misma altura

### Requirement: Código de verificación fluido
`VerificationCodeInput` SHALL encoger sus casillas y su cifra cuando no caben con el tamaño pedido, sin desbordar su contenedor, y SHALL mantenerlas cuadradas. Con sitio de sobra, cada casilla SHALL medir lo de su tamaño (`sm`, `md` o `lg`). Un código de 6 dígitos SHALL caber en 280px de ancho.

#### Scenario: Dentro de una tarjeta en un móvil
- **WHEN** se pinta un `VerificationCodeInput` de 6 dígitos y `size="md"` en un contenedor de 280px
- **THEN** las seis casillas y el guion caben en una fila, sin barra de desplazamiento, y cada cifra se ve entera dentro de su casilla

#### Scenario: Con sitio de sobra
- **WHEN** se pinta el mismo componente en un contenedor de 800px
- **THEN** cada casilla mide 80px, como hasta ahora

### Requirement: HTML inicial del editor
La documentación de `defaultValue` en `TextEditor`, en su tipo y en su ficha de la guía, SHALL decir que se pinta como HTML y que solo admite HTML de confianza o ya limpio.

#### Scenario: Leer la ficha
- **WHEN** un agente pide `get_component` con `TextEditor`
- **THEN** la descripción de `defaultValue` dice que es HTML que se pinta tal cual y que hay que limpiarlo si viene de un usuario

### Requirement: Cola de avisos
La librería SHALL exportar `ToastProvider` y `useToast`. `show(props)` SHALL añadir una `Notification` a una región fija abajo a la derecha y devolver su id. `dismiss(id)` SHALL quitarla, y también se quita cuando ella misma se cierra. Como mucho SHALL haber 5 a la vez: al añadir el sexto, sale el más antiguo. `useToast` fuera del proveedor SHALL lanzar un error que lo nombre.

#### Scenario: Aviso tras una acción
- **WHEN** un botón dentro de `ToastProvider` llama a `show({ title: "Guardado" })`
- **THEN** aparece una `Notification` «Guardado» en la región, y se va sola a los 6 s

#### Scenario: Demasiados avisos
- **WHEN** se llama a `show` seis veces seguidas
- **THEN** la región tiene 5 avisos y falta el primero

#### Scenario: Sin proveedor
- **WHEN** un componente llama a `useToast` fuera de `ToastProvider`
- **THEN** lanza un error que dice que falta `ToastProvider`

### Requirement: Valor copiable
La librería SHALL exportar `CopyValue`, que muestra un valor y, a su lado, un botón solo icono. Ese botón SHALL copiar `value` con `useCopy`, cambiar su icono a un check durante un momento y llevar como nombre accesible el texto de `labels.copy` («Copiar» por defecto). Lo que se ve SHALL ser `children` o, sin ellos, el propio `value`.

#### Scenario: Copiar un IBAN
- **WHEN** se pulsa el botón de `<CopyValue value="ES91 2100 0418 4502 0005 1332" />`
- **THEN** el portapapeles tiene ese IBAN y el botón muestra el check

### Requirement: Contenedor de página
La librería SHALL exportar `Container`, que centra su contenido con ancho máximo `container-max-width-desktop`, padding horizontal `container-padding-mobile` y `container-padding-desktop` desde `lg` (1024 px). `as` SHALL elegir la etiqueta, que por defecto es `div`.

#### Scenario: Página en un móvil
- **WHEN** se pinta un `Container` en una pantalla de 360 px
- **THEN** su contenido empieza a 16 px del borde

#### Scenario: Página en escritorio ancho
- **WHEN** se pinta en una pantalla de 1600 px
- **THEN** el contenedor mide 1280 px, está centrado y tiene 32 px de padding a cada lado

### Requirement: Nombre del disparador del menú
`Dropdown` SHALL aceptar `triggerLabel`, el nombre accesible del disparador por defecto, sin cambiar su texto visible. El menú, que React Aria nombra a partir de su disparador, SHALL anunciarse con ese mismo nombre. Con `trigger` propio SHALL ignorarse.

#### Scenario: Acciones de una fila
- **WHEN** una fila pinta `<Dropdown label="Acciones" triggerLabel="Acciones de Ana García" items={...} />`
- **THEN** el botón se ve como «Acciones», y tanto el botón como el menú abierto se anuncian como «Acciones de Ana García»

### Requirement: Tabla con muchas columnas
La ficha de `Table` SHALL enseñar cómo encajar muchas columnas juntando dos datos en una celda de texto con `{ title, subtitle }`, con un ejemplo de código.

#### Scenario: Ocho columnas
- **WHEN** alguien busca en la ficha de `Table` qué hacer cuando no caben las columnas
- **THEN** encuentra la sección «Muchas columnas» y su ejemplo

### Requirement: Catálogo de textos del paquete
Los textos que trae `@jotis-me/react` SHALL vivir en el catálogo `es`, exportado junto a su tipo `Messages`, y en ningún otro sitio del código de los componentes. Los mensajes con datos SHALL ser funciones que devuelven la frase completa, y sus plurales SHALL resolverse con `Intl.PluralRules` del idioma del catálogo.

#### Scenario: Sin textos en el JSX
- **WHEN** se buscan textos para el usuario escritos en el JSX de los componentes
- **THEN** no hay ninguno: todos salen del catálogo, de `labels` o de las props de quien los usa

#### Scenario: Plural del catálogo
- **WHEN** `es.pollVotes(1)` y `es.pollVotes(3)`
- **THEN** devuelven «1 voto» y «3 votos», resueltos con `Intl.PluralRules("es")`

### Requirement: Proveedor de textos
La librería SHALL exportar `RegulaMessages`, que recibe un catálogo entero o una parte (`MessagesOverride`) y lo aplica a todos los componentes que tiene debajo, sobre el catálogo `es`, también a los que pinta un Server Component. Sin proveedor, los componentes SHALL hablar en español. Las fechas y los números que escriben los componentes SHALL seguir el `locale` del catálogo.

#### Scenario: Otro idioma para toda la app
- **WHEN** una app envuelve su raíz en `<RegulaMessages messages={{ close: "Close" }}>` y pinta un `Modal`
- **THEN** el botón de cerrar del modal se llama «Close»

#### Scenario: Página de servidor
- **WHEN** en Next, un layout pone el catálogo `en` y una página de servidor pinta `SocialButton`, `Spinner` y `Breadcrumbs`
- **THEN** el HTML que llega del servidor ya trae sus textos y sus nombres accesibles en inglés, y no hay avisos de hidratación

#### Scenario: Fechas en el idioma del catálogo
- **WHEN** se pinta un `CalendarView` dentro de `<RegulaMessages messages={{ locale: "en-GB" }}>`
- **THEN** el mes se escribe en inglés

#### Scenario: Tamaño de archivo en el idioma del catálogo
- **WHEN** se pinta un `FileUpload` con un archivo de 1.536 bytes dentro de `<RegulaMessages messages={{ locale: "en-GB" }}>`
- **THEN** el tamaño se escribe `1.5 KB` y no `1,5 KB`

### Requirement: Textos de cada componente sustituibles
Todo texto propio de un componente SHALL poder cambiarse en él, con `labels` o con su prop, y lo que llegue por ahí SHALL mandar sobre el proveedor y sobre el catálogo `es`, también en un Server Component.

#### Scenario: Un caso suelto
- **WHEN** dentro de un `RegulaMessages` en inglés se pinta `<Pagination labels={{ previous: "Atrás" }} />`
- **THEN** el botón de la página anterior dice «Atrás» y el resto, lo del proveedor

#### Scenario: Server Component
- **WHEN** un Server Component de Next pinta `<Spinner labels={{ loading: "Loading…" }} />`
- **THEN** su texto accesible es «Loading…»

### Requirement: Texto de los campos en pantallas táctiles
Todo campo de `@jotis-me/react` en el que se escribe o se elige con un control nativo SHALL pintar su texto a 16 px o más cuando el puntero principal es táctil, en todos sus tamaños. Con ratón SHALL conservar el tamaño de su `size`. La altura del campo SHALL NOT cambiar.

#### Scenario: Input pequeño en un móvil
- **WHEN** se pinta un `Input` con `size="sm"` en un dispositivo con puntero táctil
- **THEN** su texto mide 16 px y el campo sigue midiendo 36 px de alto

#### Scenario: Input pequeño con ratón
- **WHEN** se pinta el mismo `Input` en un ordenador con ratón
- **THEN** su texto mide 14 px

#### Scenario: Campo dentro de otro componente
- **WHEN** se abre en un móvil el buscador de un `Dropdown` o el campo de enlace o de color de un `TextEditor`
- **THEN** lo que se escribe mide 16 px

### Requirement: Marcar una opción no mueve la página
`Checkbox`, `Radio` y `Tag` con casilla SHALL ocupar el mismo sitio y dar el mismo alto a su línea marcados y sin marcar, también dentro de un bloque normal, sin que la app los envuelva en otra caja.

#### Scenario: Casilla en un bloque normal
- **WHEN** el usuario marca un `Checkbox` que está dentro de un `<div>` sin estilos
- **THEN** el alto del `<div>` y la posición de la casilla son los mismos que antes

#### Scenario: Botón de opción en un bloque normal
- **WHEN** el usuario elige un `Radio` que está dentro de un `<div>` sin estilos
- **THEN** el alto del `<div>` y la posición del botón son los mismos que antes

#### Scenario: Seleccionar en una tabla
- **WHEN** el usuario marca una fila o «seleccionar todo» en una `Table` con selección
- **THEN** el alto de las filas y la posición de las casillas no cambian

#### Scenario: Selección parcial
- **WHEN** un `Checkbox` pasa de vacío a `indeterminate`
- **THEN** el alto de su línea y su posición no cambian

#### Scenario: Sin marcar no se ve la marca
- **WHEN** se mira un `Checkbox` o un `Radio` sin marcar
- **THEN** la caja está vacía, igual que antes de este cambio

### Requirement: Elegir mes y año en el calendario
El calendario de `DatePicker` SHALL dejar elegir el mes y el año con dos desplegables con el aspecto de `Select`, con una fecha y con un rango, además de avanzar mes a mes. El de los años SHALL tener buscador. Sin `min` ni `max`, los años SHALL llegar al menos a cien años atrás.

#### Scenario: Llegar a un año lejano
- **WHEN** el calendario está en diciembre de 2026 y el usuario elige «1989» y «marzo»
- **THEN** el calendario enseña marzo de 1989

#### Scenario: Buscar un año
- **WHEN** el usuario escribe `198` en el desplegable de años
- **THEN** la lista enseña solo los años de 1980 a 1989

#### Scenario: Cerrar solo la lista
- **WHEN** la lista de años está abierta y el usuario pulsa Escape
- **THEN** se cierra la lista y el calendario sigue abierto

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
Con `time`, `DatePicker` SHALL pedir la fecha y una hora de 24 horas en el mismo campo. Con `times`, SHALL aceptar solo las horas de la lista. Ninguno de los dos es para rangos. Al salir del campo SHALL llamar a `onApply` si cambió el día o la hora, y no SHALL llamarlo si no cambió nada.

#### Scenario: Fecha y hora seguidas
- **WHEN** el usuario escribe `160420281030` en un `DatePicker` con `time`
- **THEN** el campo muestra `16/04/2028, 10:30` y `onApply` recibe `start` con esa hora puesta

#### Scenario: Hora que no está disponible
- **WHEN** `times` es `["09:00", "09:30"]` y el usuario escribe un día y las `10:15`
- **THEN** se ve un error que dice que esa hora no está disponible

#### Scenario: Cambiar solo la hora
- **WHEN** el campo muestra `16/04/2028, 10:30`, el usuario cambia la hora a `11:45` y sale
- **THEN** el campo muestra `16/04/2028, 11:45` y `onApply` recibe esa hora

#### Scenario: Salir sin cambiar nada
- **WHEN** el usuario entra en un campo con fecha y hora, escribe lo mismo que había y sale
- **THEN** `onApply` no se llama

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

### Requirement: Alto de la lista de Select
La lista de `Select`, con y sin buscador, SHALL medir 288 px de alto como mucho y desplazarse por dentro.

#### Scenario: Muchas opciones
- **WHEN** se abre un `Select` con 200 opciones
- **THEN** la lista mide 288 px o menos y enseña la opción elegida

### Requirement: Borde del grupo de botones
`ButtonGroup` SHALL enseñar entero su borde exterior, también en las esquinas y junto al botón elegido. El anillo de foco de cada botón SHALL verse entero.

#### Scenario: Borde a la vista
- **WHEN** se pinta un `ButtonGroup` con el primer botón elegido
- **THEN** el borde `border-primary` rodea el grupo sin cortes

### Requirement: Modal sin botones
Sin `actions`, `Modal` SHALL dejar bajo su contenido el mismo margen que a los lados.

#### Scenario: Solo título y descripción
- **WHEN** se pinta un `Modal` con título y descripción y sin `actions`
- **THEN** quedan 24 px entre la descripción y el borde de abajo

### Requirement: Listas de los filtros y de las celdas
`FilterMenu`, `FilterPanel`, `FilterBar` y las celdas con desplegable de `Table` SHALL usar la lista de `Select`, no la del navegador.

#### Scenario: Elegir el campo de un filtro
- **WHEN** el usuario abre «Campo» en un `FilterPanel`
- **THEN** sale la lista de Regula, y Escape cierra solo la lista

#### Scenario: Celda de una tabla
- **WHEN** el usuario cambia el valor de una celda con desplegable
- **THEN** la lista se ve entera, aunque la tabla recorte su contenido

### Requirement: Bordes a la vista
Un fondo interior MUST NOT tapar el borde de `Table`, de `MessageInput`, de los campos de formulario ni de los botones de cambiar de mes de `CalendarView`, tampoco al pasar el cursor.

#### Scenario: Cabecera de la tabla
- **WHEN** se pinta un `Table`
- **THEN** su borde se ve sin cortes a los lados de la cabecera

#### Scenario: Mensaje avanzado en foco
- **WHEN** el campo de un `MessageInput` con `variant="advanced"` recibe el foco
- **THEN** un único borde de marca rodea la caja entera, también la barra de abajo

#### Scenario: Botón pegado al campo
- **WHEN** se pulsa el `trailingButton` de un `Input`, o el botón de sumar de un `NumberInput`, y el cursor sigue encima
- **THEN** el borde de foco rodea el campo entero, también por el lado del botón

#### Scenario: Cambiar de mes
- **WHEN** el cursor está sobre «Mes siguiente» en `CalendarView`
- **THEN** el borde del grupo se ve sin cortes

### Requirement: Banner y Pagination en poco espacio
`Banner` y `Pagination` SHALL adaptarse al ancho de su contenedor, no al de la ventana, sin montar ni cortar su contenido.

#### Scenario: Banner estrecho
- **WHEN** un `Banner` con dos botones está en un contenedor de 340 px
- **THEN** los botones van debajo del texto

#### Scenario: Pagination estrecha
- **WHEN** una `Pagination` de doce páginas está en un contenedor de 340 px
- **THEN** «Anterior» y «Siguiente» se ven y nada se sale

### Requirement: Marco del portátil
`LaptopMockup` SHALL dejar el mismo marco a la izquierda y a la derecha de la pantalla, y la pantalla SHALL tener las esquinas redondas.

#### Scenario: Marco igual a los lados
- **WHEN** se pinta un `LaptopMockup` a cualquier ancho
- **THEN** los dos lados del marco miden lo mismo

### Requirement: Un campo desactivado no se envía ni se cambia
Un componente de formulario con `disabled` y `name` SHALL quedar fuera del envío del formulario, como un campo nativo. `FileUpload` con `disabled` SHALL NOT dejar quitar archivos de su lista.

#### Scenario: Enviar con campos desactivados
- **WHEN** un formulario tiene `MultiSelect`, `TagInput` y `VerificationCodeInput` con valor, `name` y `disabled`, y se envía
- **THEN** el formulario no lleva ninguno de los tres

#### Scenario: Quitar un archivo con la subida desactivada
- **WHEN** `FileUpload` tiene un archivo en la lista y `disabled`
- **THEN** su botón de quitar está desactivado y `onRemove` no se llama

### Requirement: Recorrer los datos de una gráfica
`BarChart`, `LineChart` y `RadarChart` SHALL enseñar, al pasar el ratón, tocar o recorrer con las flechas, una burbuja con la etiqueta y el valor de cada serie visible en esa posición. La burbuja SHALL quedar dentro del ancho de la gráfica.

#### Scenario: Pasar el ratón por un mes
- **WHEN** el puntero está sobre octubre en un `LineChart` con dos series, lejos de las líneas
- **THEN** se ven la guía vertical en octubre y una burbuja con el valor de las dos series

#### Scenario: Tocar en el móvil
- **WHEN** se toca una barra a 360 px
- **THEN** la burbuja aparece y sigue visible al levantar el dedo, hasta tocar fuera

#### Scenario: Total de una pila
- **WHEN** se recorre un `BarChart` apilado con varias series visibles
- **THEN** la burbuja termina con el total

### Requirement: Gráficas con teclado
Cada gráfica interactiva SHALL poder usarse entera con teclado: las flechas, Inicio y Fin recorren, Intro o Espacio seleccionan y Escape quita la burbuja y la selección. Lo recorrido SHALL anunciarse a los lectores de pantalla.

#### Scenario: Recorrer y seleccionar
- **WHEN** el foco entra en un `BarChart` y se pulsan flecha izquierda e Intro
- **THEN** queda seleccionada la penúltima barra, y su etiqueta y sus valores se anuncian

#### Scenario: Medir con teclado
- **WHEN** en un `LineChart` se pulsa Mayúsculas y flecha izquierda tres veces
- **THEN** queda medido un tramo de tres pasos

#### Scenario: Circular sin leyenda
- **WHEN** un `PieChart` lleva `legend={false}`
- **THEN** sus porciones se pueden recorrer y seleccionar igualmente con teclado

### Requirement: Seleccionar en una gráfica
`BarChart` SHALL permitir seleccionar una o varias posiciones, `LineChart` un tramo, y `PieChart` y `ActivityGauge` una parte. Cada una SHALL avisar del cambio con `onSelect` y admitir la selección desde fuera con `selected` o de inicio con `defaultSelected`. En `BarChart` y `LineChart`, una posición que ya no existe SHALL NOT contar: ni atenúa las demás ni sale en `onSelect`.

#### Scenario: Dos gráficas conectadas
- **WHEN** se seleccionan agosto y octubre en un `BarChart` cuyo `onSelect` cambia los datos de un `PieChart`
- **THEN** el `PieChart` pasa a repartir la suma de esos dos meses

#### Scenario: Selección desde fuera
- **WHEN** el padre pasa `selected` y no lo cambia al recibir `onSelect`
- **THEN** la gráfica sigue enseñando la selección que dice el padre

#### Scenario: Parte fija
- **WHEN** se pulsa una porción de un `PieChart` y se aparta el puntero
- **THEN** su nombre, su valor y su porcentaje siguen en el centro hasta pulsarla otra vez

#### Scenario: Cambiar a un periodo más corto
- **WHEN** está seleccionada la barra 12 y la gráfica pasa a tener tres barras
- **THEN** las tres se ven sin atenuar, y al seleccionar la primera `onSelect` recibe solo su posición

### Requirement: Resumen de la selección
`BarChart` y `LineChart` SHALL describir la selección con texto debajo del dibujo, con un botón para quitarla, y SHALL reservar su sitio para que la página no salte.

#### Scenario: Un mes
- **WHEN** se selecciona octubre, con 1.005 €, y septiembre suma 940 €
- **THEN** el resumen dice el total de octubre y que son 65 € más que en septiembre

#### Scenario: Varios meses
- **WHEN** se seleccionan dos meses que suman 2.128 €
- **THEN** el resumen dice cuántos meses son, su suma y su media

#### Scenario: Serie oculta
- **WHEN** se oculta una serie con un mes seleccionado
- **THEN** el resumen se recalcula sin esa serie

### Requirement: Medir y ampliar un tramo
`LineChart` SHALL medir la diferencia de cada serie visible entre dos posiciones al arrastrar de una a otra, en valor y en porcentaje, y SHALL ofrecer ampliar ese tramo y volver a verlo todo. En táctil, arrastrar en vertical SHALL seguir desplazando la página.

#### Scenario: Medir
- **WHEN** se arrastra de febrero, con 880 €, a agosto, con 1.240 €
- **THEN** el resumen dice +360 € y +41 %

#### Scenario: Partir de cero
- **WHEN** el valor del principio del tramo es 0
- **THEN** el resumen enseña la diferencia sin porcentaje

#### Scenario: Ampliar
- **WHEN** se amplía el tramo de febrero a agosto
- **THEN** solo se ven esos meses, la escala se ajusta a ellos y hay un botón para ver todos

### Requirement: Leyenda que controla las series
En `BarChart`, `LineChart` y `RadarChart`, la leyenda SHALL ocultar o mostrar una serie al pulsar su nombre y resaltarla al pasar o al recibir el foco. Siempre SHALL quedar una serie visible, y ninguna SHALL cambiar de color al ocultar otra. Una serie oculta SHALL seguir oculta por su nombre cuando cambian las series; sin nombre, o con uno repetido, por su posición. `ChartLegend` suelta SHALL ser una lista sin botones salvo que reciba `onToggle`.

#### Scenario: Ocultar una serie
- **WHEN** se pulsa «Hogar» en la leyenda de un `BarChart`
- **THEN** la serie desaparece, la escala se ajusta a las demás y el botón queda sin marcar para los lectores de pantalla

#### Scenario: Última serie
- **WHEN** se pulsa la única serie visible
- **THEN** sigue visible

#### Scenario: Leyenda suelta
- **WHEN** se pinta `ChartLegend` sin `onToggle`
- **THEN** es una lista de nombres con su color, sin nada que reciba el foco

#### Scenario: Llegan otras series
- **WHEN** «Ocio» está oculta entre «Hogar», «Ocio» y «Viajes», y la app quita «Hogar»
- **THEN** «Ocio» sigue oculta y «Viajes» sigue visible

### Requirement: Animación de los datos
Las gráficas SHALL animar el paso de los valores anteriores a los nuevos al ocultar una serie, cambiar entre apiladas y agrupadas, ampliar un tramo o recibir datos nuevos, en 300 ms como mucho. Una acción nueva SHALL partir de lo que se ve en ese momento. Nada SHALL moverse al cargar ni sin una acción o un dato nuevo.

#### Scenario: Cambio a mitad de animación
- **WHEN** se oculta una serie y se vuelve a mostrar antes de que termine
- **THEN** la gráfica vuelve desde donde estaba, sin saltos

#### Scenario: Movimiento reducido
- **WHEN** el sistema pide movimiento reducido
- **THEN** cada cambio aparece de golpe en su estado final

#### Scenario: Burbuja y resaltado
- **WHEN** el puntero cambia de mes
- **THEN** la burbuja y la guía cambian al instante, sin transición

### Requirement: Escala de las gráficas
`BarChart` y `LineChart` SHALL usar una escala que incluye el cero y baja de él si hay negativos, con marcas redondas que no se repiten. `RadarChart` con `max` a cero o menos SHALL usar la misma escala que sin `max`. En `PieChart` y `ActivityGauge`, un dato que no es un número SHALL contar como cero. `LineChart`, `BarChart` y `RadarChart` SHALL mantener el texto a 12 px o más en cualquier ancho una vez activas y SHALL saltarse etiquetas del eje antes que solaparlas.

#### Scenario: Negativos
- **WHEN** los valores van de -240 a 180
- **THEN** las barras negativas bajan desde la línea del cero y el eje enseña números negativos

#### Scenario: Máximo pequeño
- **WHEN** el mayor valor es 1
- **THEN** cada marca del eje enseña un número distinto

#### Scenario: Móvil
- **WHEN** una gráfica con doce meses se ve a 360 px
- **THEN** el texto mide 12 px y las etiquetas no se solapan

#### Scenario: Radar sin datos
- **WHEN** un `RadarChart` recibe `max={0}` y todos sus valores son cero
- **THEN** su escala es la misma que sin `max`, sin marcas repetidas

#### Scenario: Dato que no es un número
- **WHEN** un anillo de `ActivityGauge` con `format` recibe `NaN`
- **THEN** se lee el cero con ese formato y en ningún sitio «NaN»

### Requirement: Dibujo de las gráficas
`BarChart` SHALL redondear solo los extremos de la pila que no tocan el cero y separar los tramos 2 px. `LineChart` SHALL marcar con un punto solo el final y la posición recorrida, medida o señalada con `marker`. `RadarChart` SHALL pintar su escala por encima de los polígonos. `PieChart` SHALL dibujar bien cualquier porción, por pequeña que sea, y omitir las de valor cero.

#### Scenario: Última serie a cero
- **WHEN** la última serie de una pila vale 0 en un mes
- **THEN** esa barra acaba redondeada en la serie anterior

#### Scenario: Porción diminuta
- **WHEN** una porción es el 0,1 % del total
- **THEN** se dibuja sin deformar las demás y su valor se lee en la lista

#### Scenario: Escala del radar
- **WHEN** tres polígonos cubren el eje de arriba
- **THEN** los números de la escala se leen enteros

### Requirement: Valores en la leyenda de la circular
La leyenda de `PieChart` y de `ActivityGauge` SHALL enseñar el nombre, el valor y el porcentaje de cada parte, y SHALL resaltarla en el dibujo al pasar o al recibir el foco. El dato resaltado SHALL ocupar el centro.

#### Scenario: Pasar por la lista
- **WHEN** el puntero está sobre «Ocio» en la lista de un `PieChart`
- **THEN** su porción destaca y el centro dice «Ocio», su valor y su porcentaje

#### Scenario: Sin nada resaltado
- **WHEN** no hay ninguna parte resaltada ni seleccionada
- **THEN** el centro enseña `center`, y en `ActivityGauge` `label` y `value`

### Requirement: Formato serializable en las gráficas
`format` SHALL admitir una función o un objeto con opciones de `Intl.NumberFormat`. Con el objeto, la gráfica SHALL enseñar los mismos textos en una página de servidor de Next.js, en una isla de Astro y en un componente de cliente. Sin `format`, los números SHALL salir con los separadores del idioma del catálogo.

#### Scenario: Página de servidor de Next.js
- **WHEN** una página de servidor pinta `BarChart` con `format={{ style: "currency", currency: "EUR" }}`
- **THEN** compila, los valores salen en euros y la gráfica es interactiva sin avisos en consola

#### Scenario: Isla de Astro
- **WHEN** una página Astro pinta esa gráfica con `client:visible` y se oculta una serie
- **THEN** las marcas nuevas del eje siguen saliendo en euros

### Requirement: Gráficas sin JavaScript
Las gráficas SHALL pintarse en el servidor con su dibujo, su leyenda y su tabla, y activarse sin que cambie el alto de la página. Con `interactive={false}` SHALL quedar como dibujo, sin controles, resumen ni nada que reciba el foco.

#### Scenario: Astro sin directiva
- **WHEN** una página Astro pinta `LineChart` sin directiva `client:*`
- **THEN** se ven las líneas, los ejes y la leyenda

#### Scenario: Activación
- **WHEN** una gráfica se activa a 360 px
- **THEN** ocupa el mismo alto que antes de activarse

#### Scenario: Dentro de una maqueta
- **WHEN** un `LineChart` con `interactive={false}` va dentro de una pantalla de muestra
- **THEN** el tabulador no se detiene en él

### Requirement: Tabla de valores de las gráficas
Las cinco gráficas SHALL llevar sus valores, ya formateados, en una tabla para lectores de pantalla con el nombre de la gráfica, incluidas las series ocultas desde la leyenda.

#### Scenario: Barras
- **WHEN** un lector de pantalla llega a un `BarChart` con doce meses y tres series
- **THEN** encuentra una tabla con una fila por mes y una columna por serie

### Requirement: Botón que cede al pulsarlo
`Button`, `ButtonUtility` y `CloseButton` SHALL encoger un poco mientras se pulsan y volver al soltar. La zona que se pulsa no SHALL encoger, y la acción SHALL ocurrir al soltar, sin esperar a la animación. Los botones desactivados, los que están cargando, los que tienen aspecto de enlace y los que abren un panel (`aria-expanded`) no SHALL encoger.

#### Scenario: Clic en el borde
- **WHEN** en Chromium, Firefox o WebKit se pulsa y se suelta a 1 px del borde de un `Button` de cualquier tamaño, también a todo el ancho
- **THEN** recibe el clic

#### Scenario: Botón desactivado
- **WHEN** se mantiene pulsado un `Button` con `disabled`
- **THEN** no cambia de tamaño

#### Scenario: Botón que abre un menú
- **WHEN** se mantiene pulsado el botón de un `Dropdown`
- **THEN** no cambia de tamaño, y el menú sale alineado con él

### Requirement: Indicador de carga que se abre hueco
Al pasar `loading` de `false` a `true` en un `Button` sin icono delante, el indicador SHALL aparecer abriéndose hueco, y al volver a `false` el hueco SHALL cerrarse. Un `Button` sin la prop `loading` SHALL conservar su HTML.

#### Scenario: Guardar
- **WHEN** `loading` pasa a `true` en un botón «Guardar cambios»
- **THEN** el ancho del botón crece de forma continua hasta el definitivo y el botón ignora las pulsaciones desde el primer momento

### Requirement: Indicador que se desliza
En `Tabs` y `ButtonGroup`, el indicador de la opción elegida SHALL deslizarse desde la anterior y ajustarse a su tamaño, en todos los tipos, tamaños y orientaciones. Elegir otra opción a mitad SHALL cambiar el rumbo desde donde está. Al cargar la página no SHALL moverse.

#### Scenario: Dos opciones seguidas
- **WHEN** se elige «Tablero» y, a mitad de la animación, «Mes»
- **THEN** el indicador va hacia «Mes» desde donde estaba, sin saltar, y «Mes» queda elegida al momento

#### Scenario: Cambio de tamaño
- **WHEN** se cambia el ancho de la ventana después de elegir
- **THEN** el indicador sigue justo sobre la opción elegida

### Requirement: Tirador que se estira
El tirador de `Toggle` SHALL ensancharse mientras se mantiene pulsado y recuperar su ancho por el camino, de modo que al llegar ya tenga su tamaño, con ratón y con toque, en los dos tamaños y las dos variantes.

#### Scenario: Toque rápido
- **WHEN** en una pantalla táctil se toca un `Toggle`
- **THEN** el tirador no cambia de ancho después de llegar a su sitio

### Requirement: Marca que se dibuja
En `Checkbox`, `Radio`, `RadioGroup` y `MultiSelect`, la marca SHALL dibujarse o crecer al elegir y fundirse entera al quitarla. Nada SHALL desaparecer de golpe ni mover el texto de al lado.

#### Scenario: Desmarcar
- **WHEN** se desmarca un `Checkbox`
- **THEN** la marca se funde a la vez que el fondo y no queda ningún resto a la vista

### Requirement: Entrada y salida de Modal y Slideout
`Modal` y `Slideout` SHALL entrar en 260 ms y salir en 160 ms cuando cambia `open`. Desde que empieza la salida, la página SHALL poder usarse y el foco SHALL volver a quien los abrió. Mientras salen SHALL verse su último contenido.

#### Scenario: Seguir trabajando
- **WHEN** se cierra un `Modal` y se pulsa enseguida un botón de la página
- **THEN** ese botón recibe el clic aunque el `Modal` aún se esté yendo

#### Scenario: Contenido que se vacía
- **WHEN** la app cierra con `open={false}` y a la vez deja `title` sin valor
- **THEN** el título anterior se ve hasta que termina la salida

#### Scenario: Abrir de nuevo a mitad
- **WHEN** `open` vuelve a `true` durante la salida
- **THEN** la capa se queda abierta con el foco dentro

### Requirement: Paneles que salen de su botón
Los paneles flotantes de `Dropdown`, `Select`, `DatePicker`, `MultiSelect`, `ContextMenu` y los demás componentes con la misma capa SHALL aparecer desplazándose desde quien los abre en 160 ms y volver hacia él al cerrarse, sin cambiar de tamaño. Las opciones SHALL poder elegirse desde el primer momento, con puntero y con teclado.

#### Scenario: Panel hacia arriba
- **WHEN** un `Select` se abre hacia arriba por falta de sitio
- **THEN** el panel aparece subiendo desde quien lo abre

#### Scenario: Lista larga con una opción elegida al final
- **WHEN** se abre un campo cuya opción elegida no cabe a la vista
- **THEN** la lista se abre con esa opción visible, la página no se desplaza y la lista sigue abierta

#### Scenario: Elegir con teclado sin esperar
- **WHEN** se abre un `Dropdown` con Enter y se pulsa enseguida flecha abajo y Enter
- **THEN** se ejecuta la opción

### Requirement: Accordion que se despliega
La respuesta de `Accordion` SHALL abrirse y cerrarse cambiando de alto en 260 ms, y el icono SHALL pasar de más a menos con ella. Cerrada, no SHALL recibir el foco ni leerse.

#### Scenario: Cerrar una pregunta
- **WHEN** se cierra una pregunta que tiene otras debajo
- **THEN** las de debajo suben de forma continua, sin un salto al final

#### Scenario: Enlace en una respuesta cerrada
- **WHEN** se recorre con Tab un `Accordion` cerrado cuya respuesta tiene un enlace
- **THEN** el foco no entra en el enlace

### Requirement: Bloques y submenús que se despliegan
`Disclosure` y los submenús de `SidebarNav`, con botón o nativos, SHALL abrirse y cerrarse cambiando de alto en 260 ms. Los nativos SHALL seguir funcionando sin JavaScript. Donde el navegador no permita animar el cierre, SHALL cerrarse al momento.

#### Scenario: Submenú nativo
- **WHEN** en Chromium, Firefox o WebKit se abre y se cierra un submenú de `SidebarNav` con `disclosure="native"`
- **THEN** los elementos de debajo se mueven de forma continua en los dos sentidos, sin un salto al final

#### Scenario: Submenú abierto al cargar
- **WHEN** se carga una página cuyo grupo actual ya está abierto
- **THEN** el submenú se ve abierto desde la primera pintura, sin moverse

### Requirement: Buscador que no hace esperar
`CommandMenu` SHALL entrar y salir en 160 ms, con el foco en su campo desde el primer momento. Los resultados SHALL cambiar sin animación al escribir.

#### Scenario: Escribir enseguida
- **WHEN** se pulsa Ctrl+K y se escribe «modal» sin esperar
- **THEN** el campo tiene las cinco letras

### Requirement: Tooltip que aparece con fundido
`Tooltip` SHALL aparecer y desaparecer con un fundido de 100 ms, sin desplazarse. Con uno ya abierto, pasar a otro disparador SHALL cambiarlo al momento.

#### Scenario: Recorrer una barra de iconos
- **WHEN** se pasa el puntero de un botón con `Tooltip` abierto al de al lado
- **THEN** se ve el segundo al momento y nunca hay dos a la vez

### Requirement: Avisos que se recolocan
En `ToastProvider`, un aviso SHALL entrar y salir con movimiento, y los demás SHALL ocupar su sitio de forma continua. Un aviso que está saliendo no SHALL contar para el máximo de cinco, ni recibir el foco ni el puntero.

#### Scenario: Cerrar uno del medio
- **WHEN** hay cuatro avisos y se cierra el tercero
- **THEN** los de encima bajan hasta su sitio sin ningún salto al terminar

### Requirement: Progreso que avanza
Al cambiar `value`, la barra de `ProgressBar` y el arco de `ProgressCircle` SHALL ir hasta el valor nuevo en 260 ms, a la vez que su número. `aria-valuenow` SHALL tener el valor nuevo desde el primer momento. Los dos SHALL seguir pudiéndose pintar en una página de servidor.

#### Scenario: De 37 a 84
- **WHEN** `value` pasa de 37 a 84
- **THEN** la barra y el número avanzan juntos hasta 84 y `aria-valuenow` vale 84 al momento

### Requirement: Número animado
La librería SHALL exportar `AnimatedNumber`, que pinta `value` con `format` (una función u opciones de `Intl.NumberFormat`) y, cuando cambia, pasa por los valores intermedios en 260 ms. Un valor nuevo a mitad SHALL partir del que se ve, y desde algo que no es un número SHALL salir al momento. Un lector de pantalla SHALL encontrar solo el valor final.

#### Scenario: Cambiar de periodo
- **WHEN** el valor de un `MetricCard` es un `AnimatedNumber` que pasa de 184,60 a 1.246,35 euros
- **THEN** la cifra sube hasta «1.246,35 €» y en ningún momento un lector encuentra un valor intermedio

#### Scenario: Página de servidor
- **WHEN** una página de servidor de Next.js pinta `AnimatedNumber` con `format={{ style: "currency", currency: "EUR" }}`
- **THEN** el HTML ya lleva la cifra final, sin errores de hidratación

#### Scenario: Primer dato
- **WHEN** el valor pasa de `NaN` a 5
- **THEN** se lee «5» al momento, sin pasar por «NaN»

### Requirement: Movimiento sin saltos ni esperas
Las animaciones de los componentes SHALL terminar sin saltos en todos sus tamaños, SHALL poder interrumpirse y no SHALL arrancar al cargar la página. Con movimiento reducido, cada cambio SHALL ser inmediato y completo.

#### Scenario: Todos los tamaños
- **WHEN** el e2e de movimiento registra cada fotograma de cada componente, tamaño y variante, con ratón y con toque
- **THEN** nada cambia de sitio, tamaño u opacidad de golpe al terminar

#### Scenario: Movimiento reducido
- **WHEN** con `prefers-reduced-motion: reduce` se cierra un `Modal`, se elige otra pestaña o cambia un `AnimatedNumber`
- **THEN** el estado final se ve al momento y no queda nada a medio cerrar

### Requirement: Datos casi cero en las gráficas
`BarChart` y `LineChart` SHALL pintar como si fueran cero unos datos tan pequeños que no dan una escala.

#### Scenario: Casi cero de los dos signos
- **WHEN** `BarChart` recibe `5e-324` y `-5e-324`
- **THEN** se pinta sin errores

### Requirement: Resaltado que no bloquea
`CodeSnippet` SHALL pintar en un tiempo proporcional al tamaño del código, también si trae comentarios o cadenas sin cerrar.

#### Scenario: Texto preparado para bloquear
- **WHEN** se pinta `CodeSnippet` con 400 KB de `/*` sin ningún cierre
- **THEN** el resaltado tarda menos de 2 segundos, también en una máquina cargada

### Requirement: Correo fuera de la dirección
`SubscribeCard` no SHALL poner el correo en la dirección de la página, tampoco si se envía antes de que cargue JavaScript.

#### Scenario: Envío sin JavaScript
- **WHEN** alguien envía el formulario sin JavaScript
- **THEN** la dirección no lleva el correo

### Requirement: Evento desconocido en el directo
`StreamEvents` SHALL pintar un evento de un tipo que no conoce con el icono y el texto de reserva.

#### Scenario: Tipo nuevo
- **WHEN** `StreamEvents` recibe un evento con un `type` que no está en su lista
- **THEN** pinta la fila y las demás siguen bien

### Requirement: Un campo por cada valor elegido
`MultiSelect` y `TagInput` con `name` SHALL enviar un campo por cada valor, en su orden y todos con ese nombre, como un `<select multiple>`. Sin valores no SHALL enviar ninguno.

#### Scenario: Valor con una coma
- **WHEN** se envía un formulario con un `MultiSelect` con `name="ciudad"` y los valores `A Coruña, Galicia` y `Madrid`
- **THEN** `formData.getAll("ciudad")` devuelve esos dos valores, sin partir el primero

#### Scenario: Nada elegido
- **WHEN** se envía el formulario sin ningún valor
- **THEN** `formData.has("ciudad")` es falso

### Requirement: Acabado de los componentes
Los componentes SHALL cumplir las normas de acabado `LAY-006`, `ICN-007`, `TYP-005`, `TYP-006` y `COL-010`. Una excepción SHALL explicarse en un comentario del código.

#### Scenario: Columna de cifras
- **WHEN** una columna de `Table` va alineada a la derecha
- **THEN** sus cifras son tabulares y su cabecera va a la derecha

#### Scenario: Titular de dos líneas
- **WHEN** el título de un `PageHeader`, un `EmptyState` o un `Modal` ocupa dos líneas
- **THEN** la segunda no se queda con una sola palabra si caben repartidas

#### Scenario: Foto clara sobre fondo blanco
- **WHEN** un componente pinta una foto con el borde blanco en el tema claro
- **THEN** se ve dónde termina, sin que la foto cambie de tamaño

### Requirement: Tamaño de los iconos en la navegación
`SidebarNav` y el panel móvil de `HeaderNav` SHALL pintar a 20 px el icono que va junto a un nombre. `SidebarNav` de tipo `slim`, donde va solo, SHALL pintarlo a 24 px. Las subsecciones SHALL empezar a la misma altura horizontal que el nombre de su sección.

#### Scenario: Fila con icono y nombre
- **WHEN** se pinta un `SidebarNav` con un elemento con icono
- **THEN** el icono mide 20 px y la fila, los mismos 40 px de alto que antes

#### Scenario: Navegación estrecha
- **WHEN** el tipo es `slim`
- **THEN** los iconos miden 24 px

#### Scenario: Subsecciones alineadas
- **WHEN** se despliega una sección con icono, en `SidebarNav` o en el panel móvil de `HeaderNav`
- **THEN** el texto de sus subsecciones empieza en el mismo punto que el nombre de la sección

### Requirement: Manejo del slider con ratón y con el dedo
El valor de `Slider` SHALL ser el que se ve: con el mando en un extremo de la pista, `min` o `max`; con un clic en la pista, el valor de ese punto. La zona que responde SHALL medir al menos 24 px de alto, aunque la línea sea más fina. Al cambiar `range`, SHALL empezar con los valores de ese modo, sin mandos sin valor ni límites del modo anterior.

#### Scenario: Hasta el final
- **WHEN** se arrastra el mando hasta el final visible de la pista
- **THEN** el valor es `max`, y en el principio, `min`

#### Scenario: Clic cerca de la línea
- **WHEN** se hace clic 10 px por debajo de la línea
- **THEN** el mando va a ese punto

#### Scenario: Activar y quitar el rango
- **WHEN** se activa `range` con el slider en pantalla, se mueven los dos mandos y se quita `range`
- **THEN** en ningún momento sale `NaN`, y el mando que queda llega de `min` a `max`

### Requirement: Cifras y barras del directo
En los componentes de Stream, una cifra o una barra SHALL ir hasta su valor nuevo en 300 ms como mucho cuando cambia el dato, y al momento con movimiento reducido. La cifra de una alerta SHALL contar desde cero solo cuando la alerta entra. Un lector de pantalla SHALL encontrar siempre el valor final.

#### Scenario: Meta que sube
- **WHEN** `current` de `StreamGoal` pasa de 840 a 900
- **THEN** la cifra y la barra van juntas hasta 900, y un lector de pantalla no encuentra ningún valor intermedio

#### Scenario: Alerta que entra
- **WHEN** se pinta un raid de 1.284 con `motion="enter"` y movimiento reducido
- **THEN** se lee 1.284 desde el principio

### Requirement: Plataforma en el directo
Los mensajes del chat, los eventos y las alertas SHALL admitir `platform`, con `twitch` o `youtube`. Con ella SHALL verse el logo de esa plataforma en blanco, con su nombre para lectores de pantalla. Sin ella SHALL NOT verse ningún logo. `StreamStatus` SHALL admitir los espectadores por plataforma y enseñar la suma y el desglose.

#### Scenario: Chat de dos plataformas
- **WHEN** `ChatBox` recibe un mensaje de Twitch y otro de YouTube con su `platform`
- **THEN** cada fila lleva el logo de la suya, en blanco

#### Scenario: Sin plataforma
- **WHEN** los mensajes no traen `platform`
- **THEN** no hay ningún logo ni hueco para él

#### Scenario: Espectadores de las dos
- **WHEN** `StreamStatus` recibe 842 espectadores de Twitch y 516 de YouTube
- **THEN** enseña 1.358 y, al lado, 842 y 516 con el logo de cada una

### Requirement: Eventos de Twitch y YouTube
`StreamAlert` y `StreamEvents` SHALL admitir 18 tipos de evento. A los ocho que ya había se suman racha de directos, donación benéfica, tren del hype, nuevo suscriptor de YouTube, nuevo miembro, aniversario de miembro, membresías regaladas, Super Chat, Super Sticker y regalo con joyas. Cada tipo SHALL tener su icono, su etiqueta y su texto por defecto. El dinero SHALL escribirse en la moneda de `currency`, y en euros si no se dice.

#### Scenario: Super Chat en dólares
- **WHEN** se pinta `StreamAlert` con `type="superChat"`, `amount={20}` y `currency="USD"`
- **THEN** la cifra se lee en dólares, no en euros

#### Scenario: Moneda que no existe
- **WHEN** `currency` no es un código de moneda válido
- **THEN** la alerta se pinta con la cifra sin moneda y sin dar error

### Requirement: Tamaño de la alerta según lo que pasa
`StreamAlert` SHALL tener los tamaños `sm`, `md` y `lg`. Sin `size`, SHALL decidirlo el evento: `sm` para seguidor, suscriptor de YouTube, canje y racha sin mensaje; `lg` para raid, tren del hype, 10 regalos o más, 1.000 bits o más y 50 euros o más; y `md` para lo demás. Con una moneda que no sea el euro, la cantidad SHALL NOT decidir el tamaño. Ningún tamaño SHALL salirse de su contenedor.

#### Scenario: Seguidor
- **WHEN** se pinta `StreamAlert` con `type="follow"`
- **THEN** es una píldora de una línea

#### Scenario: Raid
- **WHEN** se pinta `StreamAlert` con `type="raid"` y `amount={1284}`
- **THEN** mide 640 px de ancho y la cifra es lo más grande

#### Scenario: Canje con mensaje
- **WHEN** un canje trae `message`
- **THEN** la alerta es `md` y el mensaje se lee

#### Scenario: Tamaño a mano
- **WHEN** se pinta un raid con `size="md"`
- **THEN** mide 480 px de ancho

#### Scenario: Contenedor estrecho
- **WHEN** una alerta `lg` está en un hueco de 320 px con un nombre de 25 caracteres
- **THEN** no se sale del hueco

### Requirement: Insignias del chat
`ChatBadge` SHALL ofrecer con `type` 29 insignias en cuatro familias (canal, apoyo, momentos y plataforma), con su color y su icono, y SHALL admitir una imagen propia con su nombre. Una insignia que no conoce SHALL NOT pintarse.

#### Scenario: Insignia propia del canal
- **WHEN** un mensaje trae en `badges` una imagen con el título «Suscriptor de 12 meses»
- **THEN** se ve esa imagen al tamaño de las demás y un lector la llama «Suscriptor de 12 meses»

#### Scenario: Insignia desconocida
- **WHEN** un mensaje trae la insignia `constructor` o cualquier otra que no está en la lista
- **THEN** el mensaje se pinta sin ella y sin error

### Requirement: Tipos de mensaje en el chat
`ChatBox` SHALL distinguir a la vista, y con texto además de color, los mensajes destacados con puntos, los anuncios, los Super Chats con su cantidad, los eventos, los eliminados, las respuestas y el primer mensaje de alguien. El texto de un mensaje eliminado SHALL NOT estar en el HTML. Los rótulos SHALL poder cambiarse con `labels`. Los eventos y los eliminados SHALL NOT poder elegirse con `onSelect`.

#### Scenario: Respuesta
- **WHEN** un mensaje trae `replyTo` con usuario y texto
- **THEN** encima se lee a quién responde, en una sola línea

#### Scenario: Mensaje eliminado
- **WHEN** un mensaje pasa a `type="deleted"`
- **THEN** se lee «Mensaje eliminado» y su texto ya no está en la página

#### Scenario: Super Chat
- **WHEN** llega un mensaje con `type="superChat"` y `amount={20}`
- **THEN** se ven el nombre, «20,00 €» y el texto

### Requirement: Tamaño y entrada del chat
`ChatBox` SHALL tener los tamaños de texto `sm`, `md` (el de por defecto, 20 px) y `lg`, para un lienzo de 1920 px. Con `animate`, al llegar un mensaje los demás SHALL subir con él en 250 ms, sin saltos al terminar. Con movimiento reducido SHALL verse solo el fundido.

#### Scenario: Llega un mensaje
- **WHEN** entra un mensaje de dos líneas en un `ChatBox` con `animate`
- **THEN** los anteriores suben poco a poco y ninguno salta

### Requirement: Emotes en el chat
`ChatBox` y `StreamPinnedMessage` SHALL cambiar por su imagen cada palabra del texto que sea el nombre de un emote de `emotes`, con el nombre como texto alternativo. Un mensaje solo de emotes SHALL enseñarlos más grandes. Un emote superpuesto SHALL pintarse encima del anterior. Con movimiento reducido SHALL usarse la versión quieta, si la hay. La librería SHALL NOT pedir la lista de emotes a ningún servidor.

#### Scenario: Palabra que es un emote
- **WHEN** el texto es «hola gatoOk» y `emotes` tiene `gatoOk`
- **THEN** se lee «hola» seguido de la imagen, con `alt="gatoOk"`

#### Scenario: Parte de una palabra
- **WHEN** el texto es «gatoOkey»
- **THEN** se queda en texto

#### Scenario: Palabra reservada
- **WHEN** el texto es «constructor» o «__proto__»
- **THEN** se queda en texto y sin error

#### Scenario: Emote superpuesto
- **WHEN** el texto es «gatoSusto nieve» y `nieve` es superpuesto
- **THEN** `nieve` se ve encima de `gatoSusto`, en el mismo hueco

#### Scenario: La imagen tarda
- **WHEN** la imagen de un emote con medidas aún no ha cargado
- **THEN** su hueco ya está reservado y el chat no salta al cargarla

### Requirement: Emotes de 7TV
La librería SHALL exportar `sevenTvEmotes`, que convierte un conjunto de emotes de la API de 7TV en el objeto que acepta `emotes`, con su versión quieta, sus medidas y si es superpuesto. Lo que no tenga la forma esperada o no lleve a una dirección `https` SHALL saltárselo.

#### Scenario: Conjunto de 7TV
- **WHEN** recibe la respuesta del conjunto global de 7TV
- **THEN** devuelve sus emotes por nombre, con los superpuestos marcados

#### Scenario: Respuesta rara
- **WHEN** recibe `null`, un texto o un objeto sin emotes
- **THEN** devuelve un objeto vacío, sin error

### Requirement: Nivel en la meta
`StreamGoal` SHALL admitir un icono y un nivel junto a su nombre, para metas por niveles como el tren del hype.

#### Scenario: Tren del hype
- **WHEN** se pinta `StreamGoal` con `label="Tren del hype"` y `level={2}`
- **THEN** se lee «Nivel 2» junto al nombre

### Requirement: Escena con el chat al lado
`StreamScene` SHALL admitir un contenido al lado, como el chat, y hasta tres datos con su rótulo en el pie. Sin ellos, SHALL verse como antes.

#### Scenario: Pausa con chat
- **WHEN** se pinta `StreamScene` con `type="brb"`, un `ChatBox` al lado y tres datos
- **THEN** el título y la cuenta van a la izquierda, el chat a la derecha y los tres datos abajo, sin taparse

#### Scenario: Escena de siempre
- **WHEN** se pinta `StreamScene` sin contenido al lado y sin datos
- **THEN** se ve centrada y con el pie del canal

### Requirement: Popover
La librería SHALL exportar `Popover`, un panel con contenido libre que se abre al pulsar su botón. SHALL cerrarse con Escape y al pulsar fuera, devolver el foco al botón y tener nombre accesible.

#### Scenario: Abrir y cerrar con el teclado
- **WHEN** se pulsa Intro sobre el botón y después Escape
- **THEN** el panel se abre con el foco dentro, se cierra y el foco vuelve al botón

#### Scenario: Sin sitio debajo
- **WHEN** el botón está al final de la ventana
- **THEN** el panel sale por el otro lado y no se corta

### Requirement: HoverCard
La librería SHALL exportar `HoverCard`, una tarjeta que se abre al pasar por encima de su elemento o al enfocarlo. SHALL seguir abierta mientras el ratón esté en el elemento o en la tarjeta, y SHALL cerrarse con Escape.

#### Scenario: Llevar el ratón a la tarjeta
- **WHEN** la tarjeta está abierta y el ratón pasa del elemento a ella
- **THEN** no se cierra, y lo de dentro se puede pulsar

#### Scenario: Pasar de largo
- **WHEN** el ratón cruza el elemento sin pararse
- **THEN** la tarjeta no se abre

#### Scenario: Pantalla táctil
- **WHEN** se toca un enlace con `HoverCard`
- **THEN** se sigue el enlace y no se abre ninguna tarjeta

### Requirement: Botón que se queda pulsado
La librería SHALL exportar `ToggleButton`, un botón con dos estados que SHALL decir con `aria-pressed`. Con solo icono SHALL exigir un nombre accesible, y ese nombre SHALL NOT cambiar al pulsarlo.

#### Scenario: Pulsar dos veces
- **WHEN** se pulsa dos veces un `ToggleButton` sin controlar
- **THEN** queda marcado y luego sin marcar, y `onChange` recibe `true` y `false`

### Requirement: Grupo de botones con varias opciones
`ButtonGroup` SHALL admitir `selection="multiple"`, con una lista de valores. Sin esa prop SHALL seguir eligiendo una sola opción.

#### Scenario: Negrita y cursiva
- **WHEN** en un grupo múltiple se marcan «Negrita» y «Cursiva»
- **THEN** las dos llevan `aria-pressed="true"` y `onChange` recibe las dos

#### Scenario: El grupo de siempre
- **WHEN** se usa `ButtonGroup` sin `selection`
- **THEN** elegir una opción quita la anterior y `onChange` recibe un texto

### Requirement: Grupo de campos
La librería SHALL exportar `FieldGroup`, que une varios campos bajo un título. El título, la pista y el error SHALL llegar a un lector de pantalla como los del grupo.

#### Scenario: Días de la semana
- **WHEN** siete casillas van en un `FieldGroup` con `label="Días"` y `error="Elige al menos uno"`
- **THEN** el grupo se llama «Días» y el error se anuncia con él

#### Scenario: Grupo desactivado
- **WHEN** el grupo lleva `disabled`
- **THEN** ninguno de sus campos se puede usar ni se envía

### Requirement: Lista de datos
La librería SHALL exportar `DataList`, una lista de pares de nombre y valor. SHALL adaptarse al ancho de su hueco sin cortar ningún valor.

#### Scenario: Hueco estrecho
- **WHEN** se pinta con `layout="row"` en 280 px y un valor largo
- **THEN** el valor va debajo de su nombre y se lee entero

#### Scenario: Valor vacío
- **WHEN** un valor es `null` o un texto vacío
- **THEN** se lee «Sin dato»

### Requirement: Nivel del título de EmptyState
`EmptyState` SHALL admitir `headingLevel`, de 1 a 6 y 3 por defecto, que cambia la etiqueta del título y no su aspecto.

#### Scenario: Página de error
- **WHEN** se usa `EmptyState` con `headingLevel={1}`
- **THEN** su título es el `<h1>` de la página y se ve igual que antes

### Requirement: Campo con sugerencias
La librería SHALL exportar `Autocomplete`, un campo que enseña sugerencias mientras se escribe y SHALL admitir también un valor que no esté entre ellas. SHALL manejarse entero con el teclado y anunciar cuántas sugerencias hay.

#### Scenario: Elegir con el teclado
- **WHEN** se escribe «mad», se baja a «Madrid» y se pulsa Intro
- **THEN** el campo vale «Madrid», la lista se cierra y el formulario no se envía

#### Scenario: Valor libre
- **WHEN** se escribe algo que no está en `options` y se sale del campo
- **THEN** el valor se conserva y se envía tal cual

#### Scenario: Sin tilde
- **WHEN** se escribe «malaga» y hay una opción «Málaga»
- **THEN** «Málaga» aparece entre las sugerencias

### Requirement: Correo con ayuda
`Autocomplete` con `type="email"` SHALL sugerir dominios tras la arroba y SHALL preguntar por el dominio conocido cuando el escrito se le parece mucho. SHALL NOT cambiar el valor sin que la persona lo acepte ni impedir el envío.

#### Scenario: Completar
- **WHEN** se escribe «ana@gm»
- **THEN** la primera sugerencia es «ana@gmail.com»

#### Scenario: Dominio mal escrito
- **WHEN** se escribe «ana@gmai.com» y se sale del campo
- **THEN** aparece «¿Querías decir ana@gmail.com?», el valor sigue siendo «ana@gmai.com» y al aceptar pasa a «ana@gmail.com»

#### Scenario: Dominio propio
- **WHEN** se escribe «hola@jotis.me» y se sale del campo
- **THEN** no aparece ninguna pregunta

### Requirement: Visor de imágenes
La librería SHALL exportar `ImageViewer`, que enseña una o varias imágenes a pantalla completa. SHALL manejarse con teclado, ratón y dedo, y SHALL devolver el foco al cerrarse.

#### Scenario: Pasar con el teclado
- **WHEN** se abre en la primera de tres imágenes y se pulsa la flecha derecha
- **THEN** se ve la segunda y se anuncia «2 de 3»

#### Scenario: Ampliar
- **WHEN** se pulsa sobre una imagen más grande que la ventana
- **THEN** se ve a su tamaño real y se puede arrastrar hasta cada borde

#### Scenario: Una sola imagen
- **WHEN** `images` trae una sola
- **THEN** no hay flechas ni contador

#### Scenario: Imagen que no carga
- **WHEN** la dirección de una imagen no responde
- **THEN** se lee su `alt` con un aviso, y se puede pasar a las demás y cerrar

### Requirement: Código QR
La librería SHALL exportar `QRCode`, que pinta un código QR en SVG a partir de un texto. SHALL ser negro sobre blanco con su margen en los dos temas, llevar un nombre accesible y generarse sin pedir nada a ningún servidor.

#### Scenario: Se lee
- **WHEN** se pinta `QRCode` con un enlace, en claro y en oscuro
- **THEN** un lector devuelve ese mismo enlace en los dos casos

#### Scenario: Con icono
- **WHEN** lleva `icon`
- **THEN** un lector devuelve el mismo texto

#### Scenario: Texto demasiado largo
- **WHEN** `value` no cabe en un QR
- **THEN** se ve un aviso en su sitio y el resto de la página sigue funcionando

### Requirement: Estilos para textos largos
`@jotis-me/react/styles.css` SHALL ofrecer la clase `prose`, que da estilo al HTML que sale de un Markdown: títulos, párrafos, listas, tareas, enlaces, citas, código, teclas, tablas, imágenes con pie, separadores y los avisos de GitHub (`> [!NOTE]`) ya convertidos, con los tokens y en los dos temas. Una app que no la usa SHALL NOT cargar su CSS. Lo que va dentro de `not-prose` SHALL quedar como si estuviera fuera.

#### Scenario: Markdown convertido
- **WHEN** una app pone el HTML de un Markdown dentro de un elemento con `prose`
- **THEN** cada elemento lleva el estilo de Regula sin añadir clases

#### Scenario: Aviso de GitHub
- **WHEN** el HTML lleva un aviso con las clases `markdown-alert` y `markdown-alert-warning`
- **THEN** sale como un aviso, con su título y el color de su tipo, sin JavaScript

#### Scenario: Componente dentro del texto
- **WHEN** un `Button` va dentro de `not-prose`, en medio de un texto
- **THEN** se ve igual que fuera

#### Scenario: Clase propia en un elemento
- **WHEN** un título del texto lleva `mt-0`
- **THEN** gana `mt-0`

#### Scenario: App que no la usa
- **WHEN** ningún archivo de la app usa `prose`
- **THEN** su CSS no trae esos estilos

### Requirement: Elegir el tema
`@jotis-me/react/theme` SHALL ofrecer `ThemeScript`, que pone el tema antes del primer pintado, y `useTheme`, que dice y cambia la elección entre `system`, `light` y `dark`. La elección SHALL recordarse. Sin elección, el tema SHALL seguir al sistema, también si cambia con la página abierta.

#### Scenario: Volver con el oscuro elegido
- **WHEN** alguien que eligió el oscuro abre la página con el sistema en claro
- **THEN** el primer pintado ya es oscuro

#### Scenario: Volver al sistema
- **WHEN** alguien elige `system`
- **THEN** se borra lo guardado y el tema es el del sistema

#### Scenario: Almacenamiento bloqueado
- **WHEN** el navegador no deja guardar datos
- **THEN** el tema cambia igual en esa página y nada falla

#### Scenario: Política de seguridad
- **WHEN** una app pasa `nonce` a `ThemeScript`
- **THEN** el script lo lleva

### Requirement: Pestañas del selector de color a elección
`ColorPicker` y `ColorPickerDropdown` SHALL aceptar `tabs`, con las pestañas que se ven entre sólido, degradado e imagen, en el orden dado. Con una sola, el panel SHALL NOT enseñar la fila de pestañas. Sin `tabs`, SHALL enseñar las tres.

#### Scenario: Solo un color
- **WHEN** un `ColorPickerDropdown` lleva `tabs={["solid"]}` y se abre
- **THEN** el panel enseña el color sólido, sin pestañas, y se puede cerrar

#### Scenario: Solo el degradado
- **WHEN** un `ColorPickerDropdown` lleva `tabs={["gradient"]}` y se abre
- **THEN** el panel enseña el degradado

#### Scenario: Dos pestañas
- **WHEN** un `ColorPicker` lleva `type="solid"` y `tabs={["solid", "gradient"]}`
- **THEN** salen esas dos y no la de imagen

### Requirement: Enlace para saltar al contenido
La librería SHALL ofrecer `SkipLink`: un enlace que solo se ve al recibir el foco, lleva al contenido principal y funciona sin JavaScript.

#### Scenario: Primer tabulador
- **WHEN** alguien pulsa el tabulador al abrir una página que lo lleva
- **THEN** el enlace aparece, y al activarlo la página va al contenido

### Requirement: Migas sin desplegable incluido
`Breadcrumbs` SHALL aceptar en un paso `menu`, un desplegable ya montado para cambiar de cuenta, y SHALL NOT cargar `Dropdown` por su cuenta. `PageHeader` SHALL NOT cargarlo tampoco.

#### Scenario: Migas normales
- **WHEN** una app importa solo `Breadcrumbs`
- **THEN** su JavaScript no incluye `Dropdown`

#### Scenario: Cambio de cuenta
- **WHEN** un paso lleva en `menu` un `Dropdown` de cuentas
- **THEN** se ve y se usa como antes

### Requirement: Icono que se rellena al activarse
`ToggleButton` SHALL aceptar `fill`, con `red`, `amber` o `brand`. Activo, el icono SHALL salir relleno y de ese color, sin el fondo de activo. El movimiento del icono SHALL salir solo cuando alguien lo activa y SHALL NOT salir con el movimiento reducido.

#### Scenario: Marcar un me gusta
- **WHEN** se pulsa un `ToggleButton` con un corazón y `fill="red"`
- **THEN** el corazón queda relleno y rojo, y `aria-pressed` es `true`

#### Scenario: Quitarlo
- **WHEN** se vuelve a pulsar
- **THEN** el corazón vuelve al contorno, sin animación

#### Scenario: Ya marcado al cargar
- **WHEN** la página se abre con el botón activo
- **THEN** el icono sale relleno y no se mueve

#### Scenario: Sin fill
- **WHEN** un `ToggleButton` no lleva `fill`
- **THEN** se ve como hasta ahora

### Requirement: Mover elementos del árbol
`TreeView` SHALL aceptar `onMove`. Con ella, cada fila SHALL llevar un asa que la mueve antes, después o dentro de otra, con ratón, con el dedo y con el teclado, y el componente SHALL avisar con el elemento, el destino y la posición. Sin `onMove` SHALL NOT haber asa. Usar el asa SHALL NOT marcar ni elegir la fila.

#### Scenario: Mover a otra carpeta
- **WHEN** alguien arrastra `roadmap.md` por su asa y lo suelta sobre la carpeta «Casa»
- **THEN** `onMove` recibe ese archivo, esa carpeta e `inside`

#### Scenario: Con el teclado
- **WHEN** alguien pulsa Intro en el asa, elige un sitio y vuelve a pulsar Intro
- **THEN** `onMove` recibe lo mismo que con el ratón

#### Scenario: Pulsar el asa en el avanzado
- **WHEN** alguien hace clic en el asa sin arrastrar
- **THEN** la casilla de la fila no cambia

#### Scenario: Carpeta dentro de sí misma
- **WHEN** alguien arrastra una carpeta sobre algo que lleva dentro
- **THEN** no se puede soltar ahí

#### Scenario: Sin onMove
- **WHEN** un `TreeView` avanzado no lleva `onMove`
- **THEN** no enseña el asa

### Requirement: Secretos que se leen como un secreto
Un `Input` con `type="password"` y algo escrito SHALL ir en la letra mono, con los puntos separados mientras está tapado. El placeholder SHALL verse como en cualquier otro campo.

#### Scenario: Clave tapada
- **WHEN** se pinta `Input` con `type="password"` y un valor
- **THEN** los puntos van en Geist Mono y separados

#### Scenario: Clave a la vista
- **WHEN** se pulsa el ojo
- **THEN** el valor sigue en Geist Mono, sin la separación

#### Scenario: Copiar sin enseñar
- **WHEN** el campo lleva `readOnly`, `revealable={false}` y un `trailingButton` que copia
- **THEN** la clave se copia y no se puede ver ni cambiar

### Requirement: Terminal
La librería SHALL ofrecer `Terminal`, una ventana de consola para enseñar una sesión, sin entrada de texto. SHALL seguir el tema de la página y SHALL pintar como texto plano todo lo que recibe. Con `cwd` y `branch`, SHALL ponerlos delante de cada comando.

#### Scenario: Una sesión en texto plano
- **WHEN** `lines` es `"$ bun add x\nInstalando\n✓ Listo"`
- **THEN** se ve un comando, una salida y una línea de éxito, cada una con su aspecto

#### Scenario: Texto que parece HTML
- **WHEN** una línea contiene `<img onerror=alert(1)>`
- **THEN** se lee tal cual

### Requirement: Cambios y tareas en Terminal
`Terminal` SHALL pintar entre sus líneas un cambio de código, con su archivo, sus líneas añadidas y quitadas y el recuento de ambas, y una tarea, con su estado y lo que ha tardado. Ni el cambio ni el estado SHALL depender solo del color.

#### Scenario: Un cambio de dos líneas
- **WHEN** un cambio quita una línea y añade dos
- **THEN** la cabecera dice el archivo y `+2 -1`, y un lector de pantalla distingue las añadidas de las quitadas

#### Scenario: Una tarea que acaba
- **WHEN** una tarea pasa de en marcha a hecha
- **THEN** su icono deja de girar y su texto de estado cambia

### Requirement: Copiar y plegar en Terminal
El botón de copiar de `Terminal` SHALL copiar solo los comandos, sin su marca ni la salida. Con `maxLines`, una salida más larga SHALL quedar plegada, con un botón que dice cuántas líneas faltan.

#### Scenario: Copiar dos comandos con su salida
- **WHEN** se pulsa copiar
- **THEN** el portapapeles tiene los dos comandos, uno por línea

### Requirement: Terminal que se escribe sola
Con `typing`, `Terminal` SHALL escribir su contenido una vez, cuando está a la vista, y `paused` SHALL detenerla. Por partes, `step` SHALL decir hasta cuál se ve. La altura SHALL NOT cambiar mientras se escribe. Con movimiento reducido, todo SHALL verse desde el principio.

#### Scenario: Pausar
- **WHEN** `paused` se activa a mitad de un comando
- **THEN** se queda ahí, y sigue desde ese punto al quitarlo

#### Scenario: Lector de pantalla
- **WHEN** un lector de pantalla recorre la terminal mientras se escribe
- **THEN** encuentra el texto completo

### Requirement: Límites del movimiento al usar un control
El movimiento de `Spotlight`, `TreeView`, `ProgressSteps`, `Slider` y `PaginationDots` SHALL acabar en 300 ms como mucho y SHALL NOT retrasar los avisos del componente ni lo que anuncia. Con movimiento reducido, cada cambio SHALL ser inmediato. Nada SHALL animarse al cargar la página.

#### Scenario: Movimiento reducido en los cinco
- **WHEN** el sistema pide movimiento reducido
- **THEN** los cinco componentes pasan a su estado final sin animarse

### Requirement: Marco de Spotlight que se dibuja
Al activarse, el marco de `Spotlight` SHALL dibujarse desde su esquina superior izquierda, y su nota SHALL aparecer después. Lo que hay alrededor SHALL NOT moverse.

#### Scenario: Activar un Spotlight con nota
- **WHEN** un `Spotlight` con nota pasa a activo
- **THEN** el marco crece desde la esquina hasta rodear el contenido, y la nota aparece cuando está casi completo

### Requirement: Carpetas de TreeView que se despliegan
En `TreeView`, abrir y cerrar una carpeta SHALL desplegar y plegar sus hijos y girar su flecha, sin cambiar el manejo con teclado ni el arrastre de filas.

#### Scenario: Cerrar una carpeta
- **WHEN** se cierra una carpeta con el teclado
- **THEN** sus hijos se pliegan, el foco sigue en la carpeta y la flecha abajo lleva a la fila visible siguiente

#### Scenario: Abrir y cerrar deprisa
- **WHEN** se cierra una carpeta que aún se está abriendo
- **THEN** se pliega desde donde estaba, sin saltar

### Requirement: Línea de ProgressSteps que se llena
En `ProgressSteps`, al avanzar, la línea SHALL llenarse antes de que cambie la marca del paso. Al volver, SHALL vaciarse. Un salto de varios pasos SHALL ir paso a paso, y SHALL durar lo mismo sean los que sean.

#### Scenario: Avanzar un paso
- **WHEN** `current` pasa del segundo paso al tercero
- **THEN** la línea entre ambos se llena y después el tercero se marca como actual

### Requirement: Mando de Slider que se desliza
En `Slider`, un clic en la pista o una tecla SHALL deslizar el mando hasta su valor. Al arrastrar, el mando SHALL seguir al puntero sin retraso.

#### Scenario: Clic en la pista
- **WHEN** se hace clic lejos del mando
- **THEN** `onChange` recibe el valor al instante y el mando se desliza hasta ese punto

#### Scenario: Arrastrar
- **WHEN** se arrastra el mando
- **THEN** su centro va siempre bajo el puntero

### Requirement: Marca de PaginationDots que viaja
En `PaginationDots`, al cambiar de página, la marca SHALL viajar hasta la actual. Con `fillMs`, las rayas anteriores a la actual SHALL quedarse llenas. Al saltar, las del camino SHALL llenarse o vaciarse una detrás de otra desde donde estaba la primera, y el salto entero SHALL durar lo mismo sean las que sean.

#### Scenario: Pulsar una raya más adelante
- **WHEN** con `fillMs` y la primera raya actual se pulsa la cuarta
- **THEN** se llena lo que falta de la primera, después la segunda y después la tercera, y entonces empieza la cuarta

### Requirement: Rayas que se llenan
Con `variant="line"`, `onChange` y `fillMs`, `PaginationDots` SHALL llenar la raya actual en ese tiempo y SHALL avisar con `onFilled` al completarse, sin cambiar de página por su cuenta. `paused` SHALL detener el llenado donde está. Sin `fillMs`, SHALL verse como antes.

#### Scenario: Se completa
- **WHEN** la raya actual termina de llenarse
- **THEN** se llama a `onFilled` una vez y la página actual no cambia sola

#### Scenario: En pausa
- **WHEN** se activa `paused` con la raya a medias
- **THEN** se queda a medias, y sigue desde ahí al quitarlo

### Requirement: Highlight
La librería SHALL ofrecer `Highlight`, que destaca un texto dentro de una frase como si estuviera seleccionado, con un tirador arriba al principio y otro abajo al final. SHALL usar `<mark>`, y los tiradores no SHALL llegar a un lector de pantalla ni al texto que se copia. No SHALL cambiar la altura de las líneas ni separar un tirador de su palabra.

#### Scenario: Unas palabras de un titular
- **WHEN** se envuelven tres palabras de un titular
- **THEN** se ven marcadas, con un tirador en cada extremo, y el titular mide lo mismo que sin marcar

#### Scenario: Un texto de tres líneas
- **WHEN** el texto destacado ocupa tres líneas
- **THEN** las tres van marcadas y solo hay tirador al principio de la primera y al final de la última

### Requirement: Highlight se marca en directo
Al pasar `active` a verdadero, la selección de `Highlight` SHALL avanzar de principio a fin en 300 ms como mucho, una línea detrás de otra. Al cargar la página no SHALL moverse, y con movimiento reducido SHALL salir de golpe.

#### Scenario: Marcar una frase
- **WHEN** `active` pasa a verdadero
- **THEN** el fondo avanza y el tirador del final acaba en la última letra, sin saltos

#### Scenario: Movimiento reducido
- **WHEN** quien usa la web prefiere menos movimiento
- **THEN** el texto aparece marcado al momento

### Requirement: Color de la selección
Los estilos de Regula SHALL dar al texto seleccionado un color de la escala de marca, en los dos temas, y un color de texto que se lea encima. SHALL ser el mismo que el de `Highlight`, y los dos SHALL seguir a la marca de la app.

#### Scenario: Una app con otra marca
- **WHEN** una app cambia la marca y alguien selecciona un texto
- **THEN** la selección y `Highlight` llevan el color de esa marca

### Requirement: Pipeta de ColorPicker
`ColorPicker` SHALL enseñar la pipeta solo si el navegador tiene cuentagotas. Si no lo tiene, SHALL NOT dejar un botón apagado ni su hueco.

#### Scenario: Navegador sin cuentagotas
- **WHEN** se abre `ColorPicker` en Firefox o en Safari
- **THEN** no hay pipeta, y los campos ocupan todo el ancho

#### Scenario: Navegador con cuentagotas
- **WHEN** se abre en Chrome de escritorio y se elige un punto con la pipeta
- **THEN** el color del panel pasa a ser el de ese punto

### Requirement: Cambios en el código
`CodeSnippet` SHALL admitir `diff`, en el bloque o en cada pestaña. Con él, las líneas que empiezan por `+` o `-` SHALL pintarse como añadidas o quitadas, con fondo de borde a borde y su signo a la vista, y SHALL anunciarse así a los lectores de pantalla. Los números SHALL ser los del código final. Copiar SHALL dar ese código, sin signos ni líneas quitadas.

#### Scenario: Una línea cambia por otra
- **WHEN** se pinta con `diff` un código con una línea `-` y otra `+`
- **THEN** la primera sale en rojo y sin número, la segunda en verde y con el suyo, y un lector oye «quitada» y «añadida»

#### Scenario: Copiar
- **WHEN** se copia ese código
- **THEN** el portapapeles lleva la línea añadida sin su signo, y la quitada no está

#### Scenario: Sin diff
- **WHEN** un código sin `diff` tiene líneas que empiezan por `-`
- **THEN** se ve y se copia como siempre

### Requirement: Button conserva el foco mientras carga
Un `Button` con `loading` SHALL conservar el foco, marcarse con `aria-busy` y `aria-disabled`, y no SHALL llamar a `onClick` ni enviar su formulario. SHALL poder pintarse en un Server Component.

#### Scenario: Guardar con el teclado
- **WHEN** se pulsa «Guardar» con Intro y `loading` pasa a `true` y después a `false`
- **THEN** el foco sigue en «Guardar» todo el tiempo

#### Scenario: Enviar dos veces
- **WHEN** se pulsa Intro en un campo de un formulario cuyo botón de enviar está cargando
- **THEN** el formulario no se envía

### Requirement: Nombre y desactivado en los botones
`Button` con texto SHALL usar `label` como nombre accesible, si lo recibe. Un `Button` con `href` y un `CloseButton` desactivados SHALL verse atenuados y no SHALL cambiar al pasar el ratón. `Button` con `destructive` SHALL usar el color de error en todas sus jerarquías.

#### Scenario: Nombre más largo que el texto
- **WHEN** se pinta `<Button label="Borrar el gasto Alquiler">Borrar</Button>`
- **THEN** se ve «Borrar» y su nombre accesible es «Borrar el gasto Alquiler»

#### Scenario: Enlace desactivado
- **WHEN** se pasa el ratón por un `Button` con `href` y `disabled`
- **THEN** su fondo y su texto no cambian

### Requirement: ButtonGroup en una caja estrecha
Un `ButtonGroup` que no cabe SHALL desplazarse dentro de su caja, sin ensanchar la página ni partir sus textos. El borde y el anillo de foco SHALL verse enteros.

#### Scenario: Cinco opciones en 260 px
- **WHEN** se pinta un `ButtonGroup` de cinco opciones en una caja de 260 px y se llega a la última con el tabulador
- **THEN** el grupo mide 260 px, cada texto va en una línea y la última opción se ve entera

### Requirement: Opciones desactivadas en ButtonGroup
`ButtonGroup` SHALL admitir `disabled` en una opción y en el grupo entero. Una opción desactivada SHALL verse atenuada y no SHALL poder elegirse.

#### Scenario: Una opción
- **WHEN** se pulsa una opción con `disabled`
- **THEN** `onChange` no se llama y la elegida sigue siendo la misma

### Requirement: SocialButton cargando y al pasar el ratón
`SocialButton` SHALL admitir `loading`, con el indicador en el sitio del logo. En el tema `brand`, todos SHALL cambiar de fondo al pasar el ratón.

#### Scenario: Entrar con Google
- **WHEN** se pinta un `SocialButton` de Google con `loading`
- **THEN** el indicador ocupa el sitio del logo y el botón no cambia de ancho

### Requirement: CopyValue dice que ha copiado
`CopyValue` SHALL anunciar a los lectores de pantalla que ha copiado o que no ha podido. Con un `CopyTooltip` en la página, SHALL anunciarse una sola vez.

#### Scenario: Sin CopyTooltip
- **WHEN** se pulsa «Copiar» en una página sin `CopyTooltip`
- **THEN** se anuncia «Copiado»

#### Scenario: Con CopyTooltip
- **WHEN** se pulsa «Copiar» en una página con `CopyTooltip`
- **THEN** solo un aviso dice «Copiado»

### Requirement: RadioGroup es un campo más
`RadioGroup` SHALL admitir `label`, `labelAside`, `hint`, `error`, `required` y `disabled`, con el aspecto y el enlace accesible de los demás campos, en la lista y en tarjetas. Con `disabled` no SHALL poder elegirse nada ni enviarse su valor.

#### Scenario: Obligatorio
- **WHEN** se envía un formulario con un `RadioGroup` con `label="Plan"`, `required` y nada elegido
- **THEN** el formulario no se envía y el grupo se llama «Plan»

### Requirement: El error no bloquea y lo que falta se dice
Un `error` puesto por la app en `RadioGroup`, `Select`, `Autocomplete` o `NumberInput` SHALL verse y anunciarse, y no SHALL impedir enviar el formulario. Si están vacíos con `required`, el formulario no se envía y SHALL salir bajo el campo el mensaje del navegador, hasta que se rellenen.

#### Scenario: Corregir y volver a enviar
- **WHEN** un `Select` con `error="No disponible"` tiene otra opción elegida y se envía el formulario
- **THEN** el formulario se envía

#### Scenario: Falta por elegir
- **WHEN** se envía un formulario con un `Select` con `required` y nada elegido
- **THEN** el foco va al campo y debajo se lee por qué no se envía

### Requirement: Slider en un formulario
`Slider` SHALL admitir `disabled` y `name`. Con `range` SHALL enviar dos campos con ese nombre, el mínimo y el máximo. Los lectores de pantalla SHALL decir el valor con el texto de `valueText` o, sin él, con el de `format` cuando sea texto.

#### Scenario: Porcentaje
- **WHEN** se pinta un `Slider` en 40 cuyo `format` escribe «40 %»
- **THEN** el mando se anuncia como «40 %»

#### Scenario: Desactivado
- **WHEN** se pulsa la flecha derecha en un `Slider` con `disabled`
- **THEN** su valor no cambia y no se envía con el formulario

### Requirement: ref en los campos
`Input`, `Textarea`, `Checkbox`, `Radio`, `Select`, `MultiSelect`, `Autocomplete`, `NumberInput`, `TagInput` y `VerificationCodeInput` SHALL admitir `ref` al elemento que recibe el foco.

#### Scenario: Primer campo con error
- **WHEN** una app llama a `ref.current.focus()` en un `Select`
- **THEN** el foco está en el campo y Enter abre su lista

### Requirement: Corregir un código de verificación
Al borrar un dígito en `VerificationCodeInput`, los demás SHALL quedarse en su casilla, también con `value` controlado. Si el padre pasa otro código, SHALL mandar el del padre. Con `required`, un código incompleto no SHALL dejar enviar el formulario.

#### Scenario: Corregir el segundo dígito
- **WHEN** el valor controlado es `123456`, se borra el segundo dígito y se escribe un 9
- **THEN** el código es `193456`

### Requirement: Etiquetas desde el teclado de un móvil
`TagInput` SHALL separar las etiquetas por la coma escrita en el campo, aunque el teclado no envíe la tecla.

#### Scenario: Coma sin tecla
- **WHEN** llega al campo el texto «uno,» sin un evento de tecla para la coma
- **THEN** se crea la etiqueta «uno» y el campo queda vacío

### Requirement: Corregir en medio y vaciar un Input
Un `Input` con `type="card"` SHALL dejar el cursor donde se escribe o se borra, aunque los grupos se muevan. Con `type="file"` SHALL dejar de enseñar el nombre del archivo al vaciar el formulario.

#### Scenario: Borrar un dígito de la tarjeta
- **WHEN** se borra el segundo dígito de `4111 1111 1111 1111`
- **THEN** el cursor queda detrás del primero

#### Scenario: Vaciar el formulario
- **WHEN** se elige un archivo y se vacía el formulario
- **THEN** el campo vuelve a decir «Ningún archivo seleccionado»

### Requirement: Opción desactivada en RadioGroup
Una opción con `disabled` SHALL verse atenuada y no SHALL poder elegirse, en la lista y en tarjetas.

#### Scenario: En la lista
- **WHEN** se pulsa una opción con `disabled` de un `RadioGroup` normal
- **THEN** no se elige y `onChange` no se llama

### Requirement: MultiSelect obligatorio y con error
Un `MultiSelect` con `required` y sin nada elegido no SHALL dejar enviar el formulario, y el foco SHALL ir al campo. Los lectores de pantalla SHALL decir su etiqueta, lo elegido y su error.

#### Scenario: Enviar vacío
- **WHEN** se envía un formulario con un `MultiSelect` obligatorio sin nada elegido
- **THEN** el formulario no se envía y el foco está en el campo

#### Scenario: Lo elegido
- **WHEN** «Equipo» tiene una opción elegida
- **THEN** el nombre accesible del campo incluye «Equipo» y «1 elegido»

### Requirement: Quitar y rechazar archivos
Al quitar un archivo de `FileUpload`, el foco SHALL ir al que ocupa su sitio, si no hay, al anterior, y sin archivos, a la zona de subir. Al soltar archivos que `accept` no admite, SHALL decir cuáles son, a la vista y a los lectores de pantalla.

#### Scenario: Quitar con el teclado
- **WHEN** hay dos archivos y se quita el primero con Intro
- **THEN** el foco está en el botón de quitar del que queda

#### Scenario: Tipo no admitido
- **WHEN** se suelta `foto.png` en una zona con `accept=".pdf"`
- **THEN** se lee que `foto.png` no se admite y `onFiles` no se llama

### Requirement: Vaciar el formulario
Al vaciar un formulario, todos los campos sin controlar SHALL volver a su valor inicial, y lo que se ve SHALL ser lo que se envía. El mensaje de campo obligatorio SHALL desaparecer.

#### Scenario: Campos con varios valores
- **WHEN** se añade una etiqueta a un `TagInput` y una opción a un `MultiSelect`, y se vacía el formulario
- **THEN** los dos vuelven a lo que tenían al principio

#### Scenario: Select pintado en el navegador
- **WHEN** un `Select` con `defaultValue="Dos"` aparece en un modal y se vacía su formulario
- **THEN** enseña «Dos» y se envía «Dos»

### Requirement: Select con búsqueda conserva lo elegido
Un `Select` con `searchable` y `disabled` no SHALL enviarse. Al borrar su texto y salir, SHALL volver el texto de la opción elegida y su valor. Su botón SHALL llamarse en el idioma de los textos de la app.

#### Scenario: Borrar y salir
- **WHEN** está elegida «Dos», se borra el texto y se pulsa Tab
- **THEN** el campo dice «Dos» y se envía «Dos»

### Requirement: Salir de un campo no hace perder un clic
Lo que un campo enseña al perder el foco no SHALL mover el botón que se está pulsando.

#### Scenario: Enviar con el correo mal escrito
- **WHEN** se escribe «ana@gmai.com» y se pulsa el botón de enviar, que está justo debajo
- **THEN** el formulario se envía

### Requirement: Reintentar un código
Cuando la app vacía un `VerificationCodeInput` que tiene el foco, el foco SHALL ir a la primera casilla. Reescribir todas las casillas de un código completo SHALL llamar a `onComplete`; corregir una sola, no.

#### Scenario: Código incorrecto
- **WHEN** la app vacía el código en `onComplete` y se escribe otro sin tocar nada más
- **THEN** el código nuevo queda entero y `onComplete` se llama otra vez

### Requirement: Lo escrito en TagInput no se pierde
Al salir de un `TagInput` o de un `Textarea` con etiquetas, lo escrito SHALL convertirse en etiqueta, con las mismas reglas que con Enter.

#### Scenario: Enviar sin pulsar Enter
- **WHEN** se escribe «ana@x.es» en un `TagInput` obligatorio y se pulsa el botón de enviar
- **THEN** el formulario se envía con «ana@x.es»

### Requirement: MultiSelect se abre con la flecha
La flecha abajo SHALL abrir la lista de `MultiSelect`. Al cerrarla, su búsqueda SHALL vaciarse.

#### Scenario: Abrir y volver a abrir
- **WHEN** se abre con la flecha abajo, se busca «mar», se cierra y se vuelve a abrir
- **THEN** salen todas las opciones y el buscador está vacío

### Requirement: Lo obligatorio se dice y lo que no tiene nombre no se envía
Los lectores de pantalla SHALL decir que un `Select` o un `MultiSelect` con `required` es obligatorio. Un `RadioGroup` sin `name` no SHALL enviar ningún campo.

#### Scenario: Grupo sin nombre
- **WHEN** se envía un formulario con un `RadioGroup` sin `name` y una opción elegida
- **THEN** los datos no llevan nada de ese grupo

### Requirement: Textos largos dentro del campo
Las etiquetas de `TagInput` y de `Select`, y los desplegables de `Input`, SHALL recortarse para no salirse del campo. El cuadro de texto de `Input` SHALL conservar sitio para escribir, y la X de cada etiqueta SHALL verse.

#### Scenario: Pantalla de 320 px
- **WHEN** un `Input` a 320 px lleva delante un desplegable con «Departamento de Administración y Recursos Humanos»
- **THEN** el texto del desplegable se recorta y se puede escribir en el campo

### Requirement: NumberInput guarda lo que se escribe
En `NumberInput`, un punto que no puede ser de miles SHALL contar como decimal. Con un formato que lleva decimales y sin `step`, el valor SHALL conservarlos. La rueda del ratón no SHALL cambiar el valor.

#### Scenario: Punto decimal
- **WHEN** se escribe `12.50` en un `NumberInput` en euros y se sale del campo
- **THEN** el valor es 12,5 y el campo enseña `12,50 €`

#### Scenario: Punto de miles
- **WHEN** se escribe `1.500` y se sale del campo
- **THEN** el valor es 1500

#### Scenario: Céntimos sin step
- **WHEN** un `NumberInput` en euros sin `step` parte de 1234,5
- **THEN** enseña `1234,50 €` y ese es el valor que se envía

#### Scenario: Bajar por la página
- **WHEN** el campo tiene el foco y se gira la rueda encima
- **THEN** el valor no cambia

### Requirement: DatePicker controlado
`DatePicker` SHALL admitir `value`, para una fecha y para un rango. Con él, lo que se ve y lo que se envía SHALL ser lo que dice la app. Un `value` igual al último avisado no SHALL borrar lo que se está escribiendo. `ref` SHALL dar el campo o, en un rango, su botón.

#### Scenario: Quitar filtros
- **WHEN** hay un rango puesto y la app pasa `value={{ start: null, end: null }}`
- **THEN** el botón dice «Elegir fechas»

#### Scenario: Fecha equivocada
- **WHEN** en un campo controlado se escribe `31/02/2026` y se sale
- **THEN** el texto sigue ahí con su error, aunque la app reciba y devuelva `null`

### Requirement: ColorPicker controlado
`ColorPicker` SHALL admitir `value` y `alpha`. Pasar por un gris no SHALL cambiar el tono elegido.

#### Scenario: Deshacer
- **WHEN** la app vuelve a poner el color anterior en `value`
- **THEN** el área, las barras y los campos enseñan ese color

#### Scenario: Quitar la saturación
- **WHEN** en un campo controlado se baja la saturación a cero y se vuelve a subir
- **THEN** el tono es el mismo que antes

### Requirement: ColorPickerDropdown en un formulario
`ColorPickerDropdown` SHALL admitir `disabled` y `name`. Con `name` SHALL enviar el color en hex, con la opacidad solo si no es completa. Al vaciar el formulario SHALL volver al color inicial. Con el panel abierto, un `value` nuevo SHALL verse dentro.

#### Scenario: Enviar
- **WHEN** se envía un formulario con `name="color"` y el color `#7F56D9` al 100 %
- **THEN** los datos llevan `color=#7f56d9`

#### Scenario: Desactivado
- **WHEN** lleva `disabled` y se envía el formulario
- **THEN** el botón no abre el panel y los datos no llevan el color

### Requirement: Panel de enlace del editor
En las barras con enlace, `TextEditor` SHALL pedir la dirección en un panel propio y no en una ventana del navegador. Sin nada seleccionado, SHALL pedir también el texto. Si la dirección no vale, SHALL decirlo y no SHALL cerrarse.

#### Scenario: Poner un enlace
- **WHEN** se selecciona una palabra, se pulsa Enlace, se escribe `jotis.me` y se pulsa Enter
- **THEN** la palabra enlaza a `https://jotis.me` y el cursor vuelve al texto

#### Scenario: Dirección que no vale
- **WHEN** se escribe `javascript:alert(1)` y se aplica
- **THEN** el panel sigue abierto con un error y el texto no cambia

### Requirement: Cambiar y quitar un enlace
Con el cursor dentro de un enlace, su botón SHALL salir marcado y el panel SHALL traer su dirección y un botón para quitarlo.

#### Scenario: Quitar
- **WHEN** el cursor está en medio de un enlace y se pulsa «Quitar enlace»
- **THEN** el texto entero se queda sin enlace

### Requirement: Panel de imagen del editor
`TextEditor` SHALL pedir la dirección de una imagen y su descripción en un panel, y SHALL guardar la descripción como `alt`.

#### Scenario: Imagen con descripción
- **WHEN** se pone una imagen con la descripción «Plano de la sala»
- **THEN** el HTML lleva `alt="Plano de la sala"`

### Requirement: Teclado de los paneles del editor
Con el foco en el texto y una barra con enlace, Ctrl+K o Cmd+K SHALL abrir el panel del enlace. Escape SHALL cerrarlo sin cambios y SHALL devolver la selección al texto.

#### Scenario: Arrepentirse
- **WHEN** hay una palabra seleccionada, se pulsa Ctrl+K y después Escape
- **THEN** el panel se cierra y la palabra sigue seleccionada

### Requirement: El panel de fechas cabe en el móvil
El panel de `DatePicker` SHALL caber a lo ancho en una pantalla de 320 px, con una fecha, con un rango, con `presets` y con `times`. Todos sus botones SHALL poder alcanzarse.

#### Scenario: Rango con atajos
- **WHEN** se abre en una pantalla de 320 px un `DatePicker` con `range` y `presets`
- **THEN** la página no se desplaza hacia los lados, y se ven las siete columnas de días y el botón Aplicar

### Requirement: Vaciar un formulario con fechas
Al vaciar el formulario, `DatePicker` SHALL volver a `defaultValue`, en lo que se ve y en lo que se envía, y su error SHALL desaparecer.

#### Scenario: Fecha equivocada
- **WHEN** el campo muestra `99/99/2026` con su error y se vacía el formulario
- **THEN** el campo enseña la fecha inicial, sin error

### Requirement: Un rango es un campo más
Con `range`, `DatePicker` SHALL admitir `label`, `labelAside`, `hint`, `error`, `required` y `disabled`. El nombre de su botón SHALL incluir la etiqueta y las fechas. Con `required` y sin fechas, el formulario no SHALL enviarse y SHALL verse el error.

#### Scenario: Desactivado
- **WHEN** un `DatePicker` lleva `range` y `disabled`
- **THEN** su botón no se puede pulsar

### Requirement: Quitar un rango
El panel de un rango que no es obligatorio SHALL tener un botón para quitar las fechas. Tras pulsar Aplicar, `onApply` SHALL recibir `start` y `end` a `null`.

#### Scenario: Quitar un filtro
- **WHEN** hay un rango aplicado y se pulsa «Quitar» y después «Aplicar»
- **THEN** el botón vuelve a decir «Elegir fechas» y `onApply` recibe las dos fechas a `null`

### Requirement: El panel dice por qué no se puede aplicar
Si una fecha del panel está fuera de `min` y `max`, SHALL verse el motivo, también cuando viene de un atajo.

#### Scenario: Atajo fuera de plazo
- **WHEN** `min` es el 10 de diciembre y se pulsa un atajo de enero
- **THEN** «Aplicar» está apagado y se lee desde qué fecha se puede elegir

### Requirement: Colores de tres cifras
`ColorPicker` y `ColorPickerDropdown` SHALL admitir colores de tres cifras en sus props, en las muestras y al escribir. `onChange` SHALL recibir siempre seis cifras.

#### Scenario: Muestra corta
- **WHEN** se pulsa una muestra `#f00`
- **THEN** el color elegido es `#ff0000`, y la muestra queda marcada

#### Scenario: Escribir seis cifras
- **WHEN** se escribe `0f0abc` cifra a cifra
- **THEN** `onChange` se llama una vez, con `#0f0abc`

### Requirement: La app conoce el degradado y la imagen
`ColorPicker` SHALL avisar cuando cambian la forma del degradado o el relleno de la imagen. Cambiar de pestaña no SHALL perder la forma, la imagen ni sus ajustes.

#### Scenario: Degradado radial
- **WHEN** se elige «Radial»
- **THEN** `onGradientChange` recibe las paradas y `"radial"`

#### Scenario: Ir y volver
- **WHEN** se sube una imagen, se pasa a Sólido y se vuelve a Imagen
- **THEN** la imagen sigue ahí

### Requirement: Solo imágenes, y se pueden quitar
En la pestaña de imagen, `ColorPicker` SHALL rechazar con un mensaje lo que no sea una imagen, también al soltarlo. SHALL haber un botón para quitar la imagen, que avisa con `null`.

#### Scenario: Soltar un PDF
- **WHEN** se suelta un PDF
- **THEN** `onImageChange` no se llama y un mensaje dice que solo valen imágenes

### Requirement: Restablecer el color
«Restablecer» SHALL devolver `ColorPicker` a su color inicial, además de llamar a `onReset`.

#### Scenario: Volver al de la marca
- **WHEN** se elige otro color en `type="brand"` y se pulsa «Restablecer»
- **THEN** queda marcado el color inicial

### Requirement: ColorPicker dentro de un formulario
Enter en un campo de `ColorPicker` SHALL tomar el valor escrito y no SHALL enviar el formulario.

#### Scenario: Escribir un color
- **WHEN** se escribe un color en el campo Hex dentro de un formulario y se pulsa Enter
- **THEN** el color cambia y el formulario no se envía

### Requirement: El color se lee y cabe
El texto de `type="swatch"` SHALL tener un contraste de al menos 4,5 a 1 sobre su color, en claro y en oscuro. `ColorPickerDropdown` no SHALL salirse de su columna, ni su panel de una pantalla de 320 px.

#### Scenario: Amarillo en oscuro
- **WHEN** se pinta `#fde047` en modo oscuro
- **THEN** el texto sale oscuro

### Requirement: Direcciones seguras en el editor
Los enlaces que se ponen o se pegan en `TextEditor` SHALL ser `http`, `https`, `mailto`, `tel` o rutas de la misma web. Las imágenes, solo `http`, `https` o rutas. A un dominio sin protocolo SHALL añadirle `https://`.

#### Scenario: Enlace que ejecuta código
- **WHEN** se intenta poner el enlace `javascript:alert(1)`
- **THEN** el texto no cambia

#### Scenario: Dominio suelto
- **WHEN** se pone el enlace `jotis.me`
- **THEN** el enlace lleva a `https://jotis.me`

### Requirement: Pegar en el editor
Al pegar o soltar, `TextEditor` SHALL conservar párrafos, negrita, cursiva, subrayado, listas y enlaces seguros, y SHALL dejar fuera letras, tamaños, colores y cualquier otro atributo. Deshacer SHALL quitar lo pegado.

#### Scenario: Desde un documento
- **WHEN** se pega un párrafo en Calibri de 30 px, negro, con una palabra en negrita
- **THEN** sale con la letra y el color del editor, y la palabra sigue en negrita

### Requirement: Estados del editor
Con `disabled`, todos los controles de `TextEditor` SHALL estar desactivados. Sin texto, SHALL verse el de ayuda, también después de borrar. Pulsar la etiqueta SHALL llevar el foco al texto. Al pasarse de `maxLength`, SHALL decir cuántos caracteres sobran, también a los lectores de pantalla.

#### Scenario: Borrar todo
- **WHEN** se escribe algo y se borra entero
- **THEN** vuelve a verse el texto de ayuda

#### Scenario: Pasarse
- **WHEN** `maxLength` es 10 y se escriben 16 caracteres
- **THEN** dice que sobran 6

### Requirement: Teclado en la barra del editor
La barra de `TextEditor` SHALL ser una sola parada de tabulación. Las flechas SHALL mover el foco entre sus controles.

#### Scenario: Llegar al texto
- **WHEN** el foco está en un botón de la barra y se pulsa Tab
- **THEN** el foco pasa al texto

### Requirement: Opciones desactivadas y enlaces en un menú
Una opción de `Dropdown` SHALL admitir `disabled` y `href`. La desactivada no SHALL poder elegirse. Con `href`, SHALL ser un enlace a esa dirección.

#### Scenario: Desactivada
- **WHEN** un menú tiene «Archivar» desactivada y se pulsa
- **THEN** no se llama a su `onSelect`, y se anuncia como desactivada

#### Scenario: Enlace
- **WHEN** una opción lleva `href="/ajustes"` y se elige con Enter
- **THEN** el navegador va a `/ajustes`

### Requirement: Buscar comandos por palabras
`CommandMenu` SHALL enseñar los comandos que contienen todas las palabras escritas, en cualquier orden, sin distinguir acentos ni mayúsculas.

#### Scenario: Otro orden
- **WHEN** existe «Abrir proyecto» con la descripción «de Iter» y se escribe «iter proyecto»
- **THEN** sale ese comando

#### Scenario: Una palabra que no está
- **WHEN** se escribe «iter factura»
- **THEN** ese comando no sale

### Requirement: El atajo que enseña el menú de comandos
`CommandMenu` SHALL enseñar junto al buscador el texto de `shortcut`. Sin la prop SHALL enseñar «⌘K», y con un texto vacío, nada.

#### Scenario: Windows
- **WHEN** se pasa `shortcut="Ctrl K"`
- **THEN** junto al buscador se lee «Ctrl K»

### Requirement: Carpetas abiertas desde la app
`TreeView` SHALL admitir `open`, con los ids de las carpetas abiertas, y avisar en `onOpenChange` con la lista nueva. Sin `open`, el árbol SHALL llevar la cuenta por su lado, como hasta ahora.

#### Scenario: Abrir desde fuera
- **WHEN** la app añade el id de una carpeta cerrada a `open`
- **THEN** la carpeta se abre

#### Scenario: Avisar
- **WHEN** la persona cierra una carpeta
- **THEN** `onOpenChange` recibe la lista sin su id, y la carpeta solo se cierra si la app cambia `open`

### Requirement: Cerrar sesión solo si hace algo
La ficha del usuario de `SidebarNav` SHALL llevar el botón de cerrar sesión solo cuando se pasa `onLogout`.

#### Scenario: Sin acción
- **WHEN** se pinta `user` sin `onLogout`
- **THEN** se ve la ficha, sin botón

### Requirement: Un menú alto cabe en la pantalla
Los paneles de `Dropdown` y `ContextMenu`, con sus submenús, SHALL caber en el alto de la pantalla y desplazarse por dentro. La cabecera, el buscador y el pie de `Dropdown` SHALL seguir a la vista.

#### Scenario: Sesenta opciones
- **WHEN** se abre un `Dropdown` de 60 opciones en una pantalla de 600 px de alto y se pulsa Fin
- **THEN** la última opción se ve entera dentro de la pantalla

### Requirement: Grupos con los mismos valores
Dos grupos con elección de un `ContextMenu` SHALL poder usar los mismos valores. Elegir en uno SHALL avisar solo a ese grupo, con su valor.

#### Scenario: Sí y no en dos grupos
- **WHEN** los grupos «Rejilla» y «Guías» tienen las opciones `si` y `no`, y se elige `no` en «Guías»
- **THEN** solo «Guías» recibe `no`, y «Rejilla» no cambia

### Requirement: El buscador de la navegación lateral avisa
`SidebarNav` con `search` SHALL llamar a `onSearchChange` con el texto cada vez que cambia. En `sections-subheadings`, la lupa SHALL enseñar el campo y darle el foco.

#### Scenario: Escribir
- **WHEN** se escribe «inf» en el buscador
- **THEN** `onSearchChange` recibe «inf»

#### Scenario: Lupa
- **WHEN** se pulsa la lupa de `sections-subheadings`
- **THEN** sale el campo de búsqueda, con el foco dentro

### Requirement: Navegación lateral más larga que la pantalla
Cuando sus elementos no caben a lo alto, `SidebarNav` SHALL desplazar la lista por dentro. La marca y la ficha del usuario o de la cuenta SHALL seguir a la vista.

#### Scenario: Dieciocho elementos
- **WHEN** hay 18 elementos en una pantalla de 700 px de alto
- **THEN** se ven la marca y la ficha del usuario, y se llega al último elemento desplazando la lista

### Requirement: La navegación lateral sigue a la página
Con `responsive`, elegir un enlace SHALL cerrar el menú móvil. Cuando la página actual pasa a estar en un grupo cerrado, el grupo SHALL abrirse, y los demás no SHALL cambiar.

#### Scenario: Elegir en móvil
- **WHEN** a 390 px se abre el menú y se pulsa un enlace
- **THEN** el menú se cierra

#### Scenario: Página de un grupo cerrado
- **WHEN** «Proyectos» está cerrado y uno de sus elementos pasa a ser el activo
- **THEN** «Proyectos» se abre y se ve el elemento marcado

### Requirement: Cabecera con muchas secciones
En escritorio, las secciones de `HeaderNav` que no caben SHALL desplazarse dentro de su fila, en una sola línea. La marca, las acciones y la cuenta SHALL seguir a la vista.

#### Scenario: Nueve secciones
- **WHEN** hay nueve secciones en una pantalla de 1040 px
- **THEN** la página no se desplaza hacia los lados, y se llega a la última sección

### Requirement: Secciones completas en el menú móvil
En el menú móvil de `HeaderNav`, una sección con subsecciones SHALL ser una sola fila que las despliega, y su página SHALL poder alcanzarse desde la lista. Las subsecciones SHALL llevar su contador.

#### Scenario: Ir a la sección
- **WHEN** a 390 px se despliega «Proyectos» y se pulsa su primer enlace
- **THEN** se abre la página de Proyectos

#### Scenario: Desplegar
- **WHEN** se pulsa la fila de «Proyectos»
- **THEN** salen sus subsecciones, y «Activos» lleva su contador

### Requirement: Pestañas que no caben
En horizontal, `Tabs` SHALL caber en su contenedor y desplazar por dentro las pestañas que no caben, con botones o con enlaces. La pestaña elegida SHALL quedar a la vista sin mover la página.

#### Scenario: Seis pestañas en un móvil
- **WHEN** se pintan seis pestañas a 320 px y se pulsa Fin
- **THEN** la página no se desplaza hacia los lados, y la última pestaña se ve entera

### Requirement: Pasos en horizontal con poco ancho
Cuando los textos no caben, `ProgressSteps` en horizontal SHALL enseñar solo el texto del paso actual. Los demás SHALL seguir para lectores de pantalla. Ningún texto SHALL montarse sobre otro.

#### Scenario: Cinco pasos en un móvil
- **WHEN** se pintan cinco pasos a 320 px con el segundo como actual
- **THEN** se ven los cinco marcadores y solo el texto del segundo, y la página no se desplaza hacia los lados

### Requirement: Nombres largos sin espacios
`Breadcrumbs` y `Pager` SHALL partir un nombre que no cabe en su contenedor.

#### Scenario: Nombre de archivo
- **WHEN** un elemento se llama con 70 letras sin espacios en una pantalla de 320 px
- **THEN** el nombre ocupa varias líneas, y la página no se desplaza hacia los lados

### Requirement: Menú de comandos en una pantalla baja
`CommandMenu` SHALL caber entero en la parte visible de la pantalla, descontando el teclado del móvil. Su lista SHALL desplazarse por dentro.

#### Scenario: Pantalla de 400 px de alto
- **WHEN** se abre con 30 comandos en una pantalla de 390 por 400 px
- **THEN** el panel se ve entero, con el buscador arriba y el pie abajo

### Requirement: El ratón quieto no elige
En `CommandMenu`, la opción activa SHALL cambiar con el ratón solo cuando el ratón se mueve.

#### Scenario: Flechas con el ratón encima
- **WHEN** el ratón está quieto sobre la lista y se pulsa ↓ ocho veces
- **THEN** la opción activa avanza ocho puestos, sin volver atrás

### Requirement: Paginar con el teclado
Al llegar a la primera o a la última página, el botón de `Pagination` que se ha pulsado SHALL conservar el foco y anunciarse como desactivado.

#### Scenario: Última página
- **WHEN** se pulsa Enter sobre «Siguiente» en la penúltima página
- **THEN** se ve la última, el foco sigue en «Siguiente», y volver a pulsarlo no hace nada

### Requirement: Área de los puntos de paginación
Con `onChange`, cada marca de `PaginationDots` SHALL poder pulsarse en un área de al menos 24 por 24 px, sin pisar la de sus vecinas.

#### Scenario: Puntos pequeños
- **WHEN** se pinta en `dot` y `md` con `onChange`
- **THEN** el área de cada punto mide al menos 24 px de lado, y ninguna se cruza con otra

### Requirement: Botón para abrir una carpeta
En `TreeView`, cada carpeta con elementos SHALL llevar un botón que la abre y la cierra sin elegirla, al alcance de un lector de pantalla. Pulsar el resto de la fila SHALL hacer lo de siempre.

#### Scenario: Pulsar la flecha
- **WHEN** se pulsa la flecha de una carpeta cerrada
- **THEN** la carpeta se abre, y `onSelect` no se llama

### Requirement: Paneles en la cabecera
Un elemento de `HeaderNav` con `panel` SHALL ser un botón que abre un menú con columnas y, si se pasan, cabecera, columna aparte y pie. Con `menu="dropdown"` SHALL salir bajo su botón y con `menu="full-width"`, a todo el ancho de la cabecera. El foco SHALL entrar en el panel y Escape SHALL cerrarlo y devolverlo al botón.

#### Scenario: Menú a todo el ancho
- **WHEN** el usuario abre con el teclado un elemento con `panel` y `menu="full-width"`
- **THEN** el panel ocupa el ancho de la cabecera, el foco entra en él y Escape lo cierra devolviendo el foco al botón

#### Scenario: Panel en el móvil
- **WHEN** a 390 px se abre el menú y se pulsa un elemento con `panel`
- **THEN** sus columnas salen debajo de la fila, dentro del mismo menú

### Requirement: Cabecera de una web pública
`HeaderNav` SHALL poder flotar en una caja con `floating`. Con `mobileActions="menu"`, las acciones SHALL ir al pie del menú del móvil, a todo el ancho. Sin nada que enseñar en el menú, la cabecera no SHALL llevar botón de menú.

#### Scenario: Acciones en el móvil
- **WHEN** a 390 px se abre el menú de una cabecera con «Entrar» y «Empezar» y `mobileActions="menu"`
- **THEN** los dos botones salen al pie del menú, a todo el ancho

#### Scenario: Solo la marca
- **WHEN** a 390 px se pinta una cabecera sin elementos, acciones ni pie
- **THEN** no hay botón de menú

### Requirement: Una sola cabecera
Regula SHALL tener un solo componente para la barra de arriba, `HeaderNav`, para apps y para webs públicas. El paquete no SHALL exportar `MarketingNav`, y la dirección de su ficha SHALL llevar a la de `HeaderNav`.

#### Scenario: Enlace antiguo
- **WHEN** alguien abre `/components/marketing-nav/`
- **THEN** llega a la ficha de `HeaderNav`

### Requirement: Un modal cabe en la ventana
`Modal` no SHALL ser más alto que la ventana. Si su contenido no cabe, SHALL desplazarse solo el contenido, con la cabecera, la X y los botones a la vista. La zona que se desplaza SHALL poder usarse con el teclado.

#### Scenario: Contenido largo
- **WHEN** se abre un `Modal` con más contenido del que cabe
- **THEN** la X y los botones están dentro de la ventana, y se llega al final del contenido desplazándolo

#### Scenario: Título largo
- **WHEN** el título ocupa todo el ancho y hay `onClose`
- **THEN** ninguna línea del título queda debajo de la X

### Requirement: Botones que caben en el pie
En `Modal` y `Slideout`, los botones que no quepan en una fila SHALL ir uno encima de otro, a todo el ancho y con el último arriba. Ninguno SHALL salirse del panel. Si caben, SHALL verse como hasta ahora.

#### Scenario: Móvil
- **WHEN** un `Modal` con dos botones de texto largo se abre en una pantalla de 320 px
- **THEN** los dos se ven enteros, con el principal arriba

#### Scenario: Pie con algo a la izquierda
- **WHEN** un `Slideout` de 400 px lleva `footerStart` y dos botones que no caben juntos
- **THEN** todo se ve entero dentro del panel

### Requirement: Paneles flotantes dentro de la ventana
`HoverCard` SHALL desplazarse por dentro si es más alta que el hueco que tiene, y `Tooltip` no SHALL ser más ancho que la ventana.

#### Scenario: Tarjeta alta
- **WHEN** el contenido de una `HoverCard` es más alto que la ventana
- **THEN** la tarjeta queda dentro de la ventana y se llega a su final desplazándola

#### Scenario: Pantalla estrecha
- **WHEN** sale un `Tooltip` de texto largo en una pantalla de 320 px
- **THEN** se ve entero

### Requirement: Ayuda al tocar
Tocar un `HelpIcon` en una pantalla táctil SHALL abrir su ayuda. Tocar otra vez, tocar fuera o pulsar Escape SHALL cerrarla. Su zona para tocar SHALL medir al menos 24 px de lado.

#### Scenario: Tocar
- **WHEN** se toca el icono en un móvil
- **THEN** sale la ayuda, y se queda abierta al levantar el dedo

#### Scenario: Tocar fuera
- **WHEN** la ayuda está abierta y se toca otra parte de la página
- **THEN** se cierra

### Requirement: Avisos por encima de las capas
Un aviso de `ToastProvider` SHALL verse por encima de un `Modal` o un `Slideout` abierto, y los lectores de pantalla SHALL poder encontrarlo. No SHALL tapar el pie de la capa ni su botón de cerrar. Pulsar en el aviso no SHALL cerrar la capa.

#### Scenario: Guardar desde un modal
- **WHEN** hay un `Modal` abierto y se lanza un aviso
- **THEN** el aviso se ve delante del fondo, y su X lo cierra sin cerrar el modal

#### Scenario: Aviso antes de abrir un panel
- **WHEN** hay un aviso con «Deshacer» en pantalla y se abre un `Slideout` con «Guardar», a 390 y a 1280 px
- **THEN** el aviso queda encima del pie, y se puede pulsar «Guardar», «Deshacer» y la X del panel

### Requirement: Cambiar un aviso en pantalla
`useToast` SHALL devolver `update(id, props)`, que cambia solo las props que recibe. Si el aviso ya no está, no SHALL hacer nada. Un aviso con `progress` menor que 100 no SHALL cerrarse solo, y al cambiar un aviso su tiempo SHALL empezar de nuevo.

#### Scenario: Una subida
- **WHEN** se lanza un aviso con `progress: 0`, se cambia a 60 y después a «Subido» con 100
- **THEN** es el mismo aviso todo el rato, y se cierra solo a los 6 s de acabar

#### Scenario: Ya cerrado
- **WHEN** se llama a `update` con el id de un aviso cerrado
- **THEN** no sale ningún aviso

### Requirement: El foco al cerrar un aviso
Si el foco está dentro de un aviso de `ToastProvider` y este se cierra, el foco SHALL pasar a otro aviso. Si no queda ninguno, SHALL volver al elemento que lo tenía antes.

#### Scenario: Con teclado
- **WHEN** se cierra con Enter el único aviso, y antes de entrar en él el foco estaba en «Guardar»
- **THEN** el foco vuelve a «Guardar»

### Requirement: Una pila de avisos que cabe
La región de avisos no SHALL ser más alta que la ventana. Si no cabe, SHALL desplazarse, con el aviso más nuevo a la vista.

#### Scenario: Pantalla baja
- **WHEN** hay cinco avisos largos en una ventana de 640 px de alto
- **THEN** se ve entero el último, y se llega al primero desplazando

### Requirement: Avisos con textos largos
En `Alert`, `Notification`, `Banner` y `EmptyState`, ningún texto ni botón SHALL salirse de su caja ni quedar debajo de la X. Los botones que no caben SHALL pasar de línea, y una palabra más larga que la caja SHALL partirse.

#### Scenario: Botones en el móvil
- **WHEN** un `Alert` con dos botones de texto largo se pinta a 320 px
- **THEN** los dos se ven enteros

#### Scenario: Nombre de archivo
- **WHEN** el título es un nombre de archivo de 70 letras sin espacios
- **THEN** se parte en varias líneas, ninguna debajo de la X

#### Scenario: Cabecera ancha
- **WHEN** un `EmptyState` con `media="users-row"` se pinta a 320 px
- **THEN** la página no se desplaza hacia los lados

### Requirement: Progreso que se lee bien
`ProgressBar` SHALL enseñar y anunciar el porcentaje sin decimales, y su burbuja no SHALL salirse de la barra por los lados. En `ProgressCircle`, una etiqueta larga SHALL quedar dentro del anillo.

#### Scenario: Un tercio
- **WHEN** `ProgressBar` recibe 33,333
- **THEN** se lee «33%»

#### Scenario: Al final
- **WHEN** `ProgressBar` con `valuePosition="top-floating"` llega a 100
- **THEN** la burbuja queda entera dentro del ancho de la barra

### Requirement: Foto de una persona que no carga
Si la foto de `Avatar` o `AvatarProfilePhoto` no carga, SHALL verse lo mismo que sin foto: las iniciales o, sin ellas, el icono de persona. El nombre accesible no SHALL cambiar.

#### Scenario: Con iniciales
- **WHEN** un `Avatar` con `src` roto, `alt="Arthur Dent"` e `initials="AD"` termina de cargar
- **THEN** se ve «AD» y se llama «Arthur Dent»

#### Scenario: Otra foto
- **WHEN** después de fallar recibe otro `src` que sí carga
- **THEN** se ve la foto

### Requirement: Quitar una etiqueta
La X de `Badge` y `Tag` SHALL poder pulsarse en un área de al menos 24 por 24 px. Si al quitar una etiqueta con el teclado el foco se pierde, SHALL pasar a la X de la etiqueta siguiente o, si era la última, de la anterior.

#### Scenario: Tres etiquetas
- **WHEN** se quita con Enter la segunda de tres
- **THEN** el foco está en la X de la tercera

#### Scenario: La app ya mueve el foco
- **WHEN** la app lleva el foco a otro sitio al quitar la etiqueta
- **THEN** el foco se queda donde lo puso la app

### Requirement: Etiquetas y personas con textos largos
En `Badge`, `Tag` y `BadgeGroup`, un texto que no cabe SHALL cortarse con puntos suspensivos, con la X a la vista. En `AvatarLabel`, `CheckItem`, `Highlight` y `RatingBadge` SHALL pasar de línea, partiendo las palabras más largas que la caja.

#### Scenario: Etiqueta larga
- **WHEN** un `Tag` de 80 letras con X se pinta a 320 px
- **THEN** no se sale de su contenedor y su X se ve entera

#### Scenario: Correo largo
- **WHEN** un `AvatarLabel` lleva un correo de 70 letras a 320 px
- **THEN** se lee entero en varias líneas

### Requirement: Un grupo de avatares con límite
`AvatarGroup` con `max` SHALL enseñar esas personas y, si hay más, un «+N» con las que faltan, que los lectores de pantalla SHALL anunciar como «N más». Sin `max` SHALL enseñarlas todas.

#### Scenario: Catorce personas
- **WHEN** recibe 14 personas y `max={5}`
- **THEN** salen cinco avatares y «+9»

#### Scenario: Caben todas
- **WHEN** recibe 4 personas y `max={5}`
- **THEN** salen cuatro avatares, sin «+N»

### Requirement: Iniciales y contador de un avatar
`Avatar` SHALL enseñar como mucho dos letras de `initials`, salvo un «+N», que se escribe entero. Con `badge="count"`, «99+» SHALL verse entero, y con 0 no SHALL haber insignia ni anunciarse.

#### Scenario: Cuatro letras
- **WHEN** `initials` es «ABCD»
- **THEN** se ve «AB»

#### Scenario: Sin notificaciones
- **WHEN** `badge="count"` lleva `count={0}`
- **THEN** no se pinta la insignia

### Requirement: Entradas sin destello
Lo que entra cambiando de tamaño o de sitio en `Spotlight`, `ToastProvider` y `ChatBox` no SHALL verse terminado antes de empezar a moverse, en Chromium, Firefox y WebKit.

#### Scenario: Spotlight en Firefox
- **WHEN** `Spotlight` pasa a `active` en Firefox
- **THEN** el marco crece desde su esquina desde el primer fotograma

### Requirement: Valoración sin número
`Rating` SHALL tratar como 0 un `value` que no es un número.

#### Scenario: Todavía sin reseñas
- **WHEN** `value` es `NaN`
- **THEN** se ven cinco estrellas vacías y se anuncia «0 de 5»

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
`MetricCard` con `trend="flat"` SHALL enseñar el cambio sin color de subida ni de bajada y anunciarlo como «Sin cambios». Sin `trend`, un cambio cuyas cifras son todas cero SHALL tratarse igual, y uno negativo SHALL salir como bajada. Un valor de `chart` que no es un número SHALL saltarse.

#### Scenario: Cero por ciento
- **WHEN** `change` es «0%» y no hay `trend`
- **THEN** no sale en verde ni se lee «Sube»

#### Scenario: Un hueco en la gráfica
- **WHEN** `chart` es `[1, NaN, 2]`
- **THEN** se dibuja la línea con los otros dos valores

#### Scenario: Un cambio negativo
- **WHEN** `change` es «-5%» y no hay `trend`
- **THEN** sale en rojo, con la flecha hacia abajo, y se lee «Baja»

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

### Requirement: Barras horizontales
`BarChart` con `orientation="horizontal"` SHALL pintar una fila por etiqueta, con el nombre a la izquierda y la barra desde el cero. SHALL recorrerse, seleccionarse y resumirse igual que en vertical, también con las flechas arriba y abajo. Sin `height`, SHALL reservar 44 px por fila.

#### Scenario: Categorías en un móvil
- **WHEN** se ven cinco categorías a 320 px
- **THEN** se leen los cinco nombres y nada se sale de la gráfica

#### Scenario: Con el teclado
- **WHEN** el foco está en la última fila y se pulsan flecha arriba e Intro
- **THEN** queda seleccionada la penúltima

#### Scenario: Negativos
- **WHEN** una categoría vale -40
- **THEN** su barra sale del cero hacia la izquierda

### Requirement: Datos que faltan en una gráfica
En `LineChart`, `BarChart` y `RadarChart`, un valor `null`, sin definir o que no es un número SHALL ser un hueco: no se pinta ni cuenta para la escala o la suma. En la burbuja, el resumen y la tabla SHALL leerse «Sin datos».

#### Scenario: Un mes sin datos
- **WHEN** un `LineChart` recibe 40, `null` y 61
- **THEN** la línea no baja a cero y al recorrer el segundo mes se lee «Sin datos»

#### Scenario: Un cero de verdad
- **WHEN** un mes vale 0
- **THEN** la línea baja a cero y se lee «0»

### Requirement: Resumen de barras agrupadas
Con `stacked={false}` y dos series o más, el resumen de `BarChart` SHALL dar cada serie por separado, sin sumarlas entre ellas.

#### Scenario: Ingresos y gastos
- **WHEN** se selecciona marzo, con 2.200 € de ingresos y 1.400 € de gastos
- **THEN** se leen los dos valores y no se lee «3.600 €»

### Requirement: Más porciones que colores
`PieChart` SHALL usar para sus porciones sin color propio los cinco colores de la paleta y un gris, sin repetir. Con más de seis porciones SHALL enseñar las cinco mayores y juntar el resto en «Otros». La tabla para lectores SHALL llevar todas.

#### Scenario: Nueve porciones
- **WHEN** `PieChart` recibe nueve porciones sin color
- **THEN** se ven seis colores distintos y la sexta es «Otros», con la suma de las cuatro menores

#### Scenario: Seis porciones
- **WHEN** recibe seis
- **THEN** se ven las seis con su nombre y no hay «Otros»

### Requirement: Abrir «Otros»
Al pulsar «Otros», con el puntero o el teclado, `PieChart` SHALL enseñar solo sus porciones, con los colores de la paleta y su porcentaje del total, y un botón para volver. Abrir no SHALL llamar a `onSelect`; fijar una porción de dentro SHALL dar su posición en `data`.

#### Scenario: Abrir y volver
- **WHEN** se pulsa «Otros» y después «Volver»
- **THEN** se ven primero sus cuatro porciones y luego las seis de antes, con el foco en «Otros»

#### Scenario: Fijar una de dentro
- **WHEN** con «Otros» abierto se pulsa la porción que está en la posición 7 de `data`
- **THEN** `onSelect` recibe 7

### Requirement: Cambio de estado animado en las gráficas
Seleccionar o soltar una barra, una porción o un anillo, y abrir «Otros», SHALL animarse en 260 ms desde lo que se ve en ese momento. Con movimiento reducido SHALL ser inmediato, y al cargar no SHALL animarse nada.

#### Scenario: Seleccionar una barra
- **WHEN** se pulsa una barra de `BarChart`
- **THEN** las demás se atenúan poco a poco y acaban en 260 ms

#### Scenario: Movimiento reducido
- **WHEN** el sistema pide reducir el movimiento
- **THEN** el cambio se ve en el acto

### Requirement: Gráficas en un sitio estrecho
A 320 px, ninguna gráfica SHALL salirse de su caja ni cortar un nombre que no se pueda leer en otra parte. La leyenda a la derecha SHALL pasar debajo si no quedan 320 px para el dibujo. El texto del centro de `PieChart` y `ActivityGauge` no SHALL pisar el anillo.

#### Scenario: Leyenda a la derecha
- **WHEN** un `LineChart` con `legend="right"` se ve a 320 px
- **THEN** el dibujo ocupa todo el ancho y la leyenda va debajo

#### Scenario: Radar con nombres largos
- **WHEN** un eje de `RadarChart` se llama «Relación calidad y precio» a 320 px
- **THEN** se lee entero y la página no se ensancha

#### Scenario: Cifra larga en el centro
- **WHEN** el centro de un `PieChart` es «1.234.567 €»
- **THEN** cabe dentro del hueco

### Requirement: Lista compacta en las gráficas circulares
Cada fila de la lista de `PieChart` y `ActivityGauge` SHALL medir 28 px con un nombre de una línea, también en pantallas táctiles.

#### Scenario: Seis porciones en un móvil
- **WHEN** se ve un `PieChart` con seis porciones a 360 px
- **THEN** la lista mide 168 px de alto

### Requirement: Gráfica sin datos
Sin datos, `LineChart`, `BarChart`, `PieChart` y `RadarChart` SHALL enseñar «Sin datos» o el contenido de `empty`, sin una escala inventada y con el mismo alto.

#### Scenario: Sin etiquetas
- **WHEN** `LineChart` recibe `categories` vacío
- **THEN** se lee «Sin datos» y no hay números en el eje

#### Scenario: Circular a cero
- **WHEN** todas las porciones de `PieChart` valen 0
- **THEN** se ve un anillo gris y se lee «Sin datos»

### Requirement: Cabeceras con botones en poco ancho
En `SectionHeader` y `CardHeader`, si el título y los botones no caben en una fila, los botones SHALL pasar a una fila propia, sin taparse ni salirse. El menú de `CardHeader` SHALL quedarse junto al título. Donde caben, SHALL seguir en una fila.

#### Scenario: Tarjeta con botones y menú en un móvil
- **WHEN** un `CardHeader` con insignia, dos botones y menú se pinta a 320 px
- **THEN** los botones están debajo del título, el menú a su lado, y nada se pisa

#### Scenario: Sección con sitio
- **WHEN** un `SectionHeader` con dos botones se pinta a 1024 px
- **THEN** el título y los botones están en la misma fila

### Requirement: Imagen de InlineCTA en poco ancho
`InlineCTA` con `image` y sin `type` SHALL poner la imagen encima del texto cuando la tarjeta es estrecha, y a la izquierda cuando no lo es.

#### Scenario: En un móvil
- **WHEN** se pinta a 320 px con imagen y dos botones
- **THEN** la imagen ocupa todo el ancho, arriba, y los botones se ven enteros

### Requirement: Separador con un texto largo
El texto de `ContentDivider` SHALL pasar de línea si no cabe, sin salirse, y SHALL verse la raya o la banda a los dos lados.

#### Scenario: Fecha larga
- **WHEN** un `ContentDivider` con un texto de 60 letras se pinta a 320 px, en cualquiera de sus tres variantes
- **THEN** se lee entero dentro de su caja

### Requirement: Título con una palabra más larga que la caja
En `PageHeader`, `SectionHeader` y `CardHeader`, una palabra del título más larga que la caja SHALL partirse. Una palabra que cabe entera en una línea no SHALL partirse.

#### Scenario: Palabra larga
- **WHEN** el título de un `PageHeader` es una sola palabra de 45 letras a 320 px
- **THEN** ocupa varias líneas y no se sale

### Requirement: Nivel de encabezado de las cabeceras
`SectionHeader`, `CardHeader` e `InlineCTA` SHALL admitir `headingLevel`, de 1 a 6, que cambia la etiqueta del título y no su aspecto. Sin ella SHALL ser `h2` en `SectionHeader`, y `h3` en `CardHeader` e `InlineCTA`.

#### Scenario: Tarjeta dentro de una sección de nivel 3
- **WHEN** se pinta un `CardHeader` con `headingLevel={4}`
- **THEN** su título es un `h4` y se ve igual que sin la prop

### Requirement: Quién habla en Terminal
En `Terminal`, lo que alguien le pide a un agente SHALL ir en una banda con fondo, y lo que dice el agente, en el color principal del texto, más fuerte que la salida de un programa. Un lector de pantalla SHALL saber de quién es cada una de esas líneas.

#### Scenario: Una petición y su respuesta
- **WHEN** las líneas son `> Pon un campo` y `● Miro si ya hay uno`
- **THEN** la primera va en una banda, la segunda se lee con el mismo color que la primera, y un lector dice «Tú» y «Agente»

#### Scenario: Una sesión sin agente
- **WHEN** las líneas son comandos y su salida
- **THEN** se ve igual que antes

### Requirement: Líneas de Terminal con palabras
`Terminal` SHALL admitir líneas que dicen con una palabra qué son: un comando, su salida, algo que va bien, un error, un aviso, un dato, una pregunta con su respuesta, lo que se pide a un agente, lo que dice, la herramienta que usa y lo que le contesta. SHALL admitir también contenido propio en el lugar de una línea, y un texto copiado de una consola.

#### Scenario: Un error de varias líneas
- **WHEN** una línea es `{ error: "Sin permiso\nPide una clave" }`
- **THEN** salen dos líneas de error, y solo la primera lleva el signo y se anuncia como «Error»

#### Scenario: Una pregunta sin contestar
- **WHEN** una línea es `{ question: "¿Seguir? (s/n)" }`
- **THEN** sale la pregunta sin respuesta

#### Scenario: Copiar los comandos
- **WHEN** hay líneas `{ command }` y se pulsa el botón de copiar
- **THEN** se copian esos comandos, sin el `$`

### Requirement: Icono del agente en Terminal
Con `agentIcon`, `Terminal` SHALL pintar ese icono en lugar del punto en cada línea del agente, sin mover el texto. Sin ella SHALL pintar el punto.

#### Scenario: Con el logo de Claude
- **WHEN** se pasa `agentIcon` con un logo
- **THEN** el logo sale delante de cada línea del agente, y el texto empieza en la misma columna que sin él

### Requirement: Vídeo entero y con su duración
`VideoPlayer` SHALL enseñar el vídeo entero, sin recortarlo, también en pantalla completa. SHALL enseñar su duración aunque el vídeo cargue antes que la página, y SHALL decir que no se ha podido cargar si falla. En un iPhone, el botón de pantalla completa SHALL abrir la del sistema.

#### Scenario: Vídeo vertical
- **WHEN** se reproduce un vídeo vertical
- **THEN** se ve entero, con negro a los lados

#### Scenario: Página pintada en el servidor
- **WHEN** el vídeo carga antes de que React llegue
- **THEN** el reproductor enseña su duración, no «0:00»

#### Scenario: Dirección rota
- **WHEN** `src` no existe
- **THEN** sale un aviso en lugar del botón de reproducir

### Requirement: Subtítulos del vídeo
`VideoPlayer` SHALL admitir pistas de subtítulos en `tracks`. Con alguna, SHALL haber un botón con nombre para ponerlos y quitarlos.

#### Scenario: Poner los subtítulos
- **WHEN** hay una pista y se pulsa el botón de subtítulos
- **THEN** se ven los subtítulos y el botón queda marcado

### Requirement: Controles del vídeo que se esconden
Mientras se reproduce, los controles de `VideoPlayer` SHALL esconderse tras unos segundos sin usarlos. En pausa o con el foco dentro SHALL quedarse a la vista. SHALL volver al mover el puntero, tocar o llegar con el teclado.

#### Scenario: Llegar con Tab
- **WHEN** los controles están escondidos y el foco llega a uno de ellos
- **THEN** se ven todos

### Requirement: Texto de MessageInput desde la app
`MessageInput` SHALL admitir `value`, `defaultValue` y `onChange`, y SHALL crecer con el texto hasta un tope. En una pantalla táctil, Enter SHALL saltar de línea en vez de enviar.

#### Scenario: Meter un emoji
- **WHEN** la app añade un emoji a `value`
- **THEN** sale en el campo y se envía con el resto del texto

#### Scenario: Enter en el móvil
- **WHEN** se pulsa Enter en una pantalla táctil
- **THEN** el texto salta de línea y no se envía

### Requirement: Adjuntos en MessageInput
Con `attachments`, `MessageInput` SHALL enseñarlos encima del texto y SHALL dejar enviar sin escribir nada.

#### Scenario: Solo un archivo
- **WHEN** hay un adjunto, el campo está vacío y se pulsa enviar
- **THEN** se llama a `onSend` con un texto vacío

### Requirement: Arrastrar el carrusel
Al arrastrar, la diapositiva de `Carousel` SHALL seguir al dedo o al ratón y, al soltar, pasar a la siguiente o volver a su sitio. Arrastrar sobre un enlace no SHALL abrirlo. Con una sola diapositiva no SHALL haber flechas ni puntos.

#### Scenario: Soltar antes de tiempo
- **WHEN** se arrastra 20 px y se suelta
- **THEN** la diapositiva vuelve a su sitio

#### Scenario: Arrastrar un enlace
- **WHEN** la diapositiva es un enlace y se arrastra 100 px a la izquierda
- **THEN** pasa a la siguiente y el enlace no se abre

### Requirement: Puntos de la tira hasta el final
En `Carousel` con `variant="strip"`, los puntos SHALL marcar el último al llegar al final de la fila. Si todas las diapositivas caben a la vez, no SHALL haber puntos.

#### Scenario: Pantalla ancha
- **WHEN** caben cuatro de cinco diapositivas y la fila se desplaza hasta el final
- **THEN** se marca el quinto punto

### Requirement: Cabecera de CodeSnippet
Las pestañas de `CodeSnippet` que no caben SHALL desplazarse, y todas SHALL poder alcanzarse con el dedo y con el teclado. Con `title`, el bloque SHALL llevar encima ese texto, como el nombre del archivo.

#### Scenario: Seis pestañas a 320 px
- **WHEN** se pinta con seis pestañas a 320 px y se lleva el foco a la última
- **THEN** se ve entera y la página no se desplaza de lado

### Requirement: Colores de cada lenguaje
`CodeSnippet` SHALL colorear el código con las reglas de su `language`, también en cada pestaña. Un lenguaje que no conoce SHALL salir sin colorear.

#### Scenario: Un color en CSS
- **WHEN** `language` es `css` y el código lleva `#fff`
- **THEN** no se colorea como un comentario

#### Scenario: Un comentario de SQL
- **WHEN** `language` es `sql` y una línea acaba en `-- nota`
- **THEN** `-- nota` se colorea como un comentario, y `SELECT` como una palabra clave

### Requirement: Proporción de CompareSlider
Con `ratio`, la caja de `CompareSlider` SHALL guardar esa proporción a cualquier ancho.

#### Scenario: Foto en el móvil
- **WHEN** `ratio` es `16 / 9` y la caja mide 320 px de ancho
- **THEN** mide 180 px de alto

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

### Requirement: Suscripción que responde
Mientras la promesa de `onSubscribe` no termina, `SubscribeCard` SHALL enseñar el botón cargando y MUST NOT volver a enviar. Al terminar SHALL decir si ha ido bien o mal, a la vista y a un lector de pantalla. Si falla, SHALL conservar el correo. SHALL admitir campos propios antes del botón, y el nombre de su campo no SHALL depender del ejemplo de dentro.

#### Scenario: Dos pulsaciones
- **WHEN** se pulsa «Suscribirme» dos veces seguidas
- **THEN** `onSubscribe` se llama una vez

#### Scenario: Falla el envío
- **WHEN** la promesa falla
- **THEN** sale el mensaje de error y el correo sigue escrito

#### Scenario: Sin promesa
- **WHEN** `onSubscribe` no devuelve nada
- **THEN** no sale ningún mensaje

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

### Requirement: Planes alineados
En una fila de `PricingCard` del mismo tipo, los botones SHALL quedar a la misma altura aunque cambie el número de ventajas. La nota de `call-out` no SHALL pisar lo que hay encima de la tarjeta.

#### Scenario: Una, cinco y tres ventajas
- **WHEN** se pintan en una rejilla tres planes con una, cinco y tres ventajas
- **THEN** sus botones están a la misma altura

### Requirement: Nivel del título en las tarjetas
`BlogPostCard`, `JobPostCard`, `PricingCard`, `SubscribeCard` y `TeamMemberCard` SHALL pintar su título o su nombre como `<h3>` por defecto y SHALL admitir `headingLevel` para elegir otro nivel, sin cambiar su aspecto.

#### Scenario: Página de precios
- **WHEN** se pinta `PricingCard` con `headingLevel={2}`
- **THEN** el nombre del plan es un `<h2>`

### Requirement: Testimonio que se entiende
En `Testimonial`, las estrellas vacías SHALL distinguirse de las llenas en claro y en oscuro. Cada flecha SHALL pintarse solo si tiene una función.

#### Scenario: Dos estrellas en claro
- **WHEN** se pinta un `Testimonial` con `rating={2}` en tema claro
- **THEN** se distinguen dos estrellas llenas y tres vacías

#### Scenario: Solo siguiente
- **WHEN** solo se pasa `onNext`
- **THEN** no sale la flecha de anterior

### Requirement: Maquetas que no se mueven por dentro
La pantalla de `ScreenMockup`, `LaptopMockup` y `PhoneMockup` no SHALL desplazarse al recorrer su contenido con el teclado. Las tres SHALL admitir una captura para el tema oscuro y elegir cuándo se descarga.

#### Scenario: Tab en un formulario más alto que la pantalla
- **WHEN** el foco llega a un botón que queda fuera de la pantalla de la maqueta
- **THEN** el dibujo no se mueve

#### Scenario: Página en oscuro
- **WHEN** se pinta con `src` y `srcDark` en tema oscuro
- **THEN** se ve la captura oscura, y un lector de pantalla encuentra una sola imagen

### Requirement: Fondos que llenan su contenedor
Sin medidas dadas, las cuadrículas y los puntos de `BackgroundPattern` SHALL llegar a los cuatro bordes de su contenedor. Ningún patrón SHALL ocupar más de 20 KB de HTML con sus valores por defecto. Cualquier `seed` SHALL dar un reparto que se vea.

#### Scenario: Pantalla ancha
- **WHEN** se pinta `grid` con `mask="none"` en una sección de 2560 px
- **THEN** la cuadrícula llega a los dos lados

#### Scenario: Semilla cero
- **WHEN** se pinta `grid-check` con `seed={0}`
- **THEN** las casillas salen repartidas, no todas en la misma

### Requirement: Tarjeta de crédito que cabe y se imprime
`CreditCard` SHALL encogerse si su contenedor es más estrecho que ella y SHALL imprimirse con sus colores. El número SHALL ir en una línea en todos los temas, y el nombre de la empresa SHALL leerse sobre su fondo sin pisar la banda.

#### Scenario: Móvil estrecho
- **WHEN** se pinta en una página de 320 px con 16 px de margen
- **THEN** la página no se desplaza de lado

#### Scenario: Impresa
- **WHEN** se imprime sin gráficos de fondo
- **THEN** la tarjeta conserva su fondo

### Requirement: Marco de navegador en una columna estrecha
`BrowserFrame` SHALL esconder los botones de su barra según su propio ancho, no el de la pantalla, para que la dirección se lea. En `ExampleCard`, una palabra larga de la leyenda SHALL partirse.

#### Scenario: Columna de 292 px
- **WHEN** un `BrowserFrame` de 292 px con `url="jotis.me"` está en una pantalla de 1280 px
- **THEN** se lee «jotis.me» entero

### Requirement: Cuenta atrás que no se para
`StreamCountdown` y la cuenta de `StreamScene` SHALL enseñar lo que falta según el reloj, aunque la página se repinte sin parar, se bloquee o se generara antes. `onEnd` SHALL llamarse una vez por cuenta al llegar a cero, también si la hora ya había pasado al abrir la página. Con `now` MUST NOT llamarse.

#### Scenario: Chat rápido
- **WHEN** la página se repinta cuatro veces por segundo con un `Date` nuevo cada vez
- **THEN** la cuenta sigue bajando

#### Scenario: Página bloqueada
- **WHEN** se pinta con `seconds={60}` y la página se bloquea seis segundos
- **THEN** al volver marca seis segundos menos

#### Scenario: Página ya generada
- **WHEN** el servidor pintó 00:05 y la hora ya ha pasado al abrirla
- **THEN** marca 00:00 y se llama a `onEnd` una vez

### Requirement: Directo sin datos todavía
En los componentes de Stream, un número que no vale MUST NOT verse como «NaN». Sin una duración válida, `NowPlaying` MUST NOT pintar la barra. Con la meta a cero, `StreamGoal` MUST NOT darla por conseguida. Una portada, una insignia o un emote que no carga SHALL dejar su icono o su texto.

#### Scenario: Canción sin duración
- **WHEN** `NowPlaying` recibe `progress={NaN}`
- **THEN** no hay barra

#### Scenario: Meta sin cargar
- **WHEN** `StreamGoal` recibe `current={5}` y `goal={0}`
- **THEN** la barra está vacía y no dice «Meta conseguida»

#### Scenario: Emote que no carga
- **WHEN** falla la imagen de un emote
- **THEN** se lee su nombre dentro del mensaje

### Requirement: Mensajes del chat a salvo de su contenido
En los mensajes y las alertas del directo, el nombre y el texto SHALL aislar su dirección de escritura, para que ninguno dé la vuelta al resto. Un nombre que no cabe en una línea SHALL cortarse con puntos suspensivos. `StreamPinnedMessage` SHALL enseñar el importe de un Super Chat.

#### Scenario: Nombre que da la vuelta
- **WHEN** el nombre lleva el carácter U+202E y el mensaje dice «hola a todos»
- **THEN** el mensaje se lee «hola a todos»

#### Scenario: Super Chat fijado
- **WHEN** se fija un Super Chat de 50 € sin texto
- **THEN** se ven el nombre y los 50 €

### Requirement: Llegar a los mensajes que no caben
Con `onSelect`, `ChatBox` SHALL poder desplazarse, empezar por el mensaje más nuevo y llevar a la vista el mensaje que recibe el foco. Con `announce={false}`, MUST NOT anunciar los mensajes nuevos a un lector de pantalla. Con `translucent`, sus textos SHALL tener un contraste de al menos 4,5:1 sobre cualquier fondo.

#### Scenario: Foco en uno de arriba
- **WHEN** hay 30 mensajes en 200 px y el foco llega al más antiguo
- **THEN** ese mensaje se ve

#### Scenario: Sobre blanco
- **WHEN** un `ChatBox` `translucent` está sobre un fondo blanco
- **THEN** una respuesta se lee con 4,5:1 o más

### Requirement: Textos de los eventos en otro idioma
`StreamAlert` y `StreamEvents` SHALL admitir `labels` con el nombre, la unidad y la frase de cada tipo de evento. Sus textos por defecto SHALL concordar con la cifra. `StreamGoal` SHALL admitir `currency` y SHALL escribir sus dos cifras con el mismo formato.

#### Scenario: Un espectador
- **WHEN** entra un raid de una persona
- **THEN** dice «1 espectador», en singular

#### Scenario: Meta en euros
- **WHEN** se pinta `StreamGoal` con `current={50.3}`, `goal={100}` y `currency="EUR"`
- **THEN** se leen «50,30 €» y «100,00 €»

### Requirement: Directo que cabe
En los componentes de Stream, un texto sin espacios SHALL partirse o cortarse dentro de su caja. `StreamStatus` SHALL repartirse en líneas sin salirse de su borde.

#### Scenario: Correo largo en el panel
- **WHEN** `ChannelPanel` mide 320 px y una fila lleva un correo de 45 caracteres
- **THEN** el correo se parte dentro del panel

#### Scenario: Estado en el móvil
- **WHEN** `StreamStatus` lleva espectadores y una categoría larga a 360 px
- **THEN** todo el texto queda dentro de su borde

### Requirement: Avisos del directo con medida
`StreamStatus` SHALL anunciar a un lector de pantalla solo el cambio de estado, no el de espectadores ni el de tiempo. En `StreamEvents`, un evento nuevo igual a otro anterior SHALL entrar con su animación.

#### Scenario: Sube la audiencia
- **WHEN** `viewers` cambia cada segundo
- **THEN** no se anuncia nada

#### Scenario: Dos donaciones iguales
- **WHEN** entra una donación igual a la última
- **THEN** la fila nueva es la que se anima

### Requirement: Cabecera que vuelve al subir
Con `revealOnScrollUp`, `HeaderNav` SHALL esconderse al bajar por la página y volver al subir, sin mover el contenido. SHALL quedarse a la vista arriba del todo, con el foco dentro o con un menú abierto. Con movimiento reducido SHALL aparecer sin animación. Sin la prop, SHALL seguir la página como hasta ahora.

#### Scenario: Subir un poco
- **WHEN** se baja 2000 px y se sube 40
- **THEN** la cabecera está a la vista, arriba

#### Scenario: Seguir bajando
- **WHEN** se vuelve a bajar 40 px
- **THEN** la cabecera se esconde

#### Scenario: Con el teclado
- **WHEN** está escondida y el foco llega a uno de sus enlaces
- **THEN** la cabecera vuelve y el enlace se ve

### Requirement: Enlaces del framework de la app
Todo enlace de Regula que navega por la app SHALL pintarse con el componente de enlace elegido en `RegulaLinks`, si hay uno por encima. Sin él, SHALL ser un `<a>`. SHALL conservar su aspecto, su nombre accesible y su foco.

#### Scenario: Pie en Next.js
- **WHEN** una app con `RegulaNext` pinta `Footer` desde un componente de servidor y se pulsa un enlace
- **THEN** cambia de página sin recargarla

#### Scenario: Menú
- **WHEN** se elige una opción con `href` en un `Dropdown` de esa app
- **THEN** cambia de página sin recargarla

#### Scenario: Sin elegir nada
- **WHEN** no hay `RegulaLinks` por encima
- **THEN** los enlaces son `<a>`, como hasta ahora

### Requirement: Enlaces a otra pestaña
Los enlaces que se pasan como datos SHALL admitir `target`. Con `_blank`, su nombre accesible SHALL decir que se abren en otra pestaña.

#### Scenario: Oferta en otra web
- **WHEN** un `JobPostCard` lleva `target="_blank"`
- **THEN** se abre en otra pestaña y un lector de pantalla lo dice

### Requirement: Imagen del framework
Un componente que recibe una imagen como nodo SHALL admitir la de Next.js y la de Astro, que SHALL llenar su hueco igual que un `<img>`.

#### Scenario: Imagen de Next.js
- **WHEN** un `BlogPostCard` recibe un `<Image>` de Next.js
- **THEN** llena el hueco y conserva su texto alternativo

### Requirement: Qué sentido es el bueno en una métrica
`MetricCard` SHALL aceptar `goodWhen`, `"up"` por defecto o `"down"`. El color del cambio, de su icono y de la mini gráfica SHALL ser el de éxito cuando la cifra va en ese sentido y el de error cuando va en el contrario. La flecha y el texto para el lector de pantalla SHALL decir siempre hacia dónde va la cifra.

#### Scenario: Un gasto que baja
- **WHEN** `MetricCard` recibe `trend="down"` y `goodWhen="down"`
- **THEN** el cambio sale en verde, con la flecha hacia abajo y el texto de que baja

#### Scenario: Sin decir nada
- **WHEN** `MetricCard` recibe `trend="down"` sin `goodWhen`
- **THEN** el cambio sale en rojo

### Requirement: Iniciales enteras en un grupo de avatares
En `AvatarGroup`, ningún avatar SHALL tapar las iniciales del anterior, en ningún tamaño.

#### Scenario: Dos letras anchas
- **WHEN** un grupo tiene avatares con las iniciales «MM» en cualquiera de los seis tamaños
- **THEN** las dos letras de cada uno se ven enteras

### Requirement: El marcador no tapa la leyenda
Con la leyenda arriba, la burbuja de `marker` SHALL quedar por debajo de ella en `LineChart` y `BarChart`.

#### Scenario: El marcador en el punto más alto
- **WHEN** una gráfica tiene `legend="top"` y un `marker` en su valor máximo
- **THEN** la burbuja y la leyenda no se tocan, a 320 px y a 1280 px

### Requirement: Las filas de un área de texto
El alto inicial de `Textarea` SHALL ser el de sus `rows`, sin un mínimo mayor.

#### Scenario: Dos filas
- **WHEN** `Textarea` recibe `rows={2}`
- **THEN** es más bajo que con `rows={3}`, y este más que con el valor por defecto

### Requirement: Una sola línea bajo la cabecera de página
Cuando `PageHeader` lleva dentro unas `Tabs` de tipo `underline` en horizontal, SHALL verse una sola línea.

#### Scenario: Cabecera con pestañas
- **WHEN** `PageHeader` recibe unas `Tabs` y `divider` no se pasa
- **THEN** se ve la línea de las pestañas y no la de la cabecera

### Requirement: La cuenta del menú lateral, a lo ancho
La tarjeta de `account` en `SidebarNav` SHALL medir de ancho lo mismo que el buscador.

#### Scenario: Buscador y cuenta
- **WHEN** `SidebarNav` lleva `search` y `account`, en el menú abierto y en el cajón del móvil
- **THEN** los dos empiezan y acaban en el mismo sitio

### Requirement: El botón de menú sale con su función
`CardHeader` y `MetricCard` SHALL pintar el botón de tres puntos cuando reciben `onMenu`. Un nodo en `menu` SHALL sustituirlo, y `menu={false}` SHALL esconderlo.

#### Scenario: Solo la función
- **WHEN** `CardHeader` recibe `onMenu` sin `menu`
- **THEN** sale el botón y al pulsarlo se llama a `onMenu`

### Requirement: Tres tamaños distintos en cada fondo
`BackgroundPattern` SHALL dibujar `sm`, `md` y `lg` con medidas distintas y crecientes en todos sus dibujos.

#### Scenario: Los puntos
- **WHEN** se compara `grid-dot` en `sm`, `md` y `lg`
- **THEN** los puntos están cada 24, 32 y 40 px

### Requirement: Un grupo de opciones sin nada elegido
A `RadioGroup` SHALL llegarse con el tabulador cuando su `value` no es el de ninguna opción.

#### Scenario: Valor vacío
- **WHEN** `RadioGroup` recibe `value=""` y se pulsa el tabulador desde el control anterior
- **THEN** el foco entra en la primera opción que se puede elegir, y no hay ninguna elegida

#### Scenario: Dos grupos con un solo valor
- **WHEN** dos `RadioGroup` comparten el valor y la opción elegida es del segundo
- **THEN** se llega a los dos con el tabulador

### Requirement: El error de un grupo de opciones se ve
`RadioGroup` con `error` SHALL marcar en rojo el borde de sus opciones sin elegir, en la lista y en tarjetas, lleve texto el error o no.

#### Scenario: Error sin texto en tarjetas
- **WHEN** `RadioGroup` recibe `variant="card"` y `error={true}`
- **THEN** las tarjetas llevan el borde de error

### Requirement: La búsqueda de FilterBar, desde la app
`FilterBar` SHALL aceptar `searchValue`, el texto del buscador controlado por la app. En una barra estrecha, el buscador SHALL ocupar todo el ancho de su fila.

#### Scenario: Quitar los filtros
- **WHEN** la app pasa `searchValue=""` después de una búsqueda
- **THEN** el buscador se queda vacío

#### Scenario: En un móvil
- **WHEN** la barra mide 328 px y lleva vistas, buscador y un nodo en `extra`
- **THEN** el buscador mide lo que su fila, menos lo que ocupen sus vecinos

### Requirement: Autocomplete enseña su error como Input
`Autocomplete` con `error` SHALL llevar el icono de alerta al final del campo. Mientras carga, SHALL verse el de carga.

#### Scenario: Los dos en un formulario
- **WHEN** un `Input` y un `Autocomplete` con `error` están juntos
- **THEN** los dos llevan el icono de alerta

### Requirement: Footer se alinea con la página
Los márgenes laterales de `Footer` SHALL ser los de `Container`: 16 px, y 32 px desde 1024 px. `Footer` mide su propio ancho, sin la barra de desplazamiento.

#### Scenario: Una tablet
- **WHEN** la página mide 768 px
- **THEN** el contenido de `Footer` y el de `Container` empiezan en el mismo sitio

### Requirement: La pista de un grupo de campos
La pista de `FieldGroup` SHALL ir entre el título y los campos. Su error SHALL ir debajo de los campos, sin quitar la pista, y los dos SHALL describir al grupo.

#### Scenario: Pista y error
- **WHEN** `FieldGroup` recibe `hint` y un `error` con texto
- **THEN** la pista está debajo del título, el error debajo del último campo, y el lector de pantalla lee los dos

### Requirement: Días que no se pueden elegir
`DatePicker` SHALL aceptar `unavailable`, una función que recibe un día y dice si no se puede elegir. Ese día SHALL verse tachado y anunciarse como no disponible. Escrito en el campo, SHALL dar un error propio, que se puede traducir. Un rango no SHALL contener ninguno.

#### Scenario: Cerrado los lunes
- **WHEN** `unavailable` devuelve `true` los lunes y se pulsa un lunes
- **THEN** no se elige

#### Scenario: Escribir un día cerrado
- **WHEN** se escribe la fecha de un lunes y se sale del campo
- **THEN** el campo dice que ese día no está disponible y `onApply` no recibe esa fecha

### Requirement: Horas completas y horas de cada día
`times` SHALL admitir, además de textos, objetos con `time`, `disabled` y `note`. SHALL admitir también una función que recibe el día que se está eligiendo y devuelve la lista. Una hora con `disabled` SHALL verse con su nota y no poder elegirse.

#### Scenario: Una hora completa
- **WHEN** `times` trae `{ time: "14:30", disabled: true, note: "Completa" }`
- **THEN** se ve «14:30» con «Completa» y no se puede elegir

#### Scenario: Cambiar de día
- **WHEN** hay una hora elegida y se pulsa un día en el que no está libre
- **THEN** la hora se quita y Aplicar espera a que se elija otra

### Requirement: Un solo menú móvil
`HeaderNav` por debajo de su ancho de escritorio y `SidebarNav` con `responsive` SHALL enseñar la misma barra de 56 px y, al abrirla, el mismo menú: mismas filas, márgenes, letra y marca de la página actual. La marca y el botón no SHALL moverse al abrir, y la página de detrás no SHALL desplazarse.

#### Scenario: Mismas medidas
- **WHEN** a 390 px se abren un `HeaderNav` y un `SidebarNav` con los mismos elementos
- **THEN** cada fila mide lo mismo y está en el mismo sitio en los dos

#### Scenario: La barra no se mueve
- **WHEN** se abre el menú
- **THEN** la marca y el botón siguen en el mismo punto, y el botón pasa a ser una X

#### Scenario: Elegir un enlace
- **WHEN** se elige un enlace del menú
- **THEN** la página cambia y el menú se cierra

### Requirement: Filas del menú móvil
Una fila con contenido dentro SHALL abrirse y cerrarse al pulsarla en cualquier punto. Una fila sin contenido SHALL ser un enlace a su página. Las dos SHALL poder ir en la misma lista, con tres niveles como máximo. Si la página de una sección no está entre las de dentro, el menú SHALL añadirla como primer enlace.

#### Scenario: Enlaces y grupos mezclados
- **WHEN** se abre «Componentes», que lleva «Todos los componentes» y el grupo «Acciones»
- **THEN** «Todos los componentes» es un enlace y «Acciones» se despliega con sus páginas

#### Scenario: Página de la sección
- **WHEN** se abre «Cursos», con `href` propio y sin ningún hijo que lleve a él
- **THEN** su primer enlace es «Ir a Cursos»

### Requirement: Página actual en el menú móvil
Al abrir el menú, SHALL estar desplegados la sección y el grupo de la página actual, y los demás cerrados. La fila de la página actual SHALL quedar a la vista.

#### Scenario: Página en el tercer nivel
- **WHEN** se abre el menú en la página de `Button`
- **THEN** salen abiertos «Componentes» y «Acciones», con `Button` marcado y a la vista

### Requirement: Sección fuera de la cabecera
`HeaderNav` SHALL admitir en `mobile.section` una sección que no está en la cabecera. El menú SHALL pintarla debajo de las demás, separada y abierta. En el escritorio no SHALL salir.

#### Scenario: Ajustes de la cuenta
- **WHEN** a 390 px se abre el menú con `mobile.section` de «Ajustes» y tres páginas
- **THEN** «Ajustes» sale abajo con sus tres páginas a la vista, y las secciones de la cabecera conservan su orden

### Requirement: Un aviso con botón también se va
Un aviso con `actions` SHALL cerrarse solo a los 10 s. `autoClose` SHALL cambiar ese tiempo, y con `false` el aviso SHALL quedarse. El tiempo SHALL pararse con el ratón encima o el foco dentro.

#### Scenario: Deshacer
- **WHEN** sale un aviso con «Deshacer» y nadie lo toca
- **THEN** a los 6 s sigue en pantalla y a los 10 s se va

#### Scenario: A punto de pulsar
- **WHEN** el foco entra en «Deshacer» a los 9 s
- **THEN** el aviso no se va mientras el foco siga dentro

#### Scenario: No se puede perder
- **WHEN** el aviso lleva «Reintentar» y `autoClose={false}`
- **THEN** se queda hasta que alguien lo cierra

### Requirement: Escape sale de la capa desde cualquier campo
Con un `Modal` o un `Slideout` abierto, Escape SHALL cerrarlo con el foco en cualquier campo de la librería que esté cerrado. Si el campo tiene su lista o su panel abierto, el primer Escape SHALL cerrar solo eso.

#### Scenario: Selector múltiple cerrado
- **WHEN** el foco está en un `MultiSelect` cerrado dentro de un `Modal` y se pulsa Escape
- **THEN** se cierra el modal

#### Scenario: Selector múltiple abierto
- **WHEN** la lista de ese `MultiSelect` está abierta y se pulsa Escape
- **THEN** se cierra la lista y el modal sigue abierto

### Requirement: NumberInput enseña el valor que recibe
`NumberInput` SHALL enseñar el `value` que recibe aunque no caiga en un paso contado desde `min`, y SHALL enviar ese mismo número. SHALL caber en una columna de 280 px sin ensancharla.

#### Scenario: Fuera del paso
- **WHEN** se pinta con `value={2000}`, `min={1}` y `step={50}`
- **THEN** se lee 2000 y eso es lo que se envía

#### Scenario: En un móvil
- **WHEN** está en una rejilla de una columna a 320 px
- **THEN** la página no se desplaza a lo ancho

### Requirement: Columnas de Table en estrecho
Cada columna de `Table` SHALL admitir `narrow`: con `hide` desaparece cuando la tabla es estrecha, y con `below` su valor SHALL salir bajo el de la primera columna. Sin ella, la tabla se desplaza. Con `wrap`, el texto de la columna SHALL poder partir en líneas.

#### Scenario: Lista de gastos en un móvil
- **WHEN** a 320 px una tabla tiene concepto, categoría con `below`, fecha con `hide`, importe y un botón
- **THEN** se ven el concepto con su categoría debajo, el importe y el botón entero, sin desplazar

#### Scenario: Lector de pantalla
- **WHEN** una columna tiene `below` y la tabla es estrecha
- **THEN** su valor se lee una sola vez, con el nombre de la columna

### Requirement: La casilla dice qué fila es
La casilla de cada fila de `Table` SHALL llamarse con el texto de su primera columna. Si no tiene texto, SHALL decir el número de fila.

#### Scenario: Elegir un gasto
- **WHEN** un lector de pantalla llega a la casilla de la fila «Alquiler»
- **THEN** lee «Seleccionar Alquiler»

### Requirement: Nivel del título en Table y CalendarView
`Table` y `CalendarView` SHALL admitir `headingLevel`, de 1 a 6 y 3 por defecto, que cambia la etiqueta del título y no su aspecto.

#### Scenario: Bajo el título de la página
- **WHEN** `CalendarView` va justo después del `h1` con `headingLevel={2}`
- **THEN** su título es un `h2` y axe no da `heading-order`

### Requirement: Eventos del mes que se pulsan
Con `onSelectEvent`, los eventos de la vista de mes de `CalendarView` SHALL ser botones. Un evento SHALL admitir `id`. En estrecho, tocar un día SHALL enseñar su lista y no SHALL llamar a `onSelectDate`.

#### Scenario: Abrir una tarea
- **WHEN** a 1280 px se pulsa un evento del mes
- **THEN** se llama a `onSelectEvent` con ese evento y no a `onSelectDate`

#### Scenario: Tocar un día en un móvil
- **WHEN** a 390 px se toca un día con eventos
- **THEN** sale su lista y no se llama a `onSelectDate`

### Requirement: Color de ProgressBar
`ProgressBar` SHALL admitir `color`: marca por defecto, `success`, `warning` y `error`. SHALL ocupar el ancho de su caja también dentro de una fila flexible, como el pie de `MetricCard`.

#### Scenario: Presupuesto superado
- **WHEN** se pinta con `color="error"` en el pie de una `MetricCard`
- **THEN** la barra ocupa el ancho del pie en el color de error, en claro y en oscuro

### Requirement: Campos de FilterBar con su nombre
Cada campo de `FilterBar` SHALL anunciarse con su etiqueta, también cuando ya tiene un valor. «Limpiar todo» SHALL salir una sola vez. Las vistas, el buscador y los botones de la barra SHALL medir lo mismo de alto.

#### Scenario: Filtro con un valor
- **WHEN** un lector de pantalla llega al campo «Categorías» con «Comida» elegida
- **THEN** lee «Categorías» y «Comida»

#### Scenario: Con filtros aplicados
- **WHEN** la barra tiene `fields`, `activeFilters` y `onClear`
- **THEN** hay un solo «Limpiar todo»

### Requirement: El ancho justo en una columna
En una columna flexible, `StreamStatus` y `ButtonGroup` SHALL medir lo que su contenido. `TreeView` SHALL ocupar el ancho de su caja.

#### Scenario: Grupo de botones en una columna
- **WHEN** un `ButtonGroup` de dos botones va en una columna flexible de 800 px
- **THEN** mide lo que sus dos botones

#### Scenario: Árbol con nombres largos
- **WHEN** un `TreeView` está en una caja de 700 px y un nombre mide 500
- **THEN** el nombre se lee entero

### Requirement: Mensaje fijado en un panel
`StreamPinnedMessage` SHALL admitir `size`, con `md` por defecto, y `sm` con las letras del `ChatBox` pequeño.

#### Scenario: Junto al chat del panel
- **WHEN** se pinta con `size="sm"` sobre un `ChatBox` con `size="sm"`
- **THEN** los dos textos miden lo mismo

### Requirement: Menú del móvil que la app puede cerrar
Con `responsive`, `SidebarNav` SHALL admitir `menuOpen` y `onMenuOpenChange`. Un `CommandMenu` abierto desde ese menú SHALL enfocar su buscador, también con ratón o dedo.

#### Scenario: Buscar desde el menú
- **WHEN** a 390 px se abre el menú, se pulsa un botón de `featured` que abre un `CommandMenu`, se escribe y se elige una opción que pone `menuOpen` a falso
- **THEN** lo escrito llega al buscador y se cierran las dos capas

### Requirement: El valor de una celda select lo lleva la app
Una celda `select` de `Table` con `onChange` SHALL enseñar siempre el valor que recibe. Sin `onChange`, SHALL guardar el suyo.

#### Scenario: La app no acepta el cambio
- **WHEN** se elige otra opción y la app no cambia la fila
- **THEN** la celda sigue enseñando la de antes

### Requirement: TreeView en el idioma de Regula
Los nombres que `TreeView` da a sus controles SHALL ir en el idioma de `RegulaMessages`, sea cual sea el del navegador.

#### Scenario: Navegador en inglés
- **WHEN** el navegador está en inglés y Regula en español
- **THEN** el botón de una carpeta abierta se llama «Contraer»

### Requirement: El chat se para mientras se elige
Con `onSelect`, `ChatBox` SHALL dejar de mover sus mensajes con el ratón encima o con el foco del teclado dentro, y SHALL decir que está en pausa si hay otros nuevos. Un mensaje borrado SHALL irse al momento. Sin `onSelect`, SHALL seguir sin necesitar JavaScript.

#### Scenario: Llega un mensaje antes del clic
- **WHEN** el ratón está sobre un mensaje y llegan tres
- **THEN** el mensaje sigue en su sitio, se lee «Chat en pausa», y al salir el ratón aparecen los tres

### Requirement: Barra vacía con cero
`ProgressBar` SHALL no pintar relleno con `value={0}`. Por encima de 0, SHALL pintar al menos un 3 %.

#### Scenario: Nada gastado
- **WHEN** `value` es 0
- **THEN** la barra está vacía

### Requirement: El marcador no se sale de la gráfica
La burbuja de `marker` SHALL ir bajo su punto cuando no quepa por encima dentro de la gráfica.

#### Scenario: Marcador en el pico
- **WHEN** `marker` señala el valor más alto de un `LineChart`
- **THEN** su burbuja no tapa lo que hay sobre la gráfica

### Requirement: Detalle de un evento dentro del calendario
`CalendarView` SHALL admitir `detail` en las vistas de mes, semana y día. Con él, el calendario SHALL encogerse y enseñar el detalle a su derecha, dentro del mismo borde y sin tapar ningún día. Si el calendario mide menos de 896 px, el detalle SHALL abrirse en un `Modal`. Mientras está abierto SHALL ocupar el sitio de `aside`.

#### Scenario: Abrir un evento en el mes
- **WHEN** la app pasa `detail` a un `CalendarView` de 1200 px en la vista de mes
- **THEN** se ven los siete días de cada semana y, a su derecha, el detalle

#### Scenario: En un móvil
- **WHEN** la app pasa `detail` a un `CalendarView` de 358 px
- **THEN** el detalle se abre en una ventana con su botón de cerrar

### Requirement: Cerrar el detalle y volver al evento
Al abrirse `detail`, el foco SHALL ir a él. Escape SHALL llamar a `onCloseDetail`, y al cerrarse el foco SHALL volver al evento que lo abrió. En ancho SHALL NOT atrapar el foco. El evento cuyo `id` coincide con `selectedEvent` SHALL verse marcado y decirlo a un lector de pantalla.

#### Scenario: Escape
- **WHEN** alguien abre un evento con el teclado y pulsa Escape
- **THEN** se llama a `onCloseDetail` y el foco vuelve a ese evento

#### Scenario: Pasar a otro evento
- **WHEN** el detalle está abierto en ancho y se pulsa otro evento del mes
- **THEN** se llama a `onSelectEvent` con él, sin cerrar antes el primero

### Requirement: Añadir desde un día del calendario
Con `onAddEvent`, pulsar un día en la vista de mes SHALL abrir la lista de ese día en una tarjeta de 272 px, con un botón «Añadir» que llama a `onAddEvent` con la fecha. Las filas SHALL medir 28 px con ratón y 36 px con el dedo. En estrecho, el botón SHALL salir junto a la lista de debajo del mes.

#### Scenario: Un día con cuatro eventos
- **WHEN** se pulsa con ratón un día que tiene cuatro eventos
- **THEN** la tarjeta enseña los cuatro y mide menos de 200 px de alto

#### Scenario: Un día vacío
- **WHEN** se pulsa un día sin eventos y después «Añadir»
- **THEN** se llama a `onAddEvent` con esa fecha

### Requirement: La hora de un evento no se pierde
En las listas de un día de `CalendarView`, la hora SHALL ir delante del título. En la vista de mes, si el calendario se encoge por `detail`, la hora de cada evento SHALL bajar a una segunda línea y SHALL NOT desaparecer.

#### Scenario: Mes encogido
- **WHEN** se abre `detail` en un mes con un evento a las 10:00
- **THEN** «10:00» se sigue viendo dentro del evento

### Requirement: Detalle de un evento por piezas
`EventDetail` SHALL pintar un evento con las piezas que reciba: icono, título, hora, día, sitio, imagen, acciones y grupos. La hora SHALL ser el texto más grande y el día SHALL ir debajo; sin hora, el día SHALL ser el más grande. Una pieza que falta SHALL NOT dejar hueco. SHALL NOT tener una lista cerrada de tipos de evento.

#### Scenario: Una reunión
- **WHEN** se pinta con título, hora de 09:30 a 10:30 y día
- **THEN** la hora tiene la letra más grande del detalle

#### Scenario: Un cumpleaños
- **WHEN** se pinta solo con icono, título y día
- **THEN** no queda ningún hueco de más

### Requirement: Grupos del detalle de un evento
Los grupos de `EventDetail` SHALL separarse con espacio, mayor que el que hay dentro de cada grupo, y SHALL NOT llevar líneas. Cada uno SHALL tener un nombre para el lector de pantalla y SHALL admitir una etiqueta visible, que es opcional.

#### Scenario: Grupo sin etiqueta
- **WHEN** el grupo de archivos no lleva etiqueta
- **THEN** no se ve ningún título, y un lector de pantalla anuncia «Archivos»

### Requirement: Un archivo se enseña igual en todas partes
El paquete SHALL tener `FileAttachment`, con `name`, `detail`, `icon` y `href`. Sin `icon`, SHALL llevar un icono genérico en un recuadro. Con `href`, toda la fila SHALL ser un enlace. `Message`, `ActivityFeed`, `InlineCTA`, `Table` y `FileUpload` SHALL enseñar el archivo con las mismas medidas y los mismos colores.

#### Scenario: El mismo archivo en dos sitios
- **WHEN** una app enseña un archivo sin icono propio en un chat y en una lista de actividad
- **THEN** los dos llevan el mismo recuadro, el nombre y el peso

#### Scenario: Un nombre largo
- **WHEN** el nombre no cabe en su sitio
- **THEN** se corta con puntos suspensivos y la fila no se sale

### Requirement: La fila señalada de un menú se ve en los dos temas
En `CommandMenu`, `Dropdown` y `ContextMenu`, la fila señalada con el ratón o el teclado SHALL tener un fondo distinto del de su panel, en claro y en oscuro.

#### Scenario: Moverse con las flechas en oscuro
- **WHEN** alguien abre un menú en el tema oscuro y pulsa la flecha abajo
- **THEN** ve en qué fila está

### Requirement: El paso actual se distingue en los dos temas
En `ProgressSteps`, el texto del paso actual SHALL tener un color distinto del de los pasos hechos, en claro y en oscuro.

#### Scenario: Pasos sin marcador, en oscuro
- **WHEN** los pasos son solo texto con una línea y el tema es el oscuro
- **THEN** el título del actual destaca sobre el de los hechos

### Requirement: Los botones de un modal horizontal van a la derecha
En `Modal` con `layout="horizontal"`, las acciones SHALL ir a la derecha, también con `divider` y sin `footerStart`.

#### Scenario: Con líneas
- **WHEN** un modal horizontal lleva `divider`
- **THEN** sus botones acaban en el borde derecho del contenido

### Requirement: El título de un evento usa el alto que tiene
En las vistas de semana y de día, el título de un evento SHALL ocupar las líneas que quepan en su bloque antes de cortarse, y la hora SHALL seguir viéndose si cabe.

#### Scenario: Una hora y media en una columna estrecha
- **WHEN** el título no cabe en una línea y el bloque tiene sitio debajo
- **THEN** sigue en la línea siguiente

### Requirement: El buscador del menú lateral abre el de la app
`SidebarNav` SHALL admitir `onOpenSearch` y `searchShortcut`. Con `onOpenSearch`, el buscador SHALL ser un botón con aspecto de campo: lupa y texto a la izquierda, y el atajo a la derecha si se da. En `slim` SHALL ser una lupa con nombre. En el menú del móvil, pulsarlo SHALL cerrar el menú antes de abrir el buscador.

#### Scenario: Pulsarlo
- **WHEN** alguien pulsa el buscador de un menú con `onOpenSearch`
- **THEN** la app recibe el aviso y puede abrir `CommandMenu`

#### Scenario: Con un lector de pantalla
- **WHEN** el foco llega al buscador
- **THEN** oye un botón, y no un campo donde escribir

### Requirement: Un solo aspecto por componente
Añadir una opción a `MetricCard`, `Table`, `ColorPicker`, `FilterBar`, `Message`, `InlineCTA`, `SectionHeader` o `PageHeader` SHALL cambiar solo lo que esa opción pinta. No SHALL cambiar el tamaño del texto ni los márgenes del resto, ni perder lo escrito dentro.

#### Scenario: Pie en una métrica
- **WHEN** dos `MetricCard` van en la misma fila y solo una lleva `footer`
- **THEN** la cifra, la etiqueta y los márgenes miden lo mismo en las dos

#### Scenario: Un campo a medio escribir
- **WHEN** una celda de `Table` tiene un campo con texto y la app activa `selection`
- **THEN** el texto sigue ahí

#### Scenario: Primera reacción
- **WHEN** un `Message` con un campo escrito dentro recibe su primera reacción
- **THEN** el texto sigue ahí

### Requirement: ColorPicker sin tipo
`ColorPicker` sin `type` SHALL ser el panel de color sólido, sin pestañas ni opacidad.

#### Scenario: Una app que guarda el hex
- **WHEN** se pinta `ColorPicker` sin `type`
- **THEN** no hay barra de opacidad, y el hex que recibe la app es el color que se ve

### Requirement: Un campo de color sin cifras
Mientras un campo numérico de `ColorPicker` no tenga ninguna cifra, el color no SHALL cambiar.

#### Scenario: Escribir otra opacidad
- **WHEN** se borran las cifras de «100%» en la opacidad
- **THEN** el color sigue opaco

### Requirement: Guardar el primer color
Con `onAddSwatch`, `ColorPicker` SHALL enseñar «Añadir» aunque no haya colores guardados.

#### Scenario: Lista vacía
- **WHEN** se pinta con `type="solid"`, `swatches={[]}` y `onAddSwatch`
- **THEN** sale «Añadir», y al pulsarlo la app recibe el color

### Requirement: Mandos de imagen que se ven
Cada mando de la imagen de `ColorPicker` SHALL cambiar la vista previa en todo su recorrido.

#### Scenario: Temperatura fría
- **WHEN** se baja la temperatura por debajo de cero
- **THEN** la imagen se ve más fría

### Requirement: NumberInput entrega lo que enseña
El número que `NumberInput` da a la app SHALL estar entre `min` y `max` y SHALL ser el que se ve en el campo.

#### Scenario: Por encima del máximo
- **WHEN** con `min={1}`, `max={100}`, `step={5}` y valor 8 se escribe 900 y se sale del campo
- **THEN** el campo enseña 100 y la app recibe 100

#### Scenario: Importe con céntimos
- **WHEN** con `min={0}`, `max={150000}`, `step={0.01}` y valor 113791,93 se escribe 200000
- **THEN** el campo y la app tienen 150000

### Requirement: Escape no cambia las casillas de TreeView
En `TreeView` con casillas, Escape no SHALL marcar ni desmarcar nada.

#### Scenario: Tres marcadas
- **WHEN** hay tres casillas marcadas y se pulsa Escape
- **THEN** siguen las tres

### Requirement: Enter no elige lo desactivado
En `Select` con búsqueda, Enter SHALL elegir la primera opción que se pueda elegir. Si no hay ninguna, no SHALL elegir nada.

#### Scenario: Única coincidencia desactivada
- **WHEN** se escribe «mad», solo coincide «Madrid» y está desactivada
- **THEN** Enter no cambia el valor

### Requirement: MultiSelect conserva lo que no está en la lista
`MultiSelect` SHALL conservar los valores elegidos que no están en `options` al marcar o desmarcar otros.

#### Scenario: Opción que ya no existe
- **WHEN** el valor es `["Lugo"]`, «Lugo» no está en la lista y se marca «Madrid»
- **THEN** la app recibe «Lugo» y «Madrid»

### Requirement: Elegir todo con una búsqueda
Con una búsqueda escrita, «Elegir todo» de `MultiSelect` SHALL sumar a lo elegido solo las opciones que se ven y se pueden elegir.

#### Scenario: Buscar y elegir todo
- **WHEN** se escribe «mad», solo se ve «Madrid» y se elige todo
- **THEN** se añade «Madrid» y nada más

### Requirement: MultiSelect en cualquier formulario
`MultiSelect` SHALL admitir `form`, `aria-label` y opciones con `disabled`, que no se pueden elegir.

#### Scenario: Fuera de su formulario
- **WHEN** un `MultiSelect` con `form="alta"` y `name="equipo"` está fuera del formulario `alta` y se envía
- **THEN** el envío lleva lo elegido en `equipo`

#### Scenario: Opción desactivada
- **WHEN** se pulsa una opción con `disabled`
- **THEN** no se elige

### Requirement: La pausa acaba cuando desaparece lo que tenía el foco
Un aviso o un chat que se paran con el foco dentro SHALL seguir cuando el elemento con el foco desaparece.

#### Scenario: Reintentar
- **WHEN** se pulsa «Reintentar» en un aviso y este pasa a «Guardado» sin botones
- **THEN** el aviso se va solo a su tiempo

#### Scenario: Mensaje borrado
- **WHEN** en un `ChatBox` con `onSelect` se borra el mensaje que tenía el foco
- **THEN** el chat sigue enseñando los mensajes nuevos

### Requirement: La hora actual de CalendarView avanza
Sin `today`, la línea de la hora de `CalendarView` SHALL seguir al reloj y no SHALL dar errores de hidratación.

#### Scenario: Abierto toda la mañana
- **WHEN** se abre en vista de semana a las 10:00 y pasan tres horas
- **THEN** la línea dice las 13:00

#### Scenario: Cambia el minuto al cargar
- **WHEN** el servidor lo pinta a las 10:00:59 y el navegador lo activa a las 10:01:01
- **THEN** no hay errores de hidratación

### Requirement: Eventos fuera de las horas visibles
`CalendarView` no SHALL pintar ni dejar alcanzar con el teclado los eventos que quedan enteros fuera de `hours`.

#### Scenario: Cena fuera de horario
- **WHEN** se pinta con `hours={[8, 18]}` y un evento a las 20:00
- **THEN** Tab no llega a él y las horas no se mueven

### Requirement: Tanto por ciento de StreamGoal
`StreamGoal` SHALL enseñar el tanto por ciento exacto, redondeado hacia abajo.

#### Scenario: 29 de 100
- **WHEN** se pinta con 29 de 100
- **THEN** dice 29 %

### Requirement: Un chat largo no se frena
`ChatBox` sin `onSelect` SHALL pintar como mucho los 100 últimos mensajes.

#### Scenario: Directo de varias horas
- **WHEN** la app le pasa 5.000 mensajes
- **THEN** pinta los 100 últimos

### Requirement: Terminal escribe aunque la página se repinte
Con `typing`, `Terminal` SHALL avanzar al mismo ritmo aunque su padre se repinte.

#### Scenario: Un reloj al lado
- **WHEN** su padre se repinta cada 100 ms con las mismas líneas
- **THEN** acaba de escribir en el mismo tiempo que sin repintados

### Requirement: Una foto que falló se reintenta
Una foto o carátula que no cargó SHALL intentarse otra vez cuando la app cambia de imagen y vuelve a ella.

#### Scenario: Corte de red
- **WHEN** una carátula falla, pasa otra canción y vuelve la primera con la red bien
- **THEN** se ve la carátula

### Requirement: Repetir letra o tamaño en el editor
En `TextEditor`, elegir una letra o un tamaño SHALL aplicarlo a lo seleccionado, aunque sea el último que se eligió.

#### Scenario: Dos palabras a 24
- **WHEN** se pone 24 a una palabra, se selecciona otra y se elige 24
- **THEN** las dos miden 24

### Requirement: VideoPlayer al cambiar de vídeo
Al cambiar `src`, los mandos de `VideoPlayer` SHALL decir el estado del vídeo nuevo. Activar el sonido SHALL oírse aunque el volumen estuviera a cero.

#### Scenario: Siguiente vídeo
- **WHEN** suena un vídeo a 1,5x y la app cambia `src`
- **THEN** el botón dice «Reproducir», el tiempo es cero y la velocidad es 1x

#### Scenario: Volumen a cero
- **WHEN** se baja el volumen a cero y se pulsa «Activar sonido»
- **THEN** el vídeo se oye

### Requirement: Soltar fuera corta el arrastre
`Carousel` no SHALL mover la diapositiva si no hay un botón pulsado.

#### Scenario: Soltar por debajo
- **WHEN** se pulsa la diapositiva, se sale por abajo, se suelta y se vuelve
- **THEN** la diapositiva no se mueve

### Requirement: CodeSnippet siempre tiene una pestaña elegida
Si desaparece la pestaña elegida de `CodeSnippet`, SHALL quedar elegida la última y SHALL poder enfocarse. Inicio y Fin SHALL ir a la primera y a la última.

#### Scenario: De tres a dos
- **WHEN** está elegida la tercera y la app pasa dos
- **THEN** la segunda está elegida y Tab llega a ella

### Requirement: Enter de una composición de teclado
En `CommandMenu` y `TagInput`, el Enter que confirma una palabra en un teclado de composición no SHALL ejecutar la orden ni crear la etiqueta.

#### Scenario: Escribir en japonés
- **WHEN** se compone una palabra en el buscador de `CommandMenu` y se confirma con Enter
- **THEN** no se ejecuta nada y el menú sigue abierto

### Requirement: FieldGroup obligatorio
`FieldGroup` con `required` SHALL decir a un lector de pantalla que es obligatorio.

#### Scenario: Entrar en el grupo
- **WHEN** un lector de pantalla llega a un `FieldGroup` «Avisos» con `required`
- **THEN** lee «Avisos» y que es obligatorio

### Requirement: Textos de FilterBar
`labels` de `FilterBar` SHALL admitir todos los textos que trae, también los de `advanced`.

#### Scenario: App en inglés
- **WHEN** se pinta `variant="advanced"` con todos sus `labels` en inglés
- **THEN** no queda ningún texto en español

### Requirement: Buscador de FilterBar solo si se pide
`FilterBar` SHALL pintar el buscador solo con `search`, `searchValue` u `onSearchChange`, en todos sus tipos.

#### Scenario: Barra simple sin búsqueda
- **WHEN** se pinta `variant="simple"` sin ninguna de las tres
- **THEN** no hay buscador

### Requirement: Los mismos nombres para lo mismo
Una capa que se controla desde la app SHALL usar `open`; lo que se abre y se cierra en `Accordion`, `open`, `defaultOpen` y `onOpenChange`; el elemento de la página actual, `current`; las líneas, `divider`; y el cambio de valor en `Tag` e `ImageViewer`, `onChange`.

#### Scenario: Nombre antiguo
- **WHEN** una app escribe `isOpen` en `ColorPickerDropdown`
- **THEN** la compilación falla con un error de tipo

### Requirement: Tarjeta genérica
El paquete SHALL tener `Card`: una caja con fondo, borde, radio y relleno, sin comportamiento. SHALL admitir como hijos `CardImage`, `CardHeader`, `CardBody` y `CardFooter`, dos tamaños, el elemento raíz y los atributos nativos de este. Sin esas partes, su contenido SHALL llevar el relleno de la tarjeta. La prop `header` SHALL seguir funcionando, marcada como obsoleta, hasta la 2.0.

#### Scenario: Con cabecera
- **WHEN** se pone un `CardHeader` dentro, como hijo o en `header`
- **THEN** su línea llega de lado a lado de la tarjeta y el contenido conserva su relleno

#### Scenario: Tarjeta de un tablero
- **WHEN** se usa con `as="li"`, `size="sm"`, `draggable` y `tabIndex`
- **THEN** la raíz es un `<li>` con esos atributos y el radio de las piezas en fila

#### Scenario: Contenido largo
- **WHEN** el contenido lleva una palabra más ancha que la tarjeta
- **THEN** la palabra se parte y no se sale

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

### Requirement: JSDoc de las props en inglés
La descripción de cada prop y de cada campo de los tipos exportados SHALL ir en inglés en su JSDoc, y es la que dan `components.json` y el MCP.

#### Scenario: Una IA pide un componente
- **WHEN** se pide `Tabs` con `get_component`
- **THEN** todas sus descripciones vienen en inglés

### Requirement: Catálogo de textos en inglés
`@jotis-me/react` SHALL exportar `en`, un catálogo con todos los textos de `es` en inglés, para usarlo con `RegulaMessages`. SHALL formatear fechas y números con `en-GB`. Sin proveedor, los componentes SHALL seguir hablando en español, y una app que no usa `en` SHALL NOT descargarlo.

#### Scenario: App en inglés
- **WHEN** una app envuelve su raíz en `<RegulaMessages messages={en}>` y pinta un `Modal`
- **THEN** el botón de cerrar se llama «Close»

#### Scenario: Plural en inglés
- **WHEN** `en.pollVotes(1)` y `en.pollVotes(3)`
- **THEN** devuelven «1 vote» y «3 votes»

#### Scenario: Texto nuevo sin inglés
- **WHEN** alguien añade un texto a `es` y no a `en`
- **THEN** la comprobación de tipos falla

### Requirement: Cifras del directo en otro idioma
Los componentes de Stream que escriben cifras o importes SHALL admitir `locale` y SHALL escribirlos con su formato. Sin `locale`, SHALL usar el del `RegulaMessages` más cercano y, si no hay, `es-ES`, sea cual sea el idioma del navegador o del servidor. Una cifra dentro de una frase SHALL llevar el mismo formato que las demás.

#### Scenario: Raid en inglés
- **WHEN** se pinta `StreamAlert` con un raid de 1284 personas y `locale="en-GB"`
- **THEN** se lee «1,284»

#### Scenario: Sin idioma
- **WHEN** se pinta el mismo sin `locale` en un navegador en inglés
- **THEN** se lee «1.284»

#### Scenario: Cifra dentro de una frase
- **WHEN** se pinta `StreamGoal` con 1000 por conseguir dentro de un `RegulaMessages` con el catálogo `en`
- **THEN** la frase sale entera en inglés y la cifra se escribe «1,000»

### Requirement: Ningún texto fuera del proveedor
Un test SHALL fallar si un componente escribe un texto propio que no sale del proveedor. Las frases de los eventos de `StreamAlert` y `StreamEvents` SHALL seguir en su propio catálogo, que se pasa con `labels`.

#### Scenario: Componente nuevo con un texto fijo
- **WHEN** alguien añade un componente que toma un texto del catálogo `es` sin pasar por el proveedor
- **THEN** los tests fallan y nombran el componente

#### Scenario: Eventos en inglés
- **WHEN** se pinta `StreamEvents` con `labels={streamEventsEn}` dentro de un `RegulaMessages` con el catálogo `en`
- **THEN** su título, sus frases y sus cifras salen en inglés

### Requirement: Ancho propio en una columna centrada
Ningún componente SHALL quedarse sin ancho porque su padre no lo estire. Los que se adaptan a su propio ancho SHALL ocupar todo el disponible, salvo que `className` diga otro.

#### Scenario: Pie en una columna centrada
- **WHEN** se pinta `Footer` en un padre de 800 px con `flex flex-col items-center`
- **THEN** mide 800 px de ancho

#### Scenario: Ancho pedido
- **WHEN** se pinta `BlogPostCard` con `className="w-80"` en ese padre
- **THEN** mide 320 px

### Requirement: Pie sin raya suelta
`Footer` SHALL NOT pintar la franja de abajo, ni su raya, si no tiene nada que poner en ella.

#### Scenario: Sin derechos ni enlaces legales
- **WHEN** se pinta `Footer` con `variant="centered"` y sin `copyright`, `legal` ni `social`
- **THEN** no hay raya ni hueco debajo de los enlaces

### Requirement: Captura en el marco de navegador
`BrowserFrame` SHALL admitir una captura con `src`, `srcDark`, `alt` y `loading`, como los demás marcos. SHALL enseñarla a todo el ancho y sin deformarla.

#### Scenario: Una captura para cada tema
- **WHEN** un `BrowserFrame` lleva `src` y `srcDark` y la página está en oscuro
- **THEN** se ve la oscura, con su proporción

#### Scenario: Con un alto fijo
- **WHEN** además lleva `height` y la captura es más alta
- **THEN** se ve desde arriba y se recorta por abajo

### Requirement: Marco de navegador sin dirección
`BrowserFrame` sin `url` SHALL enseñar la barra vacía y no SHALL inventar una dirección.

#### Scenario: Muestra inventada
- **WHEN** se pinta `BrowserFrame` sin `url`
- **THEN** la barra no lleva texto ni candado

### Requirement: Colores de un texto largo
`prose` SHALL leer de variables el color del texto, los títulos, la negrita, los enlaces, los puntos y los números de una lista, las citas, el código y los separadores. Sin ponerlas, SHALL verse como antes, en claro y en oscuro. SHALL poder cambiarse para toda la app o para un solo texto.

#### Scenario: Puntos y números de la marca
- **WHEN** una app pone `--prose-bullets` y `--prose-counters` con `var(--text-brand-tertiary)`
- **THEN** los puntos y los números de las listas salen en ese color, y el texto no cambia

#### Scenario: Un solo artículo
- **WHEN** solo un elemento con `prose` pone `--prose-headings`
- **THEN** los títulos de los demás textos siguen igual

### Requirement: La manita en lo que se pulsa
`@jotis-me/react/styles.css` SHALL poner el cursor de la mano en los botones y en los títulos de un desplegable nativo, de Regula o de la app. Un botón desactivado MUST NOT llevarla por esta regla, y una clase `cursor-*` SHALL ganar.

#### Scenario: Botón propio de la app
- **WHEN** el ratón pasa por un `<button>` que ha escrito la app, sin clases
- **THEN** sale la mano

#### Scenario: Botón desactivado
- **WHEN** ese botón lleva `disabled`
- **THEN** no sale la mano

### Requirement: Partes de una tarjeta
Cada parte de `Card` SHALL tomar su relleno lateral de la tarjeta, también sin JavaScript y en una página de Astro. `CardImage` SHALL ir de borde a borde y seguir las esquinas de la tarjeta. `CardFooter` SHALL quedar abajo. Las líneas de `CardHeader` y de `CardFooter` SHALL poder quitarse.

#### Scenario: Tarjeta pequeña
- **WHEN** una `Card` con `size="sm"` lleva cabecera, contenido y pie
- **THEN** los tres empiezan a la misma distancia del borde

#### Scenario: Tarjetas en fila
- **WHEN** dos tarjetas de una fila tienen textos de distinto largo
- **THEN** sus pies quedan a la misma altura

#### Scenario: Imagen arriba
- **WHEN** `CardImage` es la primera parte
- **THEN** la imagen llega a los bordes, con las esquinas de arriba de la tarjeta

#### Scenario: Menú de la tarjeta
- **WHEN** `CardHeader` lleva un `Dropdown` en `menu`
- **THEN** sale arriba a la derecha, y su panel no queda cortado por la tarjeta

### Requirement: Pie de sección y pie de tarjeta
El pie de una tarjeta SHALL ser `CardFooter`. La prop `card` de `SectionFooter` SHALL seguir funcionando, marcada como obsoleta, hasta la 2.0.

#### Scenario: App que ya la usa
- **WHEN** una app tiene `<SectionFooter card />`
- **THEN** se ve igual que antes, y el editor dice que use `CardFooter`

### Requirement: Cabecera de sección para portadas
`SectionHeader` SHALL ofrecer el tamaño `lg`, con el título en la letra de titulares. Los tamaños `sm` y `md` SHALL verse como antes.

#### Scenario: Sección de una portada
- **WHEN** se pinta `SectionHeader` con `size="lg"`
- **THEN** el título va en `display-sm` con la letra de titulares
