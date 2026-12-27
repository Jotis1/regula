# component-library Specification

## Purpose
Da a las apps de la suite los componentes de la guía de diseño ya construidos en React, con la API, los estados y las reglas de sus fichas, para usarlos igual en Next.js y en Astro sin rediseñarlos en cada proyecto.

## Requirements

### Requirement: Catálogo completo de componentes
La librería SHALL exportar cada componente del catálogo del sistema, con su tipo de props, y el catálogo SHALL ser el mismo en el paquete, en la web y en el artefacto generado. El catálogo parte de los 74 componentes de la guía original y crece con cada cambio que añade uno.

#### Scenario: Exportaciones
- **WHEN** se lista lo que exporta el punto de entrada del paquete
- **THEN** aparecen, como mínimo, Accordion, ActivityFeed, ActivityGauge, Alert, AppIcon, AppStoreBadge, Avatar, AvatarGroup, AvatarLabel, AvatarProfilePhoto, BackgroundOverlay, BackgroundPattern, Badge, BadgeGroup, Banner, BarChart, BlogPostCard, Breadcrumbs, BrowserFrame, Button, ButtonGroup, ButtonUtility, CalendarView, CardHeader, Carousel, ChartLegend, ChartMarker, CheckIcon, CheckItem, Checkbox, CloseButton, CodeSnippet, ColorPicker, ColorPickerDropdown, CommandMenu, CompareSlider, ContentDivider, ContextMenu, CopyTooltip, CreditCard, DatePicker, Disclosure, Dropdown, EmptyState, ExampleCard, FeaturedIcon, FileUpload, FilterBar, FilterMenu, FilterPanel, Footer, HeaderNav, HelpIcon, IconTile, InlineCTA, Input, JobPostCard, Kbd, LaptopMockup, LineChart, LinkCard, MarketingNav, Message, MessageInput, MetricCard, Modal, MultiSelect, Notification, NumberInput, PageHeader, Pager, Pagination, PaginationDots, PhoneMockup, PieChart, PricingCard, ProgressBar, ProgressCircle, ProgressSteps, RadarChart, Radio, RadioGroup, Rating, RatingBadge, ScaledPreview, ScreenMockup, SectionFooter, SectionHeader, SectionLabel, Select, SidebarNav, Skeleton, Slideout, Slider, SocialButton, SocialButtonGroup, Spinner, Spotlight, SubscribeCard, Table, Tabs, Tag, TagInput, TeamMemberCard, Testimonial, TextEditor, Textarea, Toggle, TokenSwatch, Tooltip, TransparencyGrid, TreeView, VerificationCodeInput y VideoPlayer, y los de Stream: CamFrame, ChannelBanner, ChannelPanel, ChatBadge, ChatBox, NowPlaying, StreamAlert, StreamCounter, StreamCountdown, StreamEvents, StreamGoal, StreamMeter, StreamPinnedMessage, StreamPoll, StreamScene y StreamStatus, todos con sus tipos de props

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
La librería SHALL funcionar en Next.js con App Router: los componentes sin estado SHALL poder renderizarse como Server Components y los interactivos SHALL declararse como componentes de cliente, sin errores de hidratación.

#### Scenario: Server Component
- **WHEN** una página de servidor de Next.js importa y pinta `Badge` y `PageHeader`
- **THEN** la página compila y se renderiza sin marcarla como cliente ni enviar JavaScript de esos componentes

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
- **WHEN** se pinta `StreamAlert` con `state="enter"` y `prefers-reduced-motion: reduce`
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
Un `Input` con `type="password"` SHALL incluir un botón para mostrar u ocultar lo escrito. El botón SHALL tener un nombre accesible que diga qué hace en cada momento y SHALL dejar el foco en el botón.

#### Scenario: Mostrar la contraseña
- **WHEN** el usuario escribe en un campo de contraseña y pulsa el botón «Mostrar contraseña»
- **THEN** el texto se ve en claro, el botón pasa a llamarse «Ocultar contraseña» con `aria-pressed="true"` y el texto escrito no se pierde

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
`ScaledPreview` SHALL pintar su contenido a un ancho real dado y encogerlo para que quepa en una caja de ancho y alto dados, sin desbordarla. Con una escala explícita SHALL usar esa; sin ella, la mayor que cabe sin pasar de 1: encoge, no amplía.

#### Scenario: Cabe sin escala dada
- **WHEN** un `ScaledPreview` con ancho real de 1920 y caja de 360×202 pinta una escena
- **THEN** la caja mide 360×202, el contenido se encoge a 0,1875 y nada sale de la caja

#### Scenario: No amplía
- **WHEN** un `ScaledPreview` de ancho real 200 se pinta en una caja de 360×100
- **THEN** el contenido se pinta a escala 1, sin ampliarlo

#### Scenario: Escala dada
- **WHEN** se le pasa `scale={0.5}` con ancho real de 400 y caja de 300×120
- **THEN** el contenido se pinta a 400 de ancho encogido a la mitad y lo que no cabe queda recortado por la caja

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
- **WHEN** se pinta un `Pager` con `next={{ href: "/b/", label: "Button group" }}` y sin `prev`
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
Por debajo del ancho de escritorio, `HeaderNav` SHALL sustituir las secciones por un botón de menú que abre un panel a pantalla completa con buscador opcional, la navegación (las secciones con subsecciones se despliegan), los enlaces de pie y la cuenta. El panel SHALL atrapar el foco y cerrarse con Escape, devolviendo el foco al botón.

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
- **WHEN** se pinta un `Tabs` con `orientation="vertical"` y `type="line"` y se pulsa ↓ sobre la primera pestaña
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
`SectionLabel` SHALL pintar el título de una sección con texto de apoyo opcional, en `sm` y `md`. Con `required` SHALL añadir una marca de obligatorio que los lectores de pantalla anuncien como texto; con `help` SHALL añadir un `HelpIcon` con ese texto; y con `actions` SHALL pintar debajo sus acciones.

#### Scenario: Obligatorio con ayuda
- **WHEN** se pinta `SectionLabel` con `title="Equipo"`, `required` y `help="Quién puede ver el proyecto"`
- **THEN** el título lleva un asterisco de color de marca con un texto para lectores que dice que es obligatorio, y un botón de ayuda que abre ese texto en un tooltip

#### Scenario: Nivel de encabezado
- **WHEN** se pinta `SectionLabel` con `as="h2"`
- **THEN** el título es un `h2`; sin `as`, es un `h3`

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
- **WHEN** se pinta `AvatarGroup` con `onAdd` y `addLabel="Invitar"`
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
- **WHEN** se pinta `SocialButton` con `provider="google"` y `theme="gray"`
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
`Select` SHALL ofrecer el tipo con búsqueda (el campo filtra mientras se escribe) y el tipo con etiquetas. `RadioGroup` SHALL ofrecer los tipos con icono simple, avatar e icono de pago, además de los que ya tiene.

#### Scenario: Select con búsqueda
- **WHEN** el usuario escribe «mad» en un `Select` con `searchable`
- **THEN** la lista solo enseña las opciones que contienen «mad» y Enter elige la marcada

### Requirement: Variantes de progreso y slider
`ProgressBar` SHALL ofrecer la etiqueta flotante encima y debajo. `Slider` SHALL ofrecer el rango con dos mandos, la etiqueta debajo y la flotante encima con tooltip, manejable con el teclado en los dos mandos. Con la etiqueta debajo, `Slider` SHALL reservar solo el alto que esta ocupa.

#### Scenario: Rango
- **WHEN** el usuario mueve con las flechas el mando izquierdo de un `Slider` con `range`
- **THEN** cambia solo el mínimo, que nunca pasa del máximo, y cada mando tiene su nombre accesible

#### Scenario: Etiqueta debajo
- **WHEN** se pinta un `Slider` con `label="bottom"`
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
`ActivityFeed` SHALL ofrecer los divisores línea, divisor, conector y ninguno, el tipo de mensajes y los elementos de apoyo de etiquetas, archivo y texto. `Notification` SHALL ofrecer los tipos con imagen, con avatar y con indicador de progreso, además de los de icono.

#### Scenario: Notificación con progreso
- **WHEN** se pinta `Notification` con `progress={40}`
- **THEN** lleva debajo del texto una barra de progreso al 40 % anunciada como tal

### Requirement: Variantes de navegación
`SidebarNav` SHALL ofrecer los tipos simple, dos niveles, estrecho, secciones con divisores y secciones con subtítulos, con submenús desplegables, las tarjetas destacadas del Figma y la tarjeta de cuenta abierta y cerrada. `Breadcrumbs` SHALL ofrecer el divisor chevron y barra, y los tipos texto, texto con línea, botón y desplegables de cuenta. `Pagination` SHALL ofrecer los diez tipos del Figma en forma cuadrada y circular.

#### Scenario: Barra estrecha
- **WHEN** se pinta `SidebarNav` con `type="slim"`
- **THEN** solo enseña iconos, cada uno con su nombre en un tooltip, y el submenú se abre en un segundo panel

#### Scenario: Paginación de tarjeta
- **WHEN** se pinta `Pagination` con `type="card-minimal"` y `align="right"`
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
`SectionHeader` SHALL ofrecer pestañas debajo y los tipos con botones, con búsqueda y con grupo de botones. `TreeView` SHALL ofrecer los tamaños `sm` y `md` y el tipo avanzado con conectores.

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
- **WHEN** se pinta `CreditCard` con `theme="gradient-strip-vertical"`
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

### Requirement: Navegación y pie de marketing
`MarketingNav` SHALL pintar la cabecera de una web de marketing con menús desplegables (diez tipos) o a todo el ancho (diez tipos), con menú móvil y submenús. `Footer` SHALL pintar los veinte tipos del Figma en los temas default y marca. Los dos SHALL adaptarse a móvil como sus variantes del Figma.

#### Scenario: Menú a todo el ancho
- **WHEN** el usuario abre con el teclado un menú de `MarketingNav` con `menu="full-width"`
- **THEN** el panel ocupa el ancho de la página, el foco entra en él y Escape lo cierra devolviendo el foco al disparador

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
- **WHEN** se pinta `PricingCard` con `type="badge"`, un precio y una lista de ventajas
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
- **WHEN** se pinta `SidebarNav` con `type="slim"` y `disclosure="native"`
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
- **WHEN** se pinta `Tabs` en vertical con `type="line"`, tres elementos con `href` de ancla y el segundo como actual
- **THEN** es una `<nav>` con nombre y tres enlaces, el segundo con `aria-current="location"` y la raya de 2 px a su izquierda, y no hay ningún elemento con `role="tab"`

#### Scenario: Sin href
- **WHEN** se pinta `Tabs` sin `href` en sus elementos
- **THEN** el HTML es el mismo que antes de este cambio

#### Scenario: Enlaces en vertical y en móvil
- **WHEN** se pinta en vertical a 390 px un `Tabs` con `href` en todos sus elementos
- **THEN** sigue siendo la lista de enlaces, sin pasar al desplegable de las pestañas verticales

### Requirement: Carrusel en tira
`Carousel` SHALL admitir `type="strip"`, que enseña las diapositivas en una fila que se desplaza en horizontal, se detiene en cada una y deja ver parte de la siguiente, sin flechas y sin JavaScript para desplazarse.

#### Scenario: Deslizar
- **WHEN** a 390 px se pinta un `Carousel` con `type="strip"` y seis diapositivas, con el JavaScript desactivado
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
- **THEN** se ven las muestras `#171717` y `#fafafa` con sus valores, cada una con un filo que se distingue de su propio color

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
- **WHEN** se pinta `StreamPoll` con `variant="poll"`, «Sí» a 12 votos, «Ni loco» a 30 y `seconds={42}`
- **THEN** enseña «Encuesta», «Quedan 0:42», «Sí» con 29 % y «Ni loco» con 71 %

#### Scenario: Predicción bloqueada
- **WHEN** se pinta `StreamPoll` con `variant="prediction"` y `state="locked"`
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
Cada mensaje seleccionable de un `ChatBox` SHALL decir qué hace: con ratón, al pasar por encima o con el foco, una marca con la chincheta y «Destacar»; en táctil, la chincheta siempre; y el elegido, siempre, con «Destacado». Su nombre accesible SHALL empezar por la acción y decir de quién es el mensaje. Los textos SHALL poder cambiarse con `labels`.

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
La librería SHALL exportar `RegulaMessages`, que recibe un catálogo entero o una parte (`MessagesOverride`) y lo aplica a los componentes de cliente que tiene debajo, sobre el catálogo `es`. Sin proveedor, los componentes SHALL hablar en español. Las fechas y los números que escriben los componentes de cliente SHALL seguir el `locale` del catálogo.

#### Scenario: Otro idioma para toda la app
- **WHEN** una app envuelve su raíz en `<RegulaMessages messages={{ close: "Close" }}>` y pinta un `Modal`
- **THEN** el botón de cerrar del modal se llama «Close»

#### Scenario: Fechas en el idioma del catálogo
- **WHEN** se pinta un `CalendarView` dentro de `<RegulaMessages messages={{ locale: "en-GB" }}>`
- **THEN** el mes se escribe en inglés

#### Scenario: Tamaño de archivo en el idioma del catálogo
- **WHEN** se pinta un `FileUpload` con un archivo de 1.536 bytes dentro de `<RegulaMessages messages={{ locale: "en-GB" }}>`
- **THEN** el tamaño se escribe `1.5 KB` y no `1,5 KB`

### Requirement: Textos de cada componente sustituibles
Todo texto propio de un componente SHALL poder cambiarse en él, con su prop suelta o con `labels`, y lo que llegue por ahí SHALL mandar sobre el proveedor y sobre el catálogo `es`. En un Server Component, que no ve el proveedor, esa SHALL ser la forma de cambiar sus textos.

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
`BarChart` y `LineChart` SHALL usar una escala que incluye el cero y baja de él si hay negativos, con marcas redondas que no se repiten. `RadarChart` con `max` a cero o menos SHALL usar la misma escala que sin `max`. Un dato que no es un número SHALL contar y escribirse como cero. `LineChart`, `BarChart` y `RadarChart` SHALL mantener el texto a 12 px o más en cualquier ancho una vez activas y SHALL saltarse etiquetas del eje horizontal antes que solaparlas.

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
- **THEN** el ancho del botón crece de forma continua hasta el definitivo y el botón queda desactivado desde el primer momento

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
- **WHEN** se pinta un raid de 1.284 con `state="enter"` y movimiento reducido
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
- **WHEN** se pinta `StreamScene` con `variant="brb"`, un `ChatBox` al lado y tres datos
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
