# @jotis-me/react

## 1.0.0-beta.2

2027-01-01

### Minor Changes

- 9584f5f: Las tarjetas se montan por piezas: imagen, cabecera, contenido y pie.
  
  - `Card`: se compone con piezas: `CardImage`, `CardHeader`, `CardBody` y `CardFooter`. Cada una toma el relleno de la tarjeta, en los dos tamaños. Una tarjeta sin piezas se ve igual.
  - `CardImage`: una imagen de borde a borde, con las esquinas de la tarjeta.
  - `CardBody`: el contenido, cuando hay otras piezas.
  - `CardFooter`: el pie, siempre abajo, con algo a la izquierda y las acciones a la derecha.
  - `CardHeader`: `divider={false}` quita la línea.
  - **Obsoletas hasta la 2.0:** la prop `header` de `Card` (pon `CardHeader` dentro) y la prop `card` de `SectionFooter` (usa `CardFooter`). Siguen funcionando.
  
  **English**
  
  Cards are built from parts: image, header, content and footer.
  
  - `Card`: it is made of parts: `CardImage`, `CardHeader`, `CardBody` and `CardFooter`. Each one takes the padding of the card, in both sizes. A card without parts looks the same.
  - `CardImage`: an image from side to side, with the corners of the card.
  - `CardBody`: the content, when there are other parts.
  - `CardFooter`: the footer, always at the bottom, with something on the left and the actions on the right.
  - `CardHeader`: `divider={false}` removes the line.
  - **Deprecated until 2.0:** the `header` prop of `Card` (put `CardHeader` inside) and the `card` prop of `SectionFooter` (use `CardFooter`). They still work.

### Patch Changes

- @jotis-me/tokens@1.0.0-beta.2

## 1.0.0-beta.1

2027-01-01

### Major Changes

- 0cde9e8: **Cambio que rompe:** `BrowserFrame` sin `url` deja la barra vacía, en vez de poner «jotis.me». Si contabas con esa dirección, pásala: `url="jotis.me"`.
  
  **English**
  
  **Breaking change:** `BrowserFrame` without `url` leaves the bar empty, instead of showing "jotis.me". If you relied on that address, pass it: `url="jotis.me"`.
- 7cf7a6c: **Cambio que rompe:** todos los valores de Regula se cambian desde la hoja de estilos de tu app. Una variable como `--radius-lg` o `--text-sm` en tu `:root`, que antes no hacía nada, ahora se aplica: quítala si no la quieres. Y si lees por tu cuenta el texto que devuelve `brandCss`, ahora trae las once variables `--brand-*` y no los tokens.
  
  - Letras, tamaños, radios, sombras, desenfoques y anchos: cada clase lee su variable. El bloque con todos los valores está en la [guía de instalación](https://regula.jotis.me/start/install/).
  - `--brand-50` a `--brand-950` y `--gray-50` a `--gray-950`: los tokens de marca y de gris salen de ellas, en claro y en oscuro. Admiten los colores de Tailwind: `--brand-600: var(--color-blue-600)`.
  - La paleta de Tailwind vuelve a existir. Una clase como `bg-blue-600` pinta, pero no cambia en oscuro: usa los tokens.
  - `brandCss`: devuelve solo las once variables. Se usa igual.
  - `prose`: los colores de un texto largo se cambian con `--prose-bullets`, `--prose-counters`, `--prose-links` y otras siete.
  - Botones: todos llevan el cursor de la mano, también los que escribe la app, salvo los desactivados.
  
  **English**
  
  **Breaking change:** every value of Regula is changed from your app's style sheet. A variable such as `--radius-lg` or `--text-sm` in your `:root`, which did nothing before, now applies: remove it if you do not want it. And if you read the text `brandCss` returns on your own, it now has the eleven `--brand-*` variables and not the tokens.
  
  - Typefaces, sizes, radii, shadows, blurs and widths: each class reads its variable. The block with every value is in the [install guide](https://regula.jotis.me/start/install/).
  - `--brand-50` to `--brand-950` and `--gray-50` to `--gray-950`: the brand and gray tokens come from them, in light and in dark. They take Tailwind's colors: `--brand-600: var(--color-blue-600)`.
  - Tailwind's palette exists again. A class such as `bg-blue-600` paints, but does not change in dark: use the tokens.
  - `brandCss`: returns only the eleven variables. It is used the same way.
  - `prose`: the colors of a long text are changed with `--prose-bullets`, `--prose-counters`, `--prose-links` and seven more.
  - Buttons: all of them have the hand cursor, also the ones the app writes, except the disabled ones.

### Minor Changes

- 0cde9e8: `BrowserFrame` admite capturas, y ningún componente se queda sin ancho en una columna centrada.
  
  - `BrowserFrame`: `src`, `srcDark`, `alt` y `loading`, como los demás marcos. La captura ocupa todo el ancho y conserva su proporción; con `height`, se ve desde arriba y se recorta por abajo.
  - `Accordion`, `BarChart`, `BlogPostCard`, `BrowserFrame`, `Footer`, `HeaderNav`, `JobPostCard`, `LineChart`, `SubscribeCard`, `TeamMemberCard` y `Testimonial`: ocupan todo el ancho que tienen, también dentro de un padre con `items-center` o de una fila. Algunos se quedaban en 0 px. Con `className="w-80"` miden eso. Si les pones margen a los lados, añade `w-auto` o pásalo a su padre.
  - `Footer`: sin nada que poner en la franja de abajo, ya no salen ni la franja ni su raya.
  
  **English**
  
  `BrowserFrame` accepts screenshots, and no component is left without a width in a centred column.
  
  - `BrowserFrame`: `src`, `srcDark`, `alt` and `loading`, like the other frames. The screenshot takes the whole width and keeps its proportions; with `height`, it is seen from the top and cut at the bottom.
  - `Accordion`, `BarChart`, `BlogPostCard`, `BrowserFrame`, `Footer`, `HeaderNav`, `JobPostCard`, `LineChart`, `SubscribeCard`, `TeamMemberCard` and `Testimonial`: they take all the width they have, also inside a parent with `items-center` or in a row. Some were left at 0 px. With `className="w-80"` they measure that. If you give them side margins, add `w-auto` or move the margin to their parent.
  - `Footer`: with nothing for the bottom, neither the bottom nor its line shows any more.
- bdfba7e: `SectionHeader` tiene el tamaño `lg`, para las secciones de una portada.
  
  - Con `size="lg"`, el título va en Bricolage, en `display-sm` (`display-xs` si hay poco ancho), y la descripción en `text-lg`. Los tamaños `sm` y `md` no cambian.
  - La línea de abajo sigue saliendo. En una portada suele sobrar: quítala con `divider={false}`.
  
  **English**
  
  `SectionHeader` has the `lg` size, for the sections of a home page.
  
  - With `size="lg"`, the title is in Bricolage, in `display-sm` (`display-xs` in a narrow place), and the description in `text-lg`. The `sm` and `md` sizes do not change.
  - The line at the bottom is still there. On a home page it is usually not needed: remove it with `divider={false}`.

### Patch Changes

- Updated dependencies [7cf7a6c]
  - @jotis-me/tokens@1.0.0-beta.1

## 1.0.0-beta.0

2026-12-31

### Major Changes

- 3035590: **Cambio que rompe:** ninguno respecto a la 0.31.0. Es la primera beta de la 1.0, y si vienes de esa versión no tienes que cambiar tu código.
  
  - Se instala con `bun add --exact @jotis-me/react@beta`. Sin `@beta` sigues recibiendo la última estable.
  - Desde ahora, lo que se vaya a quitar se marca antes con `@deprecated` y con lo que lo sustituye.
  
  **English**
  
  **Breaking change:** none compared with 0.31.0. This is the first beta of 1.0, and if you come from that version you do not have to change your code.
  
  - You install it with `bun add --exact @jotis-me/react@beta`. Without `@beta` you keep getting the latest stable version.
  - From now on, what is going to be removed is marked first with `@deprecated` and with what replaces it.

### Patch Changes

- Updated dependencies [3035590]
  - @jotis-me/tokens@1.0.0-beta.0

## 0.31.0

2026-12-31

### Minor Changes

- 390f602: Los textos de los componentes, también en inglés: `<RegulaMessages messages={en}>`. Los de los eventos de un directo van aparte, en `streamEventsEn`: `<StreamAlert labels={streamEventsEn} />`.
  
  **English**
  
  The texts of the components, in English too: `<RegulaMessages messages={en}>`. Those of the events of a live stream are separate, in `streamEventsEn`: `<StreamAlert labels={streamEventsEn} />`.
- 6a99348: `PageHeader` acepta `labels={{ breadcrumbs }}` para traducir el nombre de sus migas de pan, que solo se oye con un lector de pantalla.
  
  **English**
  
  `PageHeader` takes `labels={{ breadcrumbs }}` to translate the name of its breadcrumbs, which is only heard with a screen reader.
- 7c527f3: `StreamAlert`, `StreamEvents`, `StreamGoal`, `StreamPoll`, `StreamStatus` y `ChatBox` aceptan `locale`: con `locale="en-GB"`, sus cifras salen como «1,284» y «€20.00». Sin `locale` siguen en español.
  
  **English**
  
  `StreamAlert`, `StreamEvents`, `StreamGoal`, `StreamPoll`, `StreamStatus` and `ChatBox` take `locale`: with `locale="en-GB"`, their figures come out as "1,284" and "€20.00". Without `locale` they stay in Spanish.
- a66f78c: **Todos los componentes siguen el idioma de `RegulaMessages`**, también los que pinta un Server Component de Next. Antes, 42 se quedaban en español: `Alert`, `Spinner`, `SocialButton`, `Breadcrumbs`, `Message`, los del directo... Si tu app ya usa `RegulaMessages`, sus textos pasan ahora a ese idioma, y puedes quitar los `labels` que solo los traducían.
  
  Las cifras de los componentes del directo toman el `locale` del catálogo si no les pasas otro.
  
  Una app en español no cambia, y `labels` sigue mandando sobre el proveedor. Las frases de los eventos de `StreamAlert` y `StreamEvents` se siguen pasando con `labels={streamEventsEn}`.
  
  **English**
  
  **All the components follow the language of `RegulaMessages`**, also the ones that a Next Server Component renders. Until now, 42 stayed in Spanish: `Alert`, `Spinner`, `SocialButton`, `Breadcrumbs`, `Message`, the live stream ones... If your app already uses `RegulaMessages`, their texts now change to that language, and you can remove the `labels` that only translated them.
  
  The figures of the live stream components take the `locale` of the catalogue if you do not pass another one.
  
  An app in Spanish does not change, and `labels` still wins over the provider. The sentences of the events of `StreamAlert` and `StreamEvents` are still passed with `labels={streamEventsEn}`.

### Patch Changes

- 173732e: `CodeSnippet`: una línea larga ya no asoma a la derecha del botón de copiar. El difuminado llega hasta el borde.
  
  **English**
  
  `CodeSnippet`: a long line no longer shows to the right of the copy button. The fade reaches the edge.
- 8e4b762: La descripción de cada componente que enseña el editor está en inglés, como ya lo estaban las de sus props.
  
  **English**
  
  The description of each component that the editor shows is in English, as those of its props already were.
- f4cc266: `StreamGoal`: con poco ancho, la cifra baja debajo del título. Antes le quitaba el sitio y el título se partía letra a letra.
  
  **English**
  
  `StreamGoal`: with little width, the figure goes below the title. Until now it took its room, and the title broke letter by letter.
- Updated dependencies [8e4b762]
  - @jotis-me/tokens@0.31.0

## 0.30.0

2026-12-30

### Minor Changes

- 91c2109: **Cambio que rompe:** las props y sus valores dicen lo que son, y lo mismo se llama igual en todos los componentes. Si TypeScript te avisa, busca aquí el nombre nuevo.
  
  - **De `type` a `variant`**, porque es el aspecto: `BackgroundOverlay`, `Badge`, `BadgeGroup`, `BlogPostCard`, `Breadcrumbs`, `Carousel`, `ChartMarker` (y `marker` en las gráficas), `CheckIcon`, `CheckItem`, `FilterBar`, `Footer`, `HeaderNav`, `JobPostCard`, `Pagination`, `PricingCard`, `ProgressSteps`, `SidebarNav`, `SubscribeCard`, `Tabs`, `TeamMemberCard`, `Testimonial` y `TreeView`.
  - **De `variant` a `type`**, porque es qué cosa es: `StreamPoll` y `StreamScene`.
  - **También a `variant`:** `layout` de `Banner` y `TokenSwatch`, `theme` de `CreditCard` y `SocialButton`, `appearance` de `FieldGroup` y `RadioGroup`, y `display` de `MultiSelect`.
  - **Acaban en `Variant`:** `arrowStyle` de `Carousel`, `iconStyle` y `chartStyle` de `MetricCard`, `iconStyle` de `NavMenu.Item` y `progressStyle` de `FileUpload`.
  - **Los tipos exportados siguen a su prop:** `BadgeType` es `BadgeVariant`, `CreditCardTheme` es `CreditCardVariant`, `StreamSceneVariant` es `StreamSceneType`, y así todos.
  - **`Footer`:** `large-01` es `columns`; `02`, `columns-social`; `03`, `columns-app`; `04`, `columns-newsletter`; `05`, `newsletter-top`; `06` y `12`, `cta-band`; `07`, `links-app`; `08`, `links-newsletter`; `09`, `cta-centered-columns`; `10`, `cta-split`; `11`, `cta-centered-links`; `13`, `cta-centered`; `14`, `columns-tagline`; `15`, `centered`; `16`, `centered-newsletter`. `small-01` es `compact-links`; `02`, `compact`; `03`, `compact-social`; `04`, `compact-app`. El título de la llamada de `06` pasa a verse grande, como en `12`.
  - **`BlogPostCard`:** `simple-01` es `variant="simple"` con `meta="category"`, lo de por defecto. `02` es `meta="read-time"`; `03`, `meta="tags"`; `04`, `meta="overlay"`. Lo mismo con `card`. `BlogPostCardType` se separa en `BlogPostCardVariant` y `BlogPostCardMeta`.
  - **Otros valores:** en `JobPostCard`, `card-01` es `card-link` y `card-02`, `card-details`; en `ScreenMockup`, `3-2` es `thin-frame`; en `Testimonial`, `full-width` es `full`.
  - **Los textos que trae cada componente, en `labels`:** `closeLabel="Cerrar"` es `labels={{ close: "Cerrar" }}`.
    - `close` en `Alert`, `Banner`, `Modal`, `Notification`, `Slideout` y las tarjetas de `SidebarNav`; `remove` en `Badge`, `Tag` y `TagInput`; `menu` en `CardHeader` y `MetricCard`.
    - `status` y `badge` en `Avatar` y `AvatarLabel`; `add` en `AvatarGroup`; `verified` en `AvatarProfilePhoto`; `required` en `FieldGroup`; `rating` en `RatingBadge`; `digit` en `VerificationCodeInput`; `live` en `CamFrame`; `schedule` en `ChannelBanner`.
    - `Input`: `chooseFile`, `noFile`, `picker`, `showPassword` y `hidePassword`. `NumberInput`: `decrement` e `increment`. `Slider`: `min` y `max`, en vez de `thumbLabels`. `ColorPicker`: `saved`, `hex` y `hue`. `CompareSlider`: `before` y `after`.
    - `Dropdown`: `searchPlaceholder`, `noResults`, `accounts` y `addAccount`. `Select`: `noResults`. `CommandMenu`: `noResultsHint`, en vez de `emptyText`. `FilterBar`: `searchPlaceholder`. `MultiSelect`: `search`, `noResults`, `noResultsHint`, `clearSearch`, `reset` y `selectAll`.
    - `BlogPostCard`: `read`. `JobPostCard`: `view`. `MessageInput`: `send` y `attach`. `InlineCTA`: `email`, `emailPlaceholder` y `submit`. `SubscribeCard`: `submit`, `success` y `error`. `Banner`: `submit`, en vez de `email.buttonLabel`.
  - **`Dropdown` y las secciones de `ContextMenu`:** `selectedValue` y `selected` son `value`, y `onSelectionChange` es `onChange`.
  - **`FilterBar`:** `segmentValue` es `segment`, `onSegment` es `onSegmentChange` y `onSearch` es `onSearchChange`, también en `SidebarNav`.
  - **`Input`:** `icon` es `iconLeading` y `trailing` es `iconTrailing`.
  - **`BarChart` y `LineChart`:** `labels` es `categories`.
  - **`ProgressBar` y `Slider`:** `label` es `valuePosition`. `formatValue` de `Slider` y `formatOptions` de `NumberInput` son `format`.
  - **`Pager`:** `prev` es `previous`. **`RatingBadge`:** `supportingText` es `supporting`.
  - **`StreamAlert`, `StreamCounter`, `StreamMeter` y `StreamPinnedMessage`:** `state` es `motion`.
  
  **English**
  
  **Breaking change:** the props and their values say what they are, and the same thing has the same name in every component. If TypeScript warns you, look for the new name here.
  
  - **From `type` to `variant`**, because it is the look: `BackgroundOverlay`, `Badge`, `BadgeGroup`, `BlogPostCard`, `Breadcrumbs`, `Carousel`, `ChartMarker` (and `marker` in the charts), `CheckIcon`, `CheckItem`, `FilterBar`, `Footer`, `HeaderNav`, `JobPostCard`, `Pagination`, `PricingCard`, `ProgressSteps`, `SidebarNav`, `SubscribeCard`, `Tabs`, `TeamMemberCard`, `Testimonial` and `TreeView`.
  - **From `variant` to `type`**, because it is what kind of thing it is: `StreamPoll` and `StreamScene`.
  - **Also to `variant`:** `layout` in `Banner` and `TokenSwatch`, `theme` in `CreditCard` and `SocialButton`, `appearance` in `FieldGroup` and `RadioGroup`, and `display` in `MultiSelect`.
  - **They end in `Variant`:** `arrowStyle` in `Carousel`, `iconStyle` and `chartStyle` in `MetricCard`, `iconStyle` in `NavMenu.Item` and `progressStyle` in `FileUpload`.
  - **The exported types follow their prop:** `BadgeType` is `BadgeVariant`, `CreditCardTheme` is `CreditCardVariant`, `StreamSceneVariant` is `StreamSceneType`, and so on.
  - **`Footer`:** `large-01` is `columns`; `02`, `columns-social`; `03`, `columns-app`; `04`, `columns-newsletter`; `05`, `newsletter-top`; `06` and `12`, `cta-band`; `07`, `links-app`; `08`, `links-newsletter`; `09`, `cta-centered-columns`; `10`, `cta-split`; `11`, `cta-centered-links`; `13`, `cta-centered`; `14`, `columns-tagline`; `15`, `centered`; `16`, `centered-newsletter`. `small-01` is `compact-links`; `02`, `compact`; `03`, `compact-social`; `04`, `compact-app`. The title of the call to action in `06` is now large, as in `12`.
  - **`BlogPostCard`:** `simple-01` is `variant="simple"` with `meta="category"`, the default. `02` is `meta="read-time"`; `03`, `meta="tags"`; `04`, `meta="overlay"`. The same goes for `card`. `BlogPostCardType` is split into `BlogPostCardVariant` and `BlogPostCardMeta`.
  - **Other values:** in `JobPostCard`, `card-01` is `card-link` and `card-02`, `card-details`; in `ScreenMockup`, `3-2` is `thin-frame`; in `Testimonial`, `full-width` is `full`.
  - **The texts that each component brings, in `labels`:** `closeLabel="Close"` is `labels={{ close: "Close" }}`.
    - `close` in `Alert`, `Banner`, `Modal`, `Notification`, `Slideout` and the cards of `SidebarNav`; `remove` in `Badge`, `Tag` and `TagInput`; `menu` in `CardHeader` and `MetricCard`.
    - `status` and `badge` in `Avatar` and `AvatarLabel`; `add` in `AvatarGroup`; `verified` in `AvatarProfilePhoto`; `required` in `FieldGroup`; `rating` in `RatingBadge`; `digit` in `VerificationCodeInput`; `live` in `CamFrame`; `schedule` in `ChannelBanner`.
    - `Input`: `chooseFile`, `noFile`, `picker`, `showPassword` and `hidePassword`. `NumberInput`: `decrement` and `increment`. `Slider`: `min` and `max`, instead of `thumbLabels`. `ColorPicker`: `saved`, `hex` and `hue`. `CompareSlider`: `before` and `after`.
    - `Dropdown`: `searchPlaceholder`, `noResults`, `accounts` and `addAccount`. `Select`: `noResults`. `CommandMenu`: `noResultsHint`, instead of `emptyText`. `FilterBar`: `searchPlaceholder`. `MultiSelect`: `search`, `noResults`, `noResultsHint`, `clearSearch`, `reset` and `selectAll`.
    - `BlogPostCard`: `read`. `JobPostCard`: `view`. `MessageInput`: `send` and `attach`. `InlineCTA`: `email`, `emailPlaceholder` and `submit`. `SubscribeCard`: `submit`, `success` and `error`. `Banner`: `submit`, instead of `email.buttonLabel`.
  - **`Dropdown` and the sections of `ContextMenu`:** `selectedValue` and `selected` are `value`, and `onSelectionChange` is `onChange`.
  - **`FilterBar`:** `segmentValue` is `segment`, `onSegment` is `onSegmentChange` and `onSearch` is `onSearchChange`, also in `SidebarNav`.
  - **`Input`:** `icon` is `iconLeading` and `trailing` is `iconTrailing`.
  - **`BarChart` and `LineChart`:** `labels` is `categories`.
  - **`ProgressBar` and `Slider`:** `label` is `valuePosition`. `formatValue` in `Slider` and `formatOptions` in `NumberInput` are `format`.
  - **`Pager`:** `prev` is `previous`. **`RatingBadge`:** `supportingText` is `supporting`.
  - **`StreamAlert`, `StreamCounter`, `StreamMeter` and `StreamPinnedMessage`:** `state` is `motion`.
- 7f4a4d0: **Cambio que rompe:** `RadioGroup` ya no tiene `icon-simple`. Se veía igual que `card`: usa `variant="card"`, que admite los mismos iconos, avatares y logos de pago.
  
  **English**
  
  **Breaking change:** `RadioGroup` no longer has `icon-simple`. It looked the same as `card`: use `variant="card"`, which takes the same icons, avatars and payment logos.

### Patch Changes

- 8d2cba7: Dos arreglos en los campos de código y en los bloques de código.
  
  - `VerificationCodeInput`: si `digits` cambia, cambian las casillas. Antes se quedaban las del principio.
  - `CodeSnippet`: el código se difumina antes del botón de copiar en vez de pasar por debajo.
  
  **English**
  
  Two fixes in the code fields and in the code blocks.
  
  - `VerificationCodeInput`: if `digits` changes, so do the boxes. Before, the first ones stayed.
  - `CodeSnippet`: the code fades out before the copy button instead of passing underneath.
- 25e63cc: `CopyTooltip`: al copiar desde un `Input` con etiqueta y botón, el aviso sale encima del campo y no de la etiqueta.
  
  **English**
  
  `CopyTooltip`: when you copy from an `Input` with a label and a button, the notice appears above the field and not above the label.
- 7c30d63: `MetricCard`: sin `trend`, un cambio negativo (`-5%`) sale como bajada. Antes salía en verde y con la flecha hacia arriba.
  
  **English**
  
  `MetricCard`: without `trend`, a negative change (`-5%`) comes out as a fall. Before, it was green with the arrow pointing up.
- 47eeb6c: Las descripciones de las props, todas en inglés, que es lo que enseñan el editor y el MCP. La web las da en español. De paso se corrigen unas treinta que no decían lo que hace el componente.
  
  **English**
  
  The descriptions of the props, all in English, which is what the editor and the MCP show. The site gives them in Spanish. Along the way, about thirty that did not say what the component does are corrected.
- 89b647f: `SidebarNav`: en `slim`, un lector de pantalla dice «Desconectado» si el usuario tiene `status="offline"`. Antes decía siempre «En línea».
  
  **English**
  
  `SidebarNav`: in `slim`, a screen reader says "Desconectado" (offline) if the user has `status="offline"`. Before, it always said "En línea" (online).
- @jotis-me/tokens@0.30.0

## 0.29.0

2026-12-30

### Minor Changes

- 292d661: `Card`: la tarjeta genérica, con fondo, borde, radio y relleno. Admite un `CardHeader` en `header`, dos tamaños (`md` y `sm`) y el elemento raíz (`as`), y pasa a la raíz los atributos nativos, como `draggable`.
- fa10786: Los grises pasan de la escala `neutral` de Tailwind a `zinc`, que se ve menos marrón junto a la marca.
  
  - Tokens: cada gris cambia al mismo escalón de `zinc`, en claro y en oscuro. Los nombres son los mismos, también `utility-neutral-*`. Si copiaste un hexadecimal a mano, como `#171717`, cámbialo por su token.
  - `CreditCard`, `TokenSwatch` y el icono de app en `mono`: los mismos grises nuevos.
  - `TextEditor`: su paleta también. Un texto ya guardado conserva su color, pero su muestra ya no sale marcada.

### Patch Changes

- Updated dependencies [fa10786]
  - @jotis-me/tokens@0.29.0

## 0.28.0

2026-12-30

### Minor Changes

- 1197210: Los fallos que encontraron las dos auditorías anteriores a la beta, corregidos.
  
  - `NumberInput`: entrega siempre el número que enseña, dentro de `min` y `max`, también si la app guarda el valor.
  - `Select`: con buscador, Enter salta las opciones desactivadas y `autoComplete` llega al campo.
  - `MultiSelect`: conserva lo elegido que no está en la lista, «Elegir todo» añade solo lo que se ve, y acepta `form`, `aria-label` y opciones con `disabled`.
  - `CommandMenu` y `TagInput`: el Enter que termina de componer una palabra (japonés, chino, coreano) no ejecuta ni añade nada.
  - `TreeView`: Escape no quita las marcas.
  - `ColorPicker`: un campo sin cifras no cambia el color, y se puede guardar el primero de la paleta.
  - `Notification` y `ChatBox`: la pausa acaba si desaparece lo que tenía el foco.
  - `CalendarView`: la línea de la hora avanza, no rompe la carga de una página pintada en el servidor, y los eventos fuera de `hours` no se alcanzan con el teclado.
  - `StreamGoal`: 29 de 100 es un 29 %, no un 28 %.
  - `ChatBox`: sin `onSelect` pinta los 100 últimos mensajes, así que un directo largo no lo frena.
  - `NowPlaying` y los avatares: una imagen que falló se vuelve a pedir cuando vuelve su dirección.
  - `Terminal`: con `typing`, sigue escribiendo aunque la página se repinte.
  - `TextEditor`: se puede aplicar dos veces seguidas el mismo tamaño o la misma letra.
  - `VideoPlayer`: empieza limpio con otro vídeo, y activar el sonido con el volumen a cero se oye.
  - `Carousel`: un arrastre que se suelta fuera de la ventana no sigue.
  - `CodeSnippet`: siempre hay una pestaña elegida, y funcionan Inicio y Fin.
  - `Table`: ordena más rápido las listas largas.
  - `FieldGroup`: un lector de pantalla dice que es obligatorio. El texto se cambia con `requiredLabel`.
  - `FilterBar`: `labels` cambia todos los textos de `advanced`.
  - `Pagination`: enseña un `pageSize` que no está en la lista. `FileUpload` no dice «0 bytes» de un archivo sin tamaño. `MetricCard` pinta una línea con un solo dato.
- 70133bb: **Cambio que rompe:** cada componente tiene un solo aspecto, y las mismas cosas se llaman igual en todos. TypeScript señala los nombres que cambian; el aspecto, míralo en la pantalla.
  
  Aspecto. Antes, añadir una opción cambiaba también lo demás; ahora solo pinta lo suyo, y no se pierde lo escrito dentro.
  
  - `MetricCard`: la cifra es más pequeña (30 px), la etiqueta va en gris y el margen es de 20 px, también sin opciones.
  - `InlineCTA`: el título es más pequeño y, en estrecho, los botones van a todo el ancho. Sin `type`, es `image` si pasas una imagen y, si no, `actions`.
  - `SectionHeader` y `PageHeader`: en estrecho, los botones bajan bajo el título.
  - `Table`: el texto no se parte en líneas. Pon `wrap: true` en las columnas de texto largo.
  - `FilterBar`: sin `type` es `tabs-search`. El buscador sale solo con `search`, `searchValue` u `onSearch`: añade `search` si usabas `simple`, `tabs-search` o `date` sin ninguno.
  - `ColorPicker`: sin `type` es el panel de color sólido, sin pestañas ni opacidad. Ya no hay luces ni sombras en la imagen, que no se veían, y la temperatura también enfría.
  
  Nombres que cambian.
  
  - `Accordion`: `expanded`, `defaultExpanded` y `onExpandedChange` son `open`, `defaultOpen` y `onOpenChange`.
  - `ColorPickerDropdown`: `isOpen` es `open`.
  - `SidebarNav`: `active`, en cada elemento, es `current`.
  - `Modal`: `dividers` es `divider`.
  - `ImageViewer`: `onIndexChange` es `onChange`.
  - `Tag`: `onCheckedChange` es `onChange`.
  
  Props que salen, y qué poner.
  
  - `Select` con `type="tags"`: `MultiSelect` con `display="tags"`.
  - `Textarea` con `tags`, `defaultTags`, `onTagsChange`, `tagPlacement` y `removeTagLabel`: `TagInput` con `multiline`, `value`, `defaultValue`, `onChange`, `placement` y `removeLabel`.
  - `Message` con `typing`: `type="typing"`.
  - `ActivityFeed` con `connector`: `divider="connector"`. `divider="divider"`: `divider="line"`.
  - `ContentDivider` con `actions`: `children`.
  - `SectionHeader` con `buttonGroup`: `actions`.
  - `defaultStrings` y el tipo `Strings`: `es` y `Messages`. Del catálogo sale el texto `savedColors`.

### Patch Changes

- Updated dependencies [1197210]
- Updated dependencies [70133bb]
  - @jotis-me/tokens@0.28.0

## 0.27.0

2026-12-30

### Minor Changes

- edf2124: Un componente para enseñar archivos, el buscador de la app en el menú lateral y los fallos que salieron al revisar todas las capturas. No cambia ninguna prop que ya existiera.
  
  - `FileAttachment`: nuevo. Un archivo con su icono, su nombre y un dato, como el peso; con `href`, es un enlace. Lo usan por dentro `Message`, `ActivityFeed`, `InlineCTA`, `Table` y `FileUpload`, que ahora enseñan un archivo igual. Sin icono propio lleva un documento en un recuadro.
  - `SidebarNav`: `onOpenSearch` cambia el buscador por un botón con aspecto de campo que abre el de la app, y `searchShortcut` enseña su atajo. En `slim` es una lupa.
  - `CommandMenu`, `Dropdown` y `ContextMenu`: en oscuro ya se ve qué fila está señalada.
  - `ProgressSteps`: en oscuro, el paso actual destaca sobre los hechos.
  - `ColorPicker`: en oscuro, una muestra negra ya no parece un hueco. La X va a la altura de las pestañas, las muestras empiezan donde su título y el código del color cabe entero.
  - `ActivityFeed`: el punto de «sin leer» va a la altura del nombre en todos los elementos.
  - `Modal`: con `layout="horizontal"` y `dividers`, los botones van a la derecha.
  - `EmptyState`: con usuarios alrededor, ninguno se corta ni se pisa. La carpeta queda centrada.
  - `FilterPanel`: dentro de un `Slideout`, el pie llega hasta abajo y no tapa el borde.
  - `InlineCTA`: en oscuro se ve el icono del plan.
  - `SocialButton`: en oscuro, los botones negros llevan borde.
  - `FileUpload`: el icono de un archivo con error sale en rojo.
  - `Pagination`: en grupo, la página actual no tapa el borde.
  - `Dropdown`: la cuenta pequeña ya no corta un nombre corto.
  - `StreamPoll`: la marca de la opción ganadora se ve sobre el vídeo.
  - `StreamAlert`: grande y en un sitio estrecho, el dibujo no pisa la cifra.
  - `CalendarView`: en semana y día, el título de un evento ocupa las líneas que quepan en su bloque. Los botones de la cabecera bajan juntos.
  - `MetricCard`: los tres puntos van a la altura del título y pegados al borde.
  - `Table`: la columna de selección y las estrellas quedan centradas en su fila.
  - `ButtonGroup`: el icono de la opción elegida se distingue de los demás.
  - `MultiSelect` y `ColorPickerDropdown`: la flecha mide lo mismo que en `Select`.
  - `PageHeader`: las migas empiezan donde el título.
  - `PricingCard`: con `icon-offset` y poco ancho, el icono no pisa el nombre.
  - `Message`: un archivo o un audio ocupan lo que necesitan, no todo el ancho.
  - `ChannelPanel`: la lista no lleva línea arriba ni hueco abajo.

### Patch Changes

- @jotis-me/tokens@0.27.0

## 0.26.0

2026-12-29

### Minor Changes

- 756a528: El evento se abre dentro del calendario, y hay una pieza nueva para enseñarlo.
  
  - `CalendarView`: con `detail`, el calendario se encoge y enseña a su derecha lo que se abre al pulsar un evento, en las tres vistas. En un calendario estrecho se abre en una ventana. `onCloseDetail` avisa al cerrarlo y `selectedEvent` marca el evento abierto.
  - `CalendarView`: con `onAddEvent`, pulsar un día del mes abre una tarjeta pequeña con sus eventos y un botón «Añadir».
  - `CalendarView`: en las listas de un día, la hora va delante del título y las filas son algo más bajas con ratón.
  - `EventDetail`: el detalle de un evento por piezas, con la hora como lo más grande y grupos sin etiquetas de más.

### Patch Changes

- @jotis-me/tokens@0.26.0

## 0.25.0

2026-12-29

### Minor Changes

- 238a8c8: Arreglos y opciones que salieron al hacer tres apps de prueba con Regula.
  
  - `ToastProvider`: con un `Modal` o un `Slideout` abierto, los avisos suben para no tapar sus botones.
  - `Notification`: un aviso con `actions` se va solo a los 10 s. Si no se puede perder, pasa `autoClose={false}`.
  - `MultiSelect`: con la lista cerrada, Escape cierra el `Modal` o el `Slideout` en el que está.
  - `NumberInput`: enseña siempre el `value` que recibe, aunque no caiga en un paso desde `min`, y cabe en un móvil.
  - `Table`: `narrow` dice qué hace cada columna si no hay sitio, esconderse o bajar bajo la primera, y `wrap` deja partir el texto. Las casillas se llaman como la primera columna: si un test buscaba «Seleccionar la fila 1», cámbialo.
  - `Table` y `CalendarView`: `headingLevel` pone el nivel de su título.
  - `CalendarView`: con `onSelectEvent`, los eventos del mes son botones, y cada evento admite `id`. En estrecho, tocar un día del mes ya no llama a `onSelectDate`: solo enseña su lista.
  - `FilterBar`: cada campo de `fields` se anuncia con su etiqueta, «Limpiar todo» sale una sola vez, y las vistas miden lo mismo que el buscador. En `simple`, la búsqueda y los filtros comparten fila en un móvil.
  - `ProgressBar`: `color` pinta la barra en verde, amarillo o rojo. Ya no desaparece en el pie de `MetricCard`, y con 0 no pinta nada.
  - `ChatBox`: `selectIcon` cambia la chincheta de los mensajes que se eligen, y un nombre muy largo ya no deja un hueco. Con `onSelect`, se para mientras alguien elige y dice que está en pausa: si ya lo parabas tú, quítalo.
  - `StreamPinnedMessage`: `size="sm"`, para un panel.
  - `Table`: si pasas `onChange` a una celda `select`, el valor lo llevas tú: hasta que no cambias la fila, se ve el de antes. Una columna `action-icons` con `align: "right"` pone sus botones a la derecha.
  - `SidebarNav`: `menuOpen` y `onMenuOpenChange` abren y cierran desde la app el menú del móvil. Un `CommandMenu` abierto desde ese menú enfoca su buscador.
  - `DatePicker`: en un rango, los dos campos enseñan entero cómo se escribe la fecha.
  - `TreeView`: los nombres de sus controles van en el idioma de Regula, no en el del navegador.
  - `TreeView`: ocupa el ancho de su caja. Si contabas con sus 280 a 360 px, ponle `max-w-[320px]`.
  - `ButtonGroup` y `StreamStatus`: miden lo que su contenido también en una columna. Con más ancho, las opciones de `ButtonGroup` se lo reparten.
  - `LineChart` y `BarChart`: la burbuja de `marker` no se sale por arriba: si no cabe, va bajo su punto.
  - `SectionHeader`: sin descripción, el título queda centrado con sus botones.
  - `AppIcon`: con `label=""` es un adorno, para cuando su nombre ya está al lado.

### Patch Changes

- @jotis-me/tokens@0.25.0

## 0.24.0

2026-12-29

### Minor Changes

- 812a1df: Las gráficas aguantan datos reales, caben en un móvil y tienen barras horizontales.
  
  - `BarChart`: `orientation="horizontal"`, para categorías con nombres largos.
  - `BarChart`, `LineChart` y `RadarChart`: `data` admite `null`. Un dato que falta es un hueco y se lee «Sin datos»; antes se pintaba como un cero.
  - `BarChart`: con `stacked={false}`, el resumen de lo seleccionado da cada serie por separado en lugar de sumarlas.
  - `BarChart`: en vertical, los nombres largos ocupan dos líneas en lugar de desaparecer.
  - `PieChart`: con más de seis porciones, las menores se juntan en «Otros», que se abre al pulsarlo. `onSelect` sigue dando la posición en `data`.
  - `PieChart` y `ActivityGauge`: encogen si no caben, la cifra del centro no pisa el anillo, y las filas de la lista son más bajas.
  - `BarChart`, `LineChart` y `RadarChart`: la leyenda de la derecha pasa debajo si no hay sitio.
  - `RadarChart`: los nombres largos de los ejes van en varias líneas y ya no ensanchan la página.
  - `BarChart`, `LineChart`, `PieChart` y `RadarChart`: sin datos se lee «Sin datos», o lo que pases en `empty`.
  - Seleccionar y soltar se anima en todas, y el fondo y la burbuja se deslizan de un dato a otro.
  - Al desarrollar, un aviso si `ActivityGauge` recibe más de tres anillos, o las demás más de cinco series.
- e15cbaf: Los campos de formulario tienen lo que les faltaba.
  
  - `RadioGroup`: admite `label`, `labelAside`, `hint`, `error`, `required` y `disabled`, como los demás campos.
  - `Slider`: admite `disabled`, `name` y `valueText`. Los lectores de pantalla dicen el texto de `formatValue` en vez del número: si un test comprobaba `aria-valuetext`, cámbialo.
  - `Input`, `Textarea`, `Checkbox`, `Radio`, `Select`, `MultiSelect`, `Autocomplete`, `NumberInput`, `TagInput` y `VerificationCodeInput`: admiten `ref`, que llega al elemento que recibe el foco.
  - `Select`, `Autocomplete` y `NumberInput`: un `error` ya no impide volver a enviar el formulario. Si son obligatorios y están vacíos, dicen debajo por qué no se envía.
- cd47426: La app puede poner la fecha y el color cuando quiera, y el desplegable de color va en un formulario.
  
  - `DatePicker`: `value` pone la fecha o el rango desde la app, y `{ start: null }` lo vacía. `ref` da el campo o el botón, para enfocarlo.
  - `DatePicker` con `times`: si la fecha inicial trae una hora de la lista, sale elegida sin pasar `time`.
  - `ColorPicker`: `value` y `alpha` ponen el color y la opacidad desde la app, sin perder el tono al pasar por un gris.
  - `ColorPickerDropdown`: `name` envía el color en un formulario, `disabled` lo desactiva y el panel abierto sigue a `value`.
- 460fc87: Las tablas, los filtros, el calendario y las métricas aguantan datos reales y se pueden usar en un móvil.
  
  - `Table`: ordena por lo que se lee en cada tipo de celda (el nombre en `avatar`, la etiqueta en `badge`…) y las fechas por fecha. Las filas sin dato van al final. La flecha apunta hacia arriba de menor a mayor.
  - `Table`: una celda sin dato se queda vacía en lugar de romper la página. Sin filas se lee «Sin datos», o lo que pases en `empty`.
  - `CalendarView`: en estrecho, el mes enseña puntos de color y la lista del día que se toca. «N más…» abre todos los eventos del día, que salen por hora.
  - `CalendarView`: en estrecho, cada día de la semana se toca en toda su casilla y enseña con puntos si tiene eventos. La línea de la hora actual está a su altura y ya no tapa a medias la hora de al lado.
  - `CalendarView`: en semana y día, un evento que pasa de medianoche sigue al día siguiente.
  - `FilterMenu`: en un móvil, el valor de cada filtro tiene su propia línea.
  - `FilterBar`: «Filtros», «Limpiar todo» y la lupa solo salen con `onOpenFilters`, `onClear` y `onOpenSearch`. Si los pintabas sin función, ya no se ven.
  - `FilterBar`: en `advanced`, la X de cada condición va siempre al lado de su valor.
  - `MetricCard`: `trend="flat"` para lo que sigue igual. Un cambio de cero lo usa solo. Un valor de `chart` que no es un número se salta.
  - `Table`, `ActivityFeed` y `Message`: las iniciales son las del nombre y el apellido.
  - `Table`, `ActivityFeed`, `CalendarView` y `MetricCard`: los textos largos caben a 320 px.
- 8edef3d: Los selectores de fecha y color y el editor de texto caben en un móvil, no pierden lo elegido y solo admiten direcciones seguras.
  
  - `TextEditor`: los enlaces y las imágenes solo se ponen con una dirección segura, y a un dominio le añade `https://`. Lo que se pega se queda con el formato que ofrece el editor, sin letra, tamaño ni colores de origen.
  - `TextEditor`: al borrar todo vuelve el texto de ayuda y `onChange` recibe `""`; al pasarse de `maxLength` dice cuántos caracteres sobran; desactivado, tampoco responden la letra y el tamaño; pulsar la etiqueta lleva al texto; la barra es una sola parada de tabulación y dentro se va con las flechas.
  - `DatePicker`: el panel cabe en una pantalla de 320 px, con presets o con horas, y dice por qué una fecha no se puede aplicar. Vaciar el formulario devuelve la fecha inicial.
  - `DatePicker` con `range`: funcionan `label`, `labelAside`, `hint`, `error`, `required` y `disabled`, que antes se ignoraban. Si ya los pasabas, ahora se ven. El rango se puede quitar, y entonces `onApply` recibe `{ start: null, end: null }`.
  - `ColorPicker`: admite colores de tres cifras (`#fff`), Enter no envía el formulario, «Restablecer» vuelve al color inicial y cambiar de pestaña no pierde la imagen ni el degradado.
  - `ColorPicker`: `onGradientChange` recibe también la forma, `onImageAdjust` el relleno, y `defaultGradientKind` pone la forma inicial. Solo se admiten imágenes, y la que hay se puede quitar: `onImageChange` recibe `null`.
  - `ColorPickerDropdown`: el campo `select` y el panel no se salen de una columna o una pantalla estrechas.
- cd47426: El editor de texto pide los enlaces y las imágenes en su propio panel, y no en la ventana del navegador.
  
  - El panel dice si una dirección no vale. Con el cursor dentro de un enlace, sirve para cambiarlo o quitarlo.
  - Las imágenes llevan su descripción, que se guarda en `alt`.
  - Ctrl+K (Cmd+K en Mac) abre el panel del enlace desde el texto.
  - Los textos `linkPrompt` e `imagePrompt` son ahora las etiquetas de los campos del panel.
- feba1ea: Los tipos de las props se pueden importar y dicen qué es cada campo.
  
  - **Tipos:** se exportan `CalendarViewMode`, `BubbleAlign`, `ChartLegendPosition` y `AxisTitles`, que ya salían en las props.
  - **Editor de código:** cada tipo y cada campo llevan su descripción.
- ec8f6f3: Los menús llevan enlaces y opciones desactivadas, y la app puede abrir las carpetas del árbol.
  
  - `Dropdown`: una opción admite `href`, que la convierte en un enlace, y `disabled`.
  - `CommandMenu`: encuentra los comandos que contienen todas las palabras, en cualquier orden. `shortcut` cambia el atajo que se ve.
  - `TreeView`: `open` y `onOpenChange` controlan las carpetas abiertas.
- 415b133: `DatePicker` cierra días y marca horas como completas, y seis fallos que encontró una app de reservas.
  
  - `DatePicker`: prop nueva `unavailable`, una función que dice qué días no se pueden elegir. Salen tachados, no se pueden escribir y un rango no puede tener ninguno dentro.
  - `DatePicker`: en `times`, una hora puede ser `{ time: "14:30", disabled: true, note: "Completa" }`, y `times` puede ser una función que recibe el día y devuelve sus horas. Al cambiar de día, una hora que ya no está libre se quita.
  - `DatePicker`: en una ventana baja, el panel se desplaza por dentro y «Aplicar» queda siempre a la vista. Antes podía quedar cortado.
  - `RadioGroup`: con `value=""`, o con un valor que no es de ninguna opción, se llega con el tabulador.
  - `RadioGroup`: con `error`, las opciones sin elegir llevan el borde en rojo, también con `error={true}`.
  - `FilterBar`: prop nueva `searchValue`, para poner o vaciar la búsqueda desde la app. Sin `type`, el buscador ocupa todo el ancho de su fila en una barra estrecha.
  - `Autocomplete`: con `error` lleva el icono de alerta, como `Input`.
  - `Footer`: sus márgenes son de 16 px hasta los 1024 px de ancho, como los de `Container`. Antes pasaban a 32 px desde los 768.
  - `FieldGroup`: la pista va debajo del título y no del último campo. Un `error` con texto ya no la quita: sale debajo de los campos.
- 3caf013: Varios componentes hacen ya lo que dicen sus props, y `MetricCard` sabe cuándo bajar es bueno.
  
  - `MetricCard`: prop nueva `goodWhen`. Con `goodWhen="down"`, un gasto que baja sale en verde y uno que sube, en rojo.
  - `MetricCard` y `CardHeader`: con `onMenu` sale el botón de tres puntos, sin pasar además `menu`. Con `menu={false}` se esconde.
  - `AvatarGroup`: un avatar ya no tapa las iniciales del anterior. Se solapan menos cuanto más pequeños son; si todos llevan foto, igual que antes.
  - `LineChart` y `BarChart`: la burbuja de `marker` no tapa la leyenda de arriba.
  - `Textarea`: `rows` manda siempre, también con 1, 2 o 3 filas. Con las 4 de siempre mide 8 px menos (6 en `sm`), que era espacio de sobra.
  - `PageHeader`: con unas `Tabs` de tipo `underline` dentro se ve una sola línea.
  - `SidebarNav`: la tarjeta de la cuenta ocupa todo el ancho, como el buscador.
  - `BackgroundPattern`: `sm`, `md` y `lg` se distinguen en todos los dibujos. Cambian `lg` en las rejillas y en `tech-grid`, y `sm` y `lg` en `grid-dot`.
- 15c3e09: La cabecera puede volver al subir un poco por la página, sin ir hasta arriba.
  
  - `HeaderNav`: `revealOnScrollUp` la esconde al bajar y la trae al subir. Sin él, nada cambia.
  - `revealOnScrollUp(cabecera)`: lo mismo para una cabecera que es solo HTML, sin React en el navegador.
  - `--header-nav-height`: lo que ocupa la cabecera mientras está a la vista. Súmalo al `top` de lo que se quede pegado arriba.
- 9c5fdde: Las etiquetas y los avatares aguantan textos largos, fotos que no cargan y el dedo, y en Firefox nada destella al entrar.
  
  - `Avatar` y `AvatarProfilePhoto`: si la foto no carga, se ven las iniciales o el icono de usuario.
  - `AvatarGroup`: `max` enseña los primeros y un «+N» con los que faltan.
  - `Avatar`: se ven dos iniciales como mucho, «99+» cabe en su insignia, y con `count={0}` ya no sale un «0».
  - `Badge` y `Tag`: la X se puede tocar en 24 px, y al quitar uno con el teclado el foco pasa al de al lado.
  - `Badge`, `Tag` y `BadgeGroup`: un texto que no cabe se corta con puntos suspensivos.
  - `AvatarLabel`, `CheckItem`, `Highlight` y `RatingBadge`: un texto que no cabe pasa de línea.
  - `Rating`: un valor que no es un número cuenta como 0.
  - `Spotlight`, `ToastProvider` y `ChatBox`: en Firefox ya no se ven enteros un instante antes de entrar.
- 6ef34c9: Las capas caben siempre en la pantalla, y `HelpIcon` se abre al tocarlo.
  
  - `Modal`: nunca es más alto que la ventana. Se desplaza el contenido, con la X y los botones a la vista. Un título largo ya no se mete debajo de la X.
  - `Modal` y `Slideout`: los botones que no caben en una fila van uno por línea, con el principal arriba.
  - `Modal` y `Slideout`: si el contenido se desplaza, el teclado llega a él también en Safari.
  - `HoverCard`: si es más alta que el hueco que tiene, se desplaza por dentro.
  - `Tooltip`: nunca es más ancho que la ventana.
  - `HelpIcon`: en una pantalla táctil, tocarlo abre su ayuda, y tocar otra vez o fuera la cierra. Su zona para tocar mide 24 px.
- 0423ce7: El pie y las tarjetas de marketing aguantan textos largos y caben a cualquier ancho, y la suscripción dice si ha ido bien.
  
  - `Footer`: las columnas ya no se pisan ni se salen entre 768 y 1280 px. Los bloques van uno debajo de otro hasta que caben al lado, y los enlaces legales saltan de línea.
  - `Footer`: un enlace puede llevar `onClick` en lugar de `href`, para abrir las preferencias de cookies: es un botón con el mismo aspecto. El tipo `FooterLink` deja de ser una `interface`: si lo extiendes, usa `&`. Y `large-13` enseña la marca también sin `cta`.
  - `SubscribeCard`: si `onSubscribe` devuelve una promesa, el botón carga, no se envía dos veces y la tarjeta dice si ha ido bien o mal (`successMessage` y `errorMessage`).
  - `SubscribeCard`: lo que pongas dentro va entre el correo y el botón, como la casilla de consentimiento. El campo se llama siempre «Tu correo» para los lectores de pantalla.
  - `BlogPostCard`: el foco se ve entero en los tipos `card`, y `simple-04` y `card-04` sin imagen conservan el autor y la categoría.
  - `Testimonial`: cada flecha sale solo si le pasas su función.
  - `Rating`: con `color="white"`, las estrellas vacías son blancas translúcidas; antes se confundían con las llenas.
  - `TeamMemberCard`: `image-left` pone la foto al lado cuando cabe, y los tipos de cristal crecen con el texto en lugar de cortar el nombre.
  - `PricingCard`: en una fila, los botones quedan a la misma altura. El nombre del plan es un encabezado, `badge-group` sin `badge` no pinta una etiqueta vacía y la nota de `call-out` no pisa lo de arriba.
  - `JobPostCard`: en estrecho, la etiqueta de `card-01` va debajo del título.
  - `BlogPostCard`, `JobPostCard`, `PricingCard`, `SubscribeCard` y `TeamMemberCard`: `headingLevel` elige el nivel del encabezado.
  - Una palabra muy larga se parte dentro de su tarjeta, y una imagen dentro de `<picture>` llena su marco.
- fae21eb: El vídeo se ve entero, el código se colorea según su lenguaje y el carrusel sigue al dedo.
  
  - `VideoPlayer`: ya no recorta un vídeo que no es 16:9. Subtítulos con `tracks`. Los controles se esconden mientras se reproduce, funciona la pantalla completa en iPhone, avisa si el vídeo no carga y enseña su duración aunque cargue antes que la página.
  - `CodeSnippet`: `language` decide los colores, también en cada pestaña: TypeScript, JavaScript, Bash, JSON, CSS, HTML, Python, Rust, Go, SQL y YAML. Uno que no conoce sale sin colorear. `title` pone el nombre del archivo encima, y las pestañas que no caben se desplazan.
  - `MessageInput`: `value`, `defaultValue` y `onChange` para escribir en él desde la app, y `attachments` para enviar con archivos o solo con ellos. Crece con el texto. En una pantalla táctil, Enter salta de línea.
  - `Carousel`: la diapositiva sigue al dedo o al ratón, y arrastrar un enlace no lo abre. Con una sola no hay flechas ni puntos. En tira, los puntos llegan al último y no salen si cabe todo.
  - `CompareSlider`: `ratio`, la proporción de la caja a cualquier ancho.
  - `Terminal`: más espacio entre el icono del agente y el texto.
  - La instalación en Astro es más corta: `bunx astro add react tailwind`.
- 2f2d2b2: Las maquetas encogen lo que llevan dentro en lugar de recortarlo, y los fondos llegan a los bordes de cualquier contenedor.
  
  - `ScaledPreview`: `box` es opcional. Sin ella, llena su contenedor y se encoge con él, sin JavaScript.
  - `ScreenMockup`, `LaptopMockup` y `PhoneMockup`: `srcDark`, la captura del tema oscuro, y `loading`. Tab ya no desplaza el dibujo por dentro.
  - `BackgroundPattern`: sin `width` ni `height`, las rejillas y los puntos llenan su contenedor. `tech-grid` baja de 200 KB a unos 5 y reparte sus puntos de otra forma. Cualquier `seed` vale, también 0.
  - `CreditCard`: se imprime con sus colores y se encoge si no cabe. En los temas con banda vertical, el número va en una línea y la empresa no pisa la banda. En `gradient-strip`, la empresa va en oscuro.
  - `BrowserFrame`: esconde los botones de su barra según su propio ancho, no el de la pantalla.
  - `ExampleCard`: una palabra larga de la leyenda se parte.
- 4241f06: Los enlaces de Regula usan el de Next.js con una línea, y pueden abrirse en otra pestaña.
  
  - `RegulaNext`, en la entrada nueva `@jotis-me/react/next`: ponlo una vez en `app/layout.tsx`, alrededor de la app, y los enlaces de todos los componentes y de los menús cambian de página sin recargarla. `prefetch={false}` apaga la carga por adelantado.
  - `RegulaLinks`: lo mismo para cualquier otro router, con su componente de enlace.
  - `target` en los enlaces de `Footer`, `HeaderNav`, `SidebarNav`, `Dropdown`, `LinkCard`, `BlogPostCard`, `JobPostCard` y `TeamMemberCard`. Con `_blank`, un lector de pantalla oye que se abren en otra pestaña, también en `Button` y los demás enlaces. Si ya lo escribías tú en el texto, quítalo para que no se oiga dos veces.
  - `BlogPostCard`, `Testimonial`, `TeamMemberCard`, `InlineCTA`, `Notification`, `NavMenu.Card` y la vista previa de un enlace en `Message`: la imagen de `next/image` y las de `astro:assets` llenan su hueco.
- ec8f6f3: La navegación cabe en cualquier pantalla y sigue a la página actual.
  
  - `Dropdown` y `ContextMenu`: un menú más alto que la pantalla se desplaza por dentro. En `ContextMenu`, dos grupos pueden usar los mismos valores.
  - `SidebarNav`: `onSearch` avisa de lo escrito en el buscador, y la lupa de `sections-subheadings` enseña el campo.
  - `SidebarNav`: la lista larga se desplaza por dentro, el grupo de la página actual se abre y el menú móvil se cierra al elegir un enlace.
  - `SidebarNav`: el botón de cerrar sesión solo sale con `onLogout`. Si lo enseñabas sin pasarlo, ahora desaparece.
  - `HeaderNav`: las secciones que no caben se desplazan en su fila.
  - `Tabs`: las pestañas que no caben se desplazan por dentro, y la elegida queda a la vista. Si las tenías dentro de una caja con `overflow-x-auto`, quítala: ya no hace falta y puede sacar una barra vertical.
  - `ProgressSteps`: en horizontal y con poco ancho, solo se ve el texto del paso actual.
  - `Breadcrumbs` y `Pager`: los nombres largos sin espacios se parten en vez de salirse.
  - `CommandMenu`: cabe en pantallas bajas, y el ratón quieto ya no cambia la opción elegida.
  - `Pagination`: Anterior y Siguiente conservan el foco al llegar al final. Ahora llevan `aria-disabled` en vez de `disabled`.
  - `PaginationDots`: cada marca se puede pulsar en 24 por 24 px. Con `onChange`, los puntos `md` van a 16 px en vez de a 12.
  - `TreeView`: la flecha de una carpeta es un botón que la abre sin elegirla.
- f3170e1: Los avisos se ven también sobre un modal, se pueden cambiar en pantalla y caben con textos largos.
  
  - `ToastProvider`: los avisos salen por encima de `Modal` y `Slideout`, y cerrarlos no cierra la capa.
  - `useToast`: `update(id, props)` cambia un aviso que está en pantalla. Uno con `progress` menor que 100 no se cierra solo. Si imitas `ToastApi` en tus tests, añade `update`.
  - `ToastProvider`: al cerrar un aviso con el teclado, el foco pasa al siguiente o vuelve a donde estaba. Si la pila no cabe en la ventana, se desplaza.
  - `Alert`, `Notification`, `Banner` y `EmptyState`: los botones que no caben pasan de línea, y una palabra larga se parte sin meterse debajo de la X.
  - `EmptyState`: las cabeceras de usuarios e integraciones se encogen al hueco que hay, y las rejillas no desplazan la página en el móvil.
  - `ProgressBar`: enseña y anuncia el porcentaje sin decimales, y su burbuja no se sale por los lados.
  - `ProgressCircle`: una etiqueta larga pasa de línea dentro del anillo.
- 8f68b51: Una sola cabecera y un solo menú en el móvil: `MarketingNav` pasa a ser parte de `HeaderNav`.
  
  - `HeaderNav`: un elemento con `panel` abre un menú grande, bajo su botón o a todo el ancho con `menu="full-width"`. En el móvil se ve como una sección más, sin las descripciones. También gana `floating` y `previewItem`.
  - `HeaderNav` y `SidebarNav` con `responsive` abren el mismo menú en el móvil. Cubre la pantalla bajo la barra, admite tres niveles y enseña la página actual.
  - `HeaderNav`: en el móvil, tocar una sección con subsecciones la despliega. Su página es la primera fila, «Ir a Proyectos», si ninguna subsección lleva a ella.
  - `HeaderNav`: `mobile.section` añade al menú una sección que no está en la cabecera. `mobileActions="menu"` lleva las acciones al pie del menú.
  - `HeaderNav`: sin nada que enseñar en el menú, no hay botón de menú.
  - `SidebarNav`: en el móvil, el menú es un diálogo que atrapa el foco y se cierra con Escape. Si un test buscaba sus enlaces dentro de la barra, ahora están en el diálogo «Principal».
  - `MarketingNav` se retira. Cambia el nombre por `HeaderNav` y sus props según esta tabla. La barra pasa de 72 a 64 px de alto.
  
  | `MarketingNav` | `HeaderNav` |
  | --- | --- |
  | `items` con `panel`, `menu`, `floating`, `previewItem` | Igual |
  | `type="simple"` o `"simple-with-footer"` | Quítalo |
  | `type="featured-card"`, `"simple-2-col"` o `"simple-2-col-with-footer"` | `width: "md"` en cada `panel` |
  | `type="featured-posts"` | `width: "lg"` en cada `panel` |
  | `type="2-col-with-links-and-footer"` | `width: "xl"` en cada `panel` |
  | `type="blog-posts-with-sidebar"` | `asideLeft: true` en cada `panel` |
  | Los demás `type` | Quítalos |
  | `mobileLinks` | `mobile={{ footerItems }}` |
  | `actions`, al pie del menú en el móvil | `actions` con `mobileActions="menu"` |
  | Tipos `MarketingNavItem`, `MarketingNavPanel` y `MarketingNavMenu` | `HeaderNavItem`, `HeaderNavPanel` y `HeaderNavMenu` |
- 83de68b: **Cambio que rompe:** en `SectionLabel`, `as="h2"` pasa a ser `headingLevel={2}`, como en las demás cabeceras. Las cabeceras y las tarjetas de una página caben en un móvil.
  
  - `SectionHeader`, `CardHeader` e `InlineCTA`: `headingLevel`, de 1 a 6, para poner el nivel de encabezado que toca en tu página sin cambiar el aspecto.
  - `SectionHeader` y `CardHeader`: si el título y los botones no caben en una fila, los botones bajan a la suya. El menú se queda junto al título.
  - `InlineCTA`: con `image` y sin `type`, la imagen va arriba cuando la tarjeta es estrecha.
  - `ContentDivider`: un texto largo pasa de línea, centrado, en lugar de salirse.
  - `PageHeader`, `SectionHeader`, `CardHeader` e `InlineCTA`: una palabra del título o de la descripción más larga que la caja se parte.
- d59b814: Las piezas grandes son más redondas y las casillas se quedan como estaban.
  
  - Radios: `radius-md` pasa de 6 a 8 px, `radius-lg` de 8 a 10, `radius-xl` de 12 a 14, `radius-2xl` de 16 a 18 y `radius-3xl` de 24 a 26. También cambian `rounded-md` a `rounded-3xl` en tu app.
  - `Checkbox`: conserva sus 4 y 6 px.
  - `BadgeGroup`: el de tipo `modern` conserva su forma.
- 477ad78: `NumberInput` guarda el número que se escribe.
  
  - Un punto que no puede ser de miles cuenta como decimal: `12.50` es 12,5, y no 1250. `1.500` sigue siendo mil quinientos.
  - Con un `formatOptions` de divisa, de porcentaje o con decimales, y sin `step`, los decimales se conservan. Antes se redondeaba a un número entero. Si contabas con ese redondeo, pon `step={1}`.
  - La rueda del ratón ya no cambia el valor.
- feba1ea: `Terminal` dice quién habla en una sesión con un agente.
  
  - **Terminal:** lo que se pide va en una banda, lo que dice el agente va en el color del texto, y `agentIcon` pone un icono en lugar del punto. Un lector de pantalla lee «Tú» y «Agente».
  - **Líneas con palabras:** cada línea puede decir qué es, como `{ command }`, `{ error }`, `{ question, answer }`, `{ ask }` o `{ agent }`. `{ content }` pinta algo tuyo. Los textos con signos siguen valiendo.
- 7fc80da: La cuenta atrás no se retrasa, el chat del panel se desplaza y las piezas del directo aguantan datos que faltan.
  
  - `StreamCountdown` y `StreamScene`: la cuenta sigue el reloj aunque la página se bloquee o se repinte sin parar, y sale bien en una página ya generada. `onEnd` avisa al llegar a cero.
  - `ChatBox`: con `onSelect`, la lista se desplaza hasta los mensajes que no caben. `announce={false}` calla los mensajes nuevos en un lector de pantalla. `translucent` es más opaco, para leerse también sobre blanco. Un nombre largo acaba en puntos suspensivos y no da la vuelta al texto.
  - `StreamAlert` y `StreamEvents`: `labels` cambia los textos de cada tipo de evento. «1 espectador» y «1 bit» salen en singular. En `StreamEvents`, un evento igual al anterior entra con su animación.
  - `StreamGoal`: `currency` escribe las dos cifras como dinero. Con la meta a cero ya no dice que está conseguida.
  - `StreamStatus`: un lector de pantalla anuncia solo el cambio de estado, y no cada cifra. Una categoría larga se reparte en líneas en vez de salirse.
  - `StreamPinnedMessage`: enseña el importe de un Super Chat.
  - `NowPlaying`, `ChatBadge` y los emotes: si la imagen no carga, queda el icono o el nombre. Sin la duración de la canción no hay barra.
  - `ChannelPanel`, `StreamPoll`, `CamFrame` y las demás piezas del directo: un texto sin espacios ya no se sale de su caja.
- 9c60ed2: La ficha de `Table` dice qué forma tiene el dato de cada tipo de celda.
  
  - **`Table`:** se exporta `TableCellData`, que une cada `type` de columna con la forma de su dato, y también `TableCellProgress` y `TableCellRating`.

### Patch Changes

- b6d1d8e: Todas las props tienen descripción, también al programar en el editor: faltaban 48.
- 1f4a78e: Los campos de formulario dejan de perder datos al vaciar el formulario, al salir de un campo y al reintentar.
  
  - Todos: al vaciar el formulario vuelven a su valor inicial, y se va el mensaje de campo obligatorio.
  - `Select`: con `searchable`, desactivado ya no se envía, y borrar el texto y salir conserva la opción elegida.
  - `Select` y `MultiSelect`: los lectores de pantalla dicen que son obligatorios. Si un test buscaba su descripción exacta, ahora empieza por «obligatorio».
  - `MultiSelect`: la flecha abajo abre la lista, y la búsqueda no se queda puesta.
  - `MultiSelect`: al enviar sin elegir nada, el aviso propio del navegador ya no se queda encima de la página. En Firefox se comía el siguiente clic.
  - `Autocomplete`: la pregunta «¿Querías decir…?» ya no hace perder el clic en el botón de debajo.
  - `TagInput` y `Textarea` con etiquetas: lo escrito se convierte en etiqueta al salir del campo.
  - `VerificationCodeInput`: si la app vacía el código, el foco vuelve a la primera casilla. Reescribirlo entero vuelve a llamar a `onComplete`.
  - `RadioGroup`: sin `name` no envía nada.
  - `Input`, `TagInput` y `Select` con etiquetas: los textos largos se recortan en vez de salirse.
- aab0676: Las rayas de `MetricCard` y `SidebarNav` ya no chocan con las esquinas redondas.
  
  - `MetricCard`: con `chartStyle="header"` y `footer`, el pie no lleva raya encima.
  - `SidebarNav`: con `type="slim"`, el segundo panel no lleva raya a la izquierda.
- ac28b1e: En oscuro, los menús y los paneles que se abren ya no tienen el mismo color que la página.
  
  - `Select`, `MultiSelect`, `Autocomplete`, `FilterMenu`, `HeaderNav`, `DatePicker` y `TextEditor`: lo que se abre va en `bg-primary_alt`, como en `Dropdown`, y la opción bajo el ratón o el teclado, en `bg-active`. En claro no cambia nada.
  - `HeaderNav`: la columna aparte y el pie de un panel van en `bg-secondary_alt`, para que se sigan viendo.
  - `Banner`: las unidades de la cuenta atrás pasan de 11 a 12 px.
  - `ColorPicker`: el botón de quitar un color del degradado, deshabilitado, va al 50 % de opacidad, como el resto.
- 7a88336: Los campos se marcan al enfocarlos con un solo borde.
  
  - `FileUpload` y el buscador de `Dropdown`: llevaban el borde y además el anillo de los botones. Ahora se ven como los demás campos.
- d08230d: Arreglos que ha encontrado la nueva batería de tests, que mira todos los componentes a la vez.
  
  - Los iconos ya no se aplastan cuando el texto de al lado no cabe.
  - Los paneles de `ColorPickerDropdown` y `FilterMenu` se desplazan por dentro en una ventana baja. Antes, sus últimos botones quedaban fuera de la pantalla.
  - El contador de `TextEditor` ya no cambia de número al cargar la página: el servidor cuenta los saltos entre párrafos, como el navegador.
  - Marcar un `Tag` con casilla ya no mueve la línea en la que está.
- 179b956: El README de `@jotis-me/react` enseña los componentes en una imagen.
- 9540471: `DatePicker`: en una pantalla de 320 px, la columna del domingo ya se ve entera. Antes perdía 4 px.
- 08b40bf: `Terminal`: con `agentIcon`, las líneas de debajo de una respuesta quedan en su misma columna.
- Updated dependencies [8fb87ce]
- Updated dependencies [d59b814]
  - @jotis-me/tokens@0.24.0

## 0.23.0

2026-12-27

### Minor Changes

- 6d8b98a: `CodeSnippet` enseña un cambio: con `diff`, las líneas que empiezan por `+` salen en verde y las que empiezan por `-`, en rojo. Es el formato de git. Al copiar sale el código final, sin signos ni líneas quitadas.
- ce70d30: `PaginationDots`: con `variant="line"` y `fillMs`, la raya actual se va llenando y `onFilled` avisa al completarse, para pasar sola a la siguiente. Las anteriores se quedan llenas. `paused` la detiene.
- dffd03e: `Highlight`: texto destacado como si alguien lo hubiera seleccionado, con un tirador a cada lado.
  
  - Vale para una palabra, un titular o varias líneas.
  - Con `active` se marca en directo, de la primera letra a la última.
- f795dae: Iter entra en la suite: `app="iter"` en `AppIcon`, con las letras `It` y el tono `rose`, y sus SVG y PNG en `dist/app-icons/`.
- a6040bf: Cinco componentes que cambiaban de golpe ahora se mueven, en 300 ms como mucho y nada con movimiento reducido.
  
  - `Spotlight`: el marco se dibuja desde una esquina y la nota sale después.
  - `TreeView`: las carpetas se despliegan y se pliegan.
  - `ProgressSteps`: la línea se llena antes de que cambie la marca.
  - `Slider`: con un clic o una tecla, el mando se desliza hasta su sitio.
  - `PaginationDots`: la marca viaja hasta la página que se pulsa.
- 62bc68d: Repaso de los botones: `Button` conserva el foco mientras carga, y los demás componentes de Acciones corrigen detalles.
  
  - `Button`: con `loading` ya no lleva `disabled`, sino `aria-disabled`, y así no pierde el foco. Sigue sin poder pulsarse ni enviar el formulario. Si un test comprobaba `disabled` mientras carga, cámbialo por `aria-disabled`.
  - `Button`: `label` cambia el nombre accesible también cuando lleva texto, un enlace desactivado no reacciona al ratón y `destructive` sale en rojo en todas las jerarquías.
  - `CloseButton`: desactivado se atenúa y no reacciona al ratón.
  - `ButtonGroup`: si no cabe, se desplaza dentro de su caja en lugar de salirse. Admite `disabled` en una opción o en el grupo entero.
  - `SocialButton`: admite `loading`, y los de fondo negro se aclaran al pasar el ratón.
  - `CopyValue`: anuncia a los lectores de pantalla el resultado de la copia, también sin un `CopyTooltip` en la página.
- 2a2ff27: El texto que se selecciona lleva el color de la marca y no el azul del navegador, en claro y en oscuro.
  
  - Llega con los estilos, sin cambiar nada. Una app puede poner otro con su propio `::selection`.
- def7253: `Terminal`: una ventana de consola para enseñar una sesión, escrita con texto plano.
  
  - `$ ` delante de un comando, y `✓`, `✗` o `!` para el color. Lo demás es salida.
  - Tareas con su estado y cambios de código con su archivo, en la misma lista.
  - Copia solo los comandos y pliega la salida larga con `maxLines`.
  - Se escribe sola con `typing`, y se cuenta por partes con `step`.

### Patch Changes

- c174931: `ColorPicker`: si la app cambia `type` entre `solid`, `gradient` e `image`, el panel pasa a ese tipo. Antes se quedaba en el primero.
- 08388b0: `ColorPicker` solo enseña la pipeta en los navegadores que tienen cuentagotas. Antes salía apagada, sin decir por qué.
- 2324486: Los campos de formulario se portan bien al corregir, vaciar, quitar y enviar.
  
  - `VerificationCodeInput`: al borrar un dígito, los demás se quedan en su casilla también con `value`. `required` impide enviar un código incompleto.
  - `TagInput`: separa por la coma de los teclados de móvil que no envían la tecla.
  - `Input`: en una tarjeta, el cursor se queda donde corriges. El campo de archivo olvida el nombre al vaciar el formulario. El ojo de la contraseña ya no lleva `aria-pressed`: si un test lo buscaba así, búscalo por su nombre.
  - `RadioGroup`: `disabled` en una opción vale también en la lista normal.
  - `MultiSelect`: `required` impide enviar el formulario sin nada elegido, y el nombre accesible incluye lo elegido. Si un test buscaba el campo solo por su etiqueta exacta, cámbialo.
  - `FileUpload`: al quitar un archivo con el teclado, el foco pasa al siguiente. Los archivos soltados que no se admiten salen en un aviso.
- df1ed89: `ProgressSteps`: en vertical y con `onChange`, la descripción vuelve a ir pegada a su título.
- Updated dependencies [2a2ff27]
  - @jotis-me/tokens@0.23.0

## 0.22.0

2026-12-27

### Minor Changes

- 4669685: **Cambio que rompe:** `Breadcrumbs` ya no lleva dentro el desplegable de cuentas, así que él y `PageHeader` pesan mucho menos. Si usas `accounts`, `defaultAccount` u `onAccountChange` en un elemento, cámbialos por `menu: <Dropdown variant="account-breadcrumb" items={[{ accounts: true }]} accounts={cuentas} aria-label="Cuenta" />`, con esas mismas props en el `Dropdown`.
- 23b11fc: Elige qué pestañas salen al escoger un color. Con una sola, el panel va directo a ella.
  
  - `ColorPicker`: `tabs`, por ejemplo `tabs={["solid", "gradient"]}`.
  - `ColorPickerDropdown`: `tabs`, por ejemplo `tabs={["solid"]}` cuando el degradado y la imagen no sirven.
- 032891f: Los textos largos ya tienen estilo. Pon la clase `prose` en lo que envuelve un Markdown, una entrada de blog o una lección y sus títulos, listas, código, tablas e imágenes se ven como Regula, en claro y en oscuro. También los avisos de GitHub (`> [!NOTE]`), sin JavaScript. Lo que vaya dentro de `not-prose` se queda como es. Si tu app ya tenía su propia clase `prose`, bórrala.
- 96e8692: Lo escrito en un `Input` con `type="password"` va en Geist Mono, y mientras está tapado, con los puntos separados. No hay que cambiar nada.
- 30511ae: `SkipLink`: el enlace para saltar al contenido con el teclado, que cada app se hacía a mano. Solo se ve al recibir el foco y no necesita JavaScript.
- 265269e: Nueva entrada `@jotis-me/react/theme` para elegir entre claro, oscuro y el del sistema, que cada app se hacía a mano.
  
  - `ThemeScript`: va en el `<head>` y pone el tema antes de pintar, sin parpadeo. Admite `nonce`.
  - `useTheme`: dice el tema elegido y lo cambia. Lo recuerda y sigue al sistema y a las demás pestañas.
  - `themeScript`: el texto del script, para permitirlo por su hash.
- fe13248: `ToggleButton`: con `fill` (`red`, `amber` o `brand`), el icono se rellena de color al activarlo. Para un me gusta, un favorito o un guardado.
- 7fe7156: `TreeView` deja mover sus elementos con `onMove`: cada fila lleva un asa que funciona con ratón, con el dedo y con el teclado. El árbol avisa de qué se ha movido y dónde, y tú cambias `items`. Sin `onMove`, el asa del tipo avanzado ya no sale: no hacía nada.

### Patch Changes

- 68843cd: El texto de un campo vacío se lee bien en oscuro: `text-placeholder` pasa de 4,2:1 a 7,7:1 en ese tema.
- b6077d6: `VideoPlayer`: el botón de pantalla completa también sirve para salir. Mientras está ampliado cambia de icono y de nombre.
- Updated dependencies [68843cd]
  - @jotis-me/tokens@0.22.0

## 0.21.0

### Minor Changes

- 4594cc8: Un campo que ayuda antes de que haya un error.
  
  - `Autocomplete`: sugiere mientras se escribe y admite cualquier valor. Con `type="email"` completa el dominio y pregunta si parece mal escrito, sin cambiar nada por su cuenta.
- 7ce5ac9: Dos piezas que las apps se hacían a mano, y un estado vacío que puede ser la página entera.
  
  - `FieldGroup`: varios campos o casillas bajo un título, con la pista y el error del grupo.
  - `DataList`: pares de nombre y valor, al lado, debajo o alineados al final.
  - `EmptyState`: `headingLevel` cambia el nivel del título, que sigue en 3 por defecto.
- e5ef1cd: Las imágenes se pueden ver a pantalla completa.
  
  - `ImageViewer`: una o varias, con zoom, texto debajo, teclado y gestos.
- 730d19d: Dos paneles nuevos con contenido libre.
  
  - `Popover`: se abre al pulsar un botón, para un formulario corto o unas opciones.
  - `HoverCard`: adelanta lo que hay tras un enlace, al pasar por encima o llegar con el teclado.
- 43192f7: Códigos QR que se leen en los dos temas.
  
  - `QRCode`: un texto o un enlace en SVG, con un icono opcional en el centro. Se genera en la página, sin enviar el texto a ningún sitio.
- 640071b: Botones que se quedan pulsados, solos o en grupo.
  
  - `ToggleButton`: nuevo, con texto, con icono o solo con icono.
  - `ButtonGroup`: `selection="multiple"` deja marcar varias opciones. Sin ella, todo sigue igual.
  - `TextEditor`: su barra usa `ToggleButton`, sin cambios a la vista.

### Patch Changes

- 76cfe67: `Breadcrumbs`: cuando la ruta no cabe, pasa a otra línea en vez de salirse de la pantalla.
- f8dc18b: La escena del directo vuelve a respirar, y su fondo se ve.
  
  - `StreamScene`: la etiqueta y el subtítulo ya no se montan sobre el título.
  - `StreamScene` y `ChannelBanner`: la rejilla del fondo se ve a cualquier tamaño, también encogida.
- @jotis-me/tokens@0.21.0

## 0.20.0

### Minor Changes

- 4af0894: **Cambio que rompe:** en `ChatBadge`, `kind` pasa a llamarse `type`, y el tipo `ChatBadgeKind`, `ChatBadgeType`. Los componentes de Stream admiten Twitch y YouTube a la vez.
  
  - `ChatBadge`: 29 insignias, las de Twitch y las de YouTube.
  - `ChatBox`: mensajes de sistema, respuestas, destacados, Super Chats y borrados; el logo de la plataforma, emotes con imagen (también los de 7TV) y tres tamaños.
  - `StreamPinnedMessage`: admite emotes.
  - `StreamAlert`: 18 tipos de evento, `platform`, `currency` y tres tamaños. Sin `size` lo decide el evento: un seguidor es una píldora y un raid, una tarjeta grande. Al entrar, la cifra cuenta desde cero.
  - `StreamEvents`: los mismos 18 tipos, con `platform`. Los eventos grandes destacan, y dos seguidos ya no se juntan.
  - `StreamGoal`: `icon` y `level`, y la cifra se mueve con la barra.
  - `StreamPoll`: la barra es el fondo de cada opción, y el porcentaje se mueve con ella.
  - `StreamCounter`: la cifra va hasta la nueva en vez de fundirse.
  - `StreamStatus`: `viewers` admite los espectadores de cada plataforma y enseña la suma y el desglose.
  - `StreamScene`: `aside` pone el chat al lado, y `facts`, hasta tres datos abajo.
  - `Slider`: con `label="bottom"` ya no deja 14 px de más debajo.

### Patch Changes

- 8cb1199: `Slider` responde bien al ratón y al dedo.
  
  - `Slider`: el mando llega de `min` a `max`, y no de 8 a 97. Se puede pulsar un poco por encima o por debajo de la línea. Cambiar `range` con el slider en pantalla ya no enseña `NaN` ni deja un tope escondido.
  - `ColorPicker`: lo mismo en sus ajustes de brillo, contraste y demás.
- 2f5ad02: El borde de los campos ya no desaparece al pasar el cursor por un botón pegado a él.
  
  - `Input`: con `trailingButton` o `type="file"`, el borde y el anillo de foco se ven enteros.
  - `NumberInput`: lo mismo en los botones de restar y sumar.
  - `CalendarView`: el borde del grupo de botones de cambiar de mes se ve entero.
- 31be3ed: Los iconos de la navegación bajan de 24 a 20 px, para que no pesen más que los nombres.
  
  - `SidebarNav`: los iconos con nombre al lado. El tipo `slim` sigue en 24 px. Un icono ya pintado, como `<Home size={24} />`, conserva su tamaño: pasa el componente.
  - `HeaderNav`: los iconos del panel móvil.
- @jotis-me/tokens@0.20.0

## 0.19.0

### Minor Changes

- 54b74cf: **Cambio que rompe:** `MultiSelect`, `TagInput`, `Select type="tags"` y `Textarea` con etiquetas envían un campo por cada valor, como un `<select multiple>`, y no uno con todos separados por comas. Un valor con una coma ya no llega partido. En el servidor, cambia `formData.get("x").split(",")` por `formData.getAll("x")`. Sin valores, el campo no se envía.
  
  El acabado de los componentes sigue siete normas nuevas:
  
  - Los menús, las listas de opciones y la paleta de comandos tienen las esquinas algo más redondas, para que encajen con sus opciones.
  - Las cifras de los datos (importes, porcentajes, contadores y horas) ocupan todas lo mismo. En los tipos de letra de Regula, el «1» gana una base.
  - Los títulos reparten sus líneas y no dejan una palabra sola.
  - Las fotos llevan un borde muy fino.

### Patch Changes

- @jotis-me/tokens@0.19.0

## 0.18.1

### Patch Changes

- a2a6d2d: Los componentes ya no se fían de textos que puede haber escrito otra persona:
  
  - `CodeSnippet`: un comentario o una cadena sin cerrar deja de bloquear la página. Se colorea hasta el final, como en un editor.
  - Gráficas y `ChartLegend`: el `color` de una serie solo puede ser un color. Si trae `;`, llaves o `url(`, se usa el de la paleta.
  - `BarChart` y `LineChart`: unos datos casi cero ya no rompen la escala.
  - `VideoPlayer`: el póster sin `src` se pinta como imagen y no puede añadir estilos.
  - `SubscribeCard`: si se envía antes de que cargue JavaScript, el correo no acaba en la dirección de la página.
  - `StreamEvents` y `StreamAlert`: un tipo de evento desconocido usa el icono y el texto de reserva.
- d543337: Un botón que abre un menú u otro panel ya no encoge al pulsarlo: el panel podía quedarse desplazado respecto a él.
- @jotis-me/tokens@0.18.1

## 0.18.0

### Minor Changes

- c4e4b50: Los componentes responden con movimiento, siempre en 260 ms o menos, sin retrasar ninguna acción e inmediato con `prefers-reduced-motion`: los botones ceden al pulsarlos, el indicador de `Tabs` y `ButtonGroup` se desliza, las marcas de `Checkbox`, `Radio`, `RadioGroup` y `MultiSelect` se dibujan, y `Accordion`, `Disclosure` y los submenús de `SidebarNav` y `MarketingNav` se despliegan. `Modal`, `Slideout`, `CommandMenu`, `Tooltip`, los avisos y los paneles flotantes entran y salen, y `ProgressBar` y `ProgressCircle` avanzan hasta su valor. El nuevo `AnimatedNumber` hace lo mismo con cualquier cifra: `<MetricCard value={<AnimatedNumber value={1284.5} format={{ style: "currency", currency: "EUR" }} />} />`.
  
  No hay que cambiar código. Lo que puede afectarte:
  
  - En un navegador, `Modal`, `Slideout`, `CommandMenu`, los paneles flotantes y los avisos siguen en la página hasta 260 ms después de cerrarse. Un test de navegador que compruebe que ya no están tiene que esperar (`await expect(dialog).toBeHidden()`). En jsdom se cierran al momento, como antes.
  - Playwright desplaza la página cuando reintenta un clic sobre algo que se mueve, y eso cierra una lista abierta. Si un test pulsa dentro de un panel recién abierto, lo más simple es probar sin movimiento: `use: { contextOptions: { reducedMotion: "reduce" } }`.
  - Para que se vea la salida de un `Modal` o un `Slideout`, déjalo montado y cambia `open`. Con `{abierto && <Modal />}` desaparece de golpe, como antes.
  - La respuesta cerrada de `Accordion` y los submenús con botón cerrados llevan `inert` en lugar de `hidden`.
  - Los avisos de `ToastProvider` miden siempre los 320 px de su ficha: antes, uno con poco texto se quedaba más estrecho.

### Patch Changes

- 1cdaf5c: Arreglos en las gráficas y en `AnimatedNumber`:
  
  - `BarChart` y `LineChart`: al pasar a menos datos, una selección que ya no existe deja de atenuar las demás barras y de salir en `onSelect`.
  - `BarChart`, `LineChart` y `RadarChart`: una serie oculta en la leyenda sigue oculta por su nombre cuando cambian las series. Antes se ocultaba la que ocupara su sitio.
  - `ActivityGauge`: con `format`, un dato que no es un número se escribe como cero y no como «NaN».
  - `RadarChart`: `max={0}` ya no repite la misma marca.
  - `AnimatedNumber`: el primer dato que llega tras un `NaN` sale al momento.
- @jotis-me/tokens@0.18.0

## 0.17.0

### Minor Changes

- 20ee51c: Las gráficas son nuevas y se pueden usar: al pasar, al tocar o con las flechas enseñan el valor de todas las series, y la leyenda muestra y oculta cada una. `BarChart` selecciona barras y las suma, `LineChart` mide un tramo y lo amplía, y `PieChart` y `ActivityGauge` fijan una parte. `onSelect`, `selected` y `defaultSelected` conectan una gráfica con el resto de la página. Admiten números negativos y los cambios de datos se animan.
  
  **Cambio que rompe.** Cambios que pueden afectarte:
  
  - Los colores de las series son otros (`seriesColors` pasa de seis a cinco) y se distinguen con daltonismo. Para conservar uno, pásalo en `color`.
  - `LineChart`, `BarChart`, `PieChart`, `RadarChart` y `ActivityGauge` son componentes de cliente. Desde una página de servidor de Next.js o en una isla de Astro, `format` tiene que ser un objeto: `format={{ style: "currency", currency: "EUR" }}`. En Astro, añade `client:load` o `client:visible` para que respondan; sin él se ve solo el dibujo.
  - `LineChart` y `BarChart` ocupan el ancho de su contenedor con el alto fijo de `height` (240), en lugar de escalarse, y debajo llevan una línea para el resumen. Con `interactive={false}` son solo el dibujo.
  - La leyenda de `PieChart` y `ActivityGauge` enseña también los valores y los porcentajes.
  - Sin `format`, los números llevan los separadores del idioma del catálogo.
  - `RadarChart` elige cuántos niveles pinta para que sean números redondos; con `levels` los fijas tú.

### Patch Changes

- Updated dependencies [20ee51c]
  - @jotis-me/tokens@0.17.0

## 0.16.2

### Patch Changes

- 0f037aa: `DatePicker` aplica la hora cuando es lo único que cambias al escribir. `VerificationCodeInput` admite pegar un código entero sobre otro y vuelve a llamar a `onComplete`. **Cambio que rompe:** `MultiSelect`, `TagInput` y `VerificationCodeInput` desactivados ya no se envían con el formulario, como cualquier campo de HTML: si contabas con recibir su valor, guárdalo aparte. `FileUpload` desactivado no deja quitar archivos, y escribe el tamaño en el idioma del catálogo. Un mensaje de `ChatBox` con mucha puntuación ya no frena la pantalla.
- @jotis-me/tokens@0.16.2

## 0.16.1

### Patch Changes

- 5753302: `Table` y `MessageInput` enseñan entero su borde, y `MessageInput` en foco lleva solo uno. `FilterMenu`, `FilterPanel`, `FilterBar` y las celdas `select` de `Table` usan la lista de `Select` en vez de la del navegador: si tus tests buscan un `combobox` ahí, ahora es un botón con su lista. `Banner` y `Pagination` se adaptan al ancho de su contenedor, no al de la ventana, y lo ocupan entero. `LaptopMockup` deja el mismo marco a los dos lados y redondea su pantalla.
- @jotis-me/tokens@0.16.1

## 0.16.0

### Minor Changes

- b84fae3: `Spotlight` **cambia de aspecto**: el anillo redondeado pasa a ser un marco de selección, recto y con un cuadradito blanco en cada esquina. Además: `ButtonGroup` enseña entero su borde, `TextEditor` en foco lleva solo el borde de marca, `Pager` ya no se estira en el móvil, `FilterBar` centra su icono en estrecho y `Modal` deja 24 px por debajo cuando no lleva `actions` (si tu contenido ya ponía ese margen, quítalo).
- 52c77f4: `DatePicker` sirve para toda fecha. Con una sola fecha pasa de botón a **campo donde se escribe** (cambia de aspecto en las apps que ya lo usan): pone las barras, deja pegar, avisa si la fecha no existe y se envía con el formulario (`name`). El calendario deja elegir mes y año, con buscador de años (pesa más: unos 40 kB, o 12 si la app ya usa `Select`), `time` pide una hora libre, y `min` y `max` ponen límites. En un rango también se pueden escribir las fechas en el panel.

### Patch Changes

- 16957a6: La lista de `Select` mide 288 px como mucho y se desplaza por dentro. Con muchas opciones ocupaba toda la pantalla.
- @jotis-me/tokens@0.16.0

## 0.15.1

### Patch Changes

- 2518bb0: `Checkbox` y `Radio` ya no mueven la página al marcarlos: la marca ocupa siempre su sitio y solo cambia su opacidad. Tampoco se mueve ya `Table` al seleccionar filas, y su cabecera con casilla mide 1 px menos. Quien los envolvía en `flex flex-col items-start` para evitarlo puede quitarlo.
- @jotis-me/tokens@0.15.1

## 0.15.0

### Minor Changes

- 60c0cc6: - `DatePicker`: nueva prop `onOpenChange`, para poder cerrar un `open` controlado. Con `range` ya no espera una hora para dejar aplicar.
  - Los iconos de línea no pasan de 24 px (`ICN-006`): las miniaturas de archivo de `ActivityFeed`, `Table`, `InlineCTA` y `Message`, y el botón de `VideoPlayer`.
  - `Pagination` ajusta la página actual cuando baja el total.
  - `FileUpload` aplica `accept` y `multiple` también a los archivos que se sueltan.
  - Las celdas `select` de `Table` siguen el valor de su fila cuando cambian las filas.
  - `CalendarView` ya no vuelve arriba en cada render.
  - `CommandMenu` busca sin distinguir tildes.
  - `TagInput` parte por comas lo que se pega.
  - `VideoPlayer` y el audio de `Message` dejan el botón en reproducir si el navegador rechaza la reproducción.
  - La cuenta atrás de `Banner` ya no da aviso de hidratación.
  - Los textos del directo dicen «1 mes», `formatBytes` salta de unidad al redondear y `CodeSnippet` no falla con `tabs` vacío.

### Patch Changes

- Updated dependencies [4e96fc8]
  - @jotis-me/tokens@0.15.0

## 0.14.1

### Patch Changes

- 71caf35: En pantallas táctiles, el texto de todos los campos mide 16 px, también con `size="sm"`, para que iOS no haga zoom al enfocarlos. Con ratón no cambia nada.
- Updated dependencies [8d822a4]
  - @jotis-me/tokens@0.14.1

## 0.14.0

### Minor Changes

- e90e95c: `Table`: `aria-label` da nombre a la tabla y a su región que se desplaza cuando no lleva `title`.

### Patch Changes

- @jotis-me/tokens@0.14.0

## 0.13.0

### Minor Changes

- 996e389: Componentes para montar una app sin escribirlos a mano: `ToastProvider` y `useToast` (cola de avisos con `Notification`, como mucho cinco), `CopyValue` (un valor con su botón de copiar) y `Container` (la caja de la página con los tokens `container-*`). `Dropdown` gana `triggerLabel`, el nombre accesible de su botón.
- 3d4da23: Los textos de los componentes salen de un catálogo que se puede cambiar. El paquete exporta `es` (todos los textos, en español), su tipo `Messages` y `RegulaMessages`, que los sustituye en una app entera o en parte: `<RegulaMessages messages={{ close: "Close" }}>`. Con `locale`, también cambian las fechas y los números de los calendarios, `NumberInput` y `ColorPicker`. Los componentes que se pintan en el servidor no ven el proveedor: sus textos se cambian con `labels` o con su prop.
  
  - Ganan `labels`: `ActivityFeed`, `ActivityGauge`, `Banner`, `CalendarView`, `CodeSnippet`, `ExampleCard`, `MetricCard`, `RadarChart`, `SectionLabel` y `Spinner`. Y más claves en los de `ChatBox`, `ColorPicker`, `FilterBar`, `Message` y `Table`. `Modal` y `Slideout` ganan `closeLabel`.
  - Los plurales siguen las reglas del idioma y los recuentos llevan separador de millares.
  - `defaultStrings` y `Strings` siguen, como alias de `es` y `Messages`, pero quedan obsoletos. **Cambio que rompe:** salen del catálogo las claves que ningún componente usaba (`you`, `more`, `play`, `pause`, `mute`, `unmute`, `fullscreen`, `goal` y `counters`).
  
  Sin proveedor ni `labels`, los componentes dicen lo mismo que antes.

### Patch Changes

- Updated dependencies [7e0bd8f]
  - @jotis-me/tokens@0.13.0

## 0.12.0

### Minor Changes

- da6d811: Arreglos encontrados al usar Regula en una app Next.js real:
  
  - `CodeSnippet` gana la prop `plain`, que pinta el código sin colorear la sintaxis. Sirve para lo que no es código, como unas claves de recuperación. Los números de línea, las líneas destacadas, las pestañas y el botón de copiar funcionan igual.
  - `CardHeader` deja de pintar su propio fondo: ahora es el de la tarjeta que lo contiene. Antes tapaba el borde de la tarjeta (arriba y por los lados, si el borde era una sombra interior) y sus esquinas redondeadas, y había que poner `overflow-hidden`. Si lo tenías sobre un contenedor sin fondo, pon `bg-primary` en el contenedor.
  - `Alert` y `Notification` sin descripción, acciones ni barra de progreso centran el título con el icono. Con cualquiera de ellos, nada cambia.
  - `VerificationCodeInput` es fluido: si la fila no cabe, las casillas se encogen, cuadradas, y la cifra con ellas. Un código de 6 dígitos cabe en 280px. Con sitio, miden lo mismo que antes.
  - La documentación de `defaultValue` en `TextEditor` avisa de que se pinta como HTML tal cual, y de que hay que limpiarlo si lo escribió un usuario.

### Patch Changes

- @jotis-me/tokens@0.12.0

## 0.11.1

### Patch Changes

- c6cd633: Sube los mínimos de `react-aria-components` a la 1.23.0 y de `tailwind-merge` a la 3.7.3.
- @jotis-me/tokens@0.11.1

## 0.11.0

### Minor Changes

- ee6a3df: `PageHeader` y `StreamScene` ganan la prop `headingLevel` (de 1 a 6, 1 por defecto), que cambia la etiqueta del encabezado de su título sin cambiar su aspecto. Sirve cuando el componente va dentro de una página que ya tiene su `<h1>`: con `headingLevel={2}` el título es un `<h2>`. Sin la prop, nada cambia.

### Patch Changes

- @jotis-me/tokens@0.11.0

## 0.10.1

### Patch Changes

- 0a279e8: Los tokens (`colors`, `spacing`, `type`…) y sus tipos llevan una descripción en el editor, y `hues` y `ALERT_BASE` también. No cambia su uso.
- 8d63bd0: Todas las props de los componentes llevan una descripción en el editor y en la ficha de la guía. Las nuevas están en inglés y las anteriores siguen en español hasta que se traduzcan. No cambia ningún tipo.
- f9e5695: Los textos que pintan los componentes usan el guión simple como separador: el rango de `CalendarView` y de `DatePicker` (`6 oct 2026 - 17 oct 2026`, `10:00-11:30`), la línea corta de los eventos del directo (`Donación - 5,00 €`), el recuento de `StreamPoll` y el título de los puntos de las gráficas. El `DatePicker` sin fecha muestra «-». El JSDoc de las props también separa los valores con «-».
- 0faaf63: `SocialButton` pasa las props de botón o de enlace a `Button` sin conversiones de tipo. No cambia su uso.
- Updated dependencies [0a279e8]
- Updated dependencies [1f7a046]
  - @jotis-me/tokens@0.10.1

## 0.10.0

### Minor Changes

- 6d9f2ca: `ChatBox` seleccionable dice qué hace el clic. Con `onSelect`, cada mensaje lleva a la derecha la chincheta con «Destacar»: con ratón sale al pasar por encima o con el foco, y en táctil se ve siempre la chincheta sola. El elegido lleva la raya de las líneas destacadas de `CodeSnippet` sobre un fondo de marca, y la marca «Destacado». El nombre accesible de cada mensaje empieza por la acción («Destacar el mensaje de lucia_88: …»). Los textos se cambian con la prop nueva `labels` (`select` y `selected`). Sin `onSelect`, `ChatBox` no cambia.

  Arreglos: `ChatBox` con `onSelect` ya no recorta los mensajes cuando no caben todos (en una ventana deslizante, al rotar la primera vez), y la marca solo quita sitio a la primera línea de cada mensaje. En `CodeSnippet`, el fondo de una línea destacada llega hasta el final aunque la línea no quepa en el bloque y se desplace.

### Patch Changes

- @jotis-me/tokens@0.10.0

## 0.9.0

### Minor Changes

- 29991d8: - Cuatro piezas de Stream para que el chat intervenga en pantalla:
  - `StreamPoll`: encuesta o predicción, con el avance de cada opción, el tiempo que queda (`seconds`) y el resultado.
  - `StreamCounter`: uno o dos contadores en fila.
  - `StreamPinnedMessage`: un mensaje del chat destacado.
  - `StreamMeter`: una barra de 0 a 100 sin cifras, con estado de lleno.
  - `redemption`, el canje de puntos de canal, en `StreamEventType`, con `reward` en `StreamAlert` y en `StreamEvents`.
  - `ChatBox`:
    - `onSelect` y `selectedId`, y `selectable` en cada mensaje, para elegir mensajes desde un panel de control.
    - Los enlaces del texto (`http://`, `https://` o `www.`) se ven subrayados y en el color de marca, sin poderse pulsar.
    - Las insignias, el nombre y los dos puntos van siempre en la misma línea, con las insignias centradas en altura con el nombre. Un mensaje largo parte después del nombre, no entre las insignias y el nombre ni a mitad de una palabra.

### Patch Changes

- @jotis-me/tokens@0.9.0

## 0.8.1

### Patch Changes

- da3cfe9: `StreamScene` admite `width`, el ancho del lienzo lógico (1920 por defecto; el alto sigue en 1080), para escenas que no son 16:9: para 3440×1440, `width={2580}` con `scale={4/3}`. `HeaderNav` admite `mobileActions`, que pinta `actions` también en la fila móvil, junto al botón de menú. En `ProgressSteps` con `onChange`, la descripción de cada paso sale del botón y va debajo, como su descripción accesible: lo visible del botón coincide con su nombre (WCAG 2.5.3).
- @jotis-me/tokens@0.8.1

## 0.8.0

### Minor Changes

- 9b2d21a: Seis componentes nuevos:
  - `CompareSlider`: dos capas con una línea que se arrastra o se mueve con el teclado para descubrir la de abajo.
  - `Spotlight`: un anillo de marca alrededor de un trozo de interfaz, con una nota opcional.
  - `Disclosure`: bloque plegable denso con título y acompañante, en `<details>` y sin JavaScript.
  - `ExampleCard`: un espécimen sobre el damero con su veredicto («Esto sí», «Esto no», «En lugar de», «Mejor») y un texto.
  - `IconTile`: baldosa con un icono y su nombre, que se puede elegir.
  - `TokenSwatch`: un token de color con su valor claro y oscuro a la vez, en fila o en tarjeta, con su utilidad para copiar.
- 9775c65: Ocho variantes nuevas, todas opcionales:
  - `HeaderNav`: `fullWidth`, la cabecera a todo el ancho en lugar de centrada a 1.280 px.
  - `Tabs`: con `href` en todos sus elementos, es una navegación de enlaces con `aria-current`, sin `tablist`.
  - `Carousel`: `type="strip"`, una tira que se desliza con `scroll-snap`, sin flechas ni JavaScript, y `slideWidth`.
  - `Toggle`: acepta `aria-label` y `aria-labelledby`.
  - `labelAside` en `Input`, `Textarea`, `Select`, `MultiSelect`, `NumberInput`, `TagInput`, `VerificationCodeInput` y `Toggle`: un nodo al final de la fila de la etiqueta, fuera del `<label>`.
  - `CodeSnippet`: `highlight`, las líneas que se destacan, en el código o en cada pestaña.
  - `CommandMenu`: `defaultQuery`, el texto con el que se abre el buscador.
  - `Slideout`: `side="bottom"`, una hoja inferior.
- a39a147: **Cambio que rompe:** los iconos pasan a ser los de Untitled UI. `@jotis-me/icons` desaparece (queda obsoleto en npm) y su contenido se reparte entre los paquetes oficiales de Untitled UI (MIT) y `@jotis-me/assets`, que es nuevo. Es una versión con cambios incompatibles.

  **Qué cambia**
  - `@jotis-me/react` trae `@untitledui/icons` como dependencia y ya no depende de `@jotis-me/icons`. Las props de icono (`icon`, `iconLeading`, `iconTrailing`, `iconOnly`, `trailing`…) aceptan un componente (`iconLeading={Plus}`) o un nodo ya pintado (`iconLeading={<Plus size={16} />}`), no un nombre en cadena (`iconLeading="plus"` es ahora un error de tipos). Desaparecen `Icon`, `IconName` e `iconNames`; se exportan los tipos `IconProp`, `IconComponent` e `IconComponentProps`.
  - El icono de app (`appIconSvg`, `apps`, `validateApps`, `hues`…) está en `@jotis-me/react`, también como entrada sin React: `@jotis-me/react/app-icon`.
  - `@jotis-me/assets` publica lo que Untitled UI no trae: logos de terceros (`/logos`), iconos de pago (`/payments`), cursores (`/cursors`), trazos a mano (`/hand-drawn/*`), texturas (`/patterns/*`) y los ficheros de favicon y PWA de cada app (`/app-icons/*`), con los mismos nombres de fichero.
  - La web: las cards de `/components/` vuelven a mostrar una captura, el ejemplo interactivo ya no tiene la fila «Tipos» (todo se cambia con los controles de propiedades, que ahora también ofrecen los valores del Figma que antes solo daban los atajos) y las galerías de `/icons/` leen de los paquetes nuevos.

  **Cómo migrar**

  | Antes (`0.7`)                                                 | Ahora                                                                           |
  | ------------------------------------------------------------- | ------------------------------------------------------------------------------- |
  | `icon="search-lg"`, `iconLeading="plus"`                      | `icon={SearchLg}`, `iconLeading={Plus}` (de `@untitledui/icons`)                |
  | `<Icon name="calendar" title="Fecha" />`                      | `<Calendar role="img" aria-label="Fecha" aria-hidden="false" />`                |
  | `<Icon name="loading-02" spin />`                             | `<Loading02 className="animate-spin motion-reduce:animate-none" />`             |
  | `IconRocket02` de `@jotis-me/icons`                           | `Rocket02` de `@untitledui/icons`                                               |
  | `@jotis-me/icons/svg/*.svg`                                   | Sin SVG sueltos: los iconos son componentes y en Astro se pintan en el servidor |
  | `@jotis-me/icons/logos`, `/payments`, `/cursors`              | `@jotis-me/assets/logos`, `/payments`, `/cursors`                               |
  | `@jotis-me/icons/app-icons/*`, `/hand-drawn/*`, `/patterns/*` | `@jotis-me/assets/app-icons/*`, `/hand-drawn/*`, `/patterns/*`                  |
  | `appIconSvg` de `@jotis-me/icons/app-icon`                    | `appIconSvg` de `@jotis-me/react/app-icon`                                      |
  | `FlagSpainCircle` de `@jotis-me/icons/flags`                  | `FlagEs` de `@untitledui/country-flags` (código ISO, solo en círculo)           |
  | `FileDocumentPdf` de `@jotis-me/icons/files`                  | `<FileIcon type="pdf" />` de `@untitledui/file-icons`                           |

  `bun run scripts/migrate-icons.ts <rutas>` (en el repo de Regula) hace el cambio de nombres por componentes: pasa `icon="x"` a `icon={X}` y `<Icon name="x" />` a `<X />` con su importación.

  **Dos cosas a tener en cuenta**
  - Un componente es una función y no cruza de un Server Component de Next.js, ni de un `.astro` a una isla (`client:*`): ahí pasa el nodo (`<Plus size={16} />`) o monta el componente en un `.tsx` de cliente. Un nodo se pinta con su propio tamaño: ponle `size`.
  - Se eliminan sin sustituto: las banderas en cuadrado y rectángulo (Untitled UI solo trae el círculo, 234 frente a las 261 de antes), las variantes de carpeta (marca, gris, ruido, transparente, abierta y cerrada) y los iconos de archivo que `@untitledui/file-icons` no tiene. Tres iconos de línea no existen en `@untitledui/icons`: `align-top-01` (`AlignTopArrow01`), `align-top-02` (`AlignTopArrow02`) y `help-hexagon` (`HelpOctagon`, el más parecido).
- 2bf31d8: - `CopyTooltip`: prop `onCopyError`. Con ella, cuando una copia falla el componente no pinta su burbuja y avisa a quien la pasa, para dar el aviso con una `Notification` de error que no se cierre sola.
  - `CodeSnippet`: si el navegador no deja copiar, el botón ya no confirma «Copiado»: avisa del fallo al `CopyTooltip` de la página.
  - `Carousel` con `type="strip"`: la tira se puede enfocar con el teclado para desplazarla.
- 5105804: - `SidebarNav`: prop `disclosure` (`"script"` por defecto, `"native"`). Con `"native"`, cada elemento con `children` de los tipos `simple`, `sections-dividers` y `sections-subheadings` es un `<details>` que se abre y se cierra sin JavaScript; en `dual-tier` y `slim` se ignora.
  - `ProgressSteps`: props `onChange(index)`, que hace de cada paso un botón, y `children`, una función que pinta el contenido del paso actual (bajo su título en vertical, bajo la lista en horizontal).

### Patch Changes

- Updated dependencies [a39a147]
- Updated dependencies [5105804]
  - @jotis-me/tokens@0.8.0

## 0.7.0

### Minor Changes

- f45e9b0: Cobertura completa del Figma «Yoruverse UI v8.0»: 27 componentes nuevos y las variantes que faltaban en los existentes. El catálogo pasa a 121 componentes en 12 grupos, con el grupo nuevo «Web de marketing». Todo es retrocompatible: sin las props nuevas, cada componente pinta el mismo HTML que antes.

  **Componentes nuevos**
  - Identidad y valoraciones: `AvatarProfilePhoto`, `CheckIcon`, `CheckItem`, `Rating` (relleno parcial, «4,5 de 5») y `RatingBadge`.
  - Botones de redes y tiendas: `SocialButton` (Google, Facebook, Apple, X, Figma y Dribbble, en tres temas), `SocialButtonGroup` y `AppStoreBadge` (Google Play, App Store, Mac App Store, Galaxy Store y AppGallery).
  - Gráficas: `ActivityGauge`, `RadarChart` y `ChartMarker`, que también se puede usar en `LineChart` y `BarChart` con `marker`.
  - Color y filtros: `ColorPickerDropdown` (seis disparadores que abren el selector en un popover), `FilterMenu` (constructor de condiciones) y `FilterPanel` (filtros en un panel lateral).
  - Fondos y dispositivos: `BackgroundOverlay`, `ScreenMockup` (3:2 en seis tamaños y moderno), `LaptopMockup` y `PhoneMockup`.
  - Web de marketing: `MarketingNav` (navegación con menús de varios tipos y versión flotante), `Footer`, `BlogPostCard`, `SubscribeCard`, `PricingCard` (diez tipos), `JobPostCard`, `Accordion` (con teclado), `TeamMemberCard` (siete tipos) y `Testimonial`.

  **Variantes nuevas en componentes existentes**
  - `Avatar`: insignias de verificado, número y empresa, y estado. `AvatarGroup`: botón de añadir. `Badge`: bandera, avatar, X y solo icono. `Tag`: bandera, avatar, punto, contador y casilla.
  - `ButtonGroup`: iconos, solo icono y punto. `CloseButton`: fondo oscuro. `Button` e `iconOnly` aceptan un icono ya pintado.
  - `Dropdown`: buscador, integraciones y los selectores de cuenta. `Input`: tarjeta de pago, botón detrás, fecha y hora y archivo. `Textarea`: etiquetas dentro o fuera y `size="sm"`. `Select`: búsqueda, iconos, avatares, puntos y etiquetas. `RadioGroup`: los seis tipos del Figma. `ProgressBar` y `Slider`: etiquetas y rango. `TextEditor`: barra flotante y tamaños. `VideoPlayer`: tres tamaños.
  - `ActivityFeed`: divisores (`connector` sigue como alias) y tipo mensajes. `Notification`: los nueve tipos. `SidebarNav`: dos niveles, estrecha, secciones, tarjetas destacadas (`SidebarCards`) y cuenta. `Breadcrumbs`: divisor y cuatro tipos. `Pagination`: seis tipos con `align`, y forma.
  - `CalendarView`: vistas de semana y día. `LineChart` y `BarChart`: leyenda y marcador. `ColorPicker`: los doce tipos y los modelos Hex, RGB, CSS, HSL y HSB. `DatePicker`: rango, fecha sola y horas.
  - `ContentDivider`, `FileUpload`, `InlineCTA`, `Message`, `MessageInput`, `MetricCard`, `PageHeader`, `SectionHeader`, `Table` (celdas, orden, selección), `FilterBar`, `TreeView`, `Tabs`, `CodeSnippet`, `BackgroundPattern`, `CreditCard` (trece temas), `BrowserFrame`, `FeaturedIcon` y `Carousel` (`arrowStyle`): las variantes del Figma.
  - `Modal`: `align`, `media`, `footerStart` y `dividers`. `Slideout`: `icon` y `footerStart`. Con ellos, la web monta los 51 tipos de Modal y los 23 de Slideout del Figma como composiciones para copiar.

  Las props de icono aceptan el nombre de un icono del núcleo o cualquier icono de `@jotis-me/icons` ya pintado, sin cargar el set entero.
- 1516a94: `HeaderNav` gana el tipo `underline` (una fila con la sección actual subrayada, la cabecera de una web de documentación) y la prop `mobileBar`, que sustituye al botón de menú y al panel móvil integrados por los de quien usa el componente. Sin ellas, el HTML no cambia.

### Patch Changes

- 2d5ee33: `TreeView`: el texto de apoyo (`meta`) de la fila elegida pasa de `text-quaternary` a `text-tertiary`, porque sobre el fondo de la fila elegida no llegaba a 4,5:1 de contraste en el tema claro.
- Updated dependencies [c328f41]
  - @jotis-me/icons@0.7.0
  - @jotis-me/tokens@0.7.0

## 0.6.0

### Minor Changes

- 197f8f0: Variantes menores del Figma, fase 3: tres componentes nuevos y el catálogo pasa de 91 a 94.
  - `BadgeGroup`: un badge dentro de otro con un mensaje («Nuevo · Hemos publicado…»), delante o detrás, en `pill` o `modern`, cinco colores y `md`/`lg`. Con `href` u `onClick` es un enlace o un botón con flecha.
  - `SectionLabel`: el título de una sección de ajustes, con marca de obligatorio, icono de ayuda, texto de apoyo y acciones debajo, en `sm` y `md`.
  - `ButtonUtility`: botón pequeño de solo icono (`xs`, `sm`; `secondary`, `tertiary`) que dice qué hace en un tooltip.

  Y en los que ya había, sin cambiar lo de antes:
  - `Spinner` gana `variant`: `line-spinner` (arco largo, sin pista) y `dot-circle` (dieciséis puntos que se desvanecen).
  - `EmptyState` gana `media` con las ocho cabeceras del Figma (ilustraciones de nube, caja, documentos y tarjeta; archivo; carpeta; carpeta translúcida; usuarios en círculos y en fila; integraciones, con los avatares o logos que le pases en `items`) y `size` (`sm`, `md`, `lg`). Sin las props nuevas se ve igual que antes. Pesa más: sus dibujos lo llevan de unos 22 a unos 40 kB en gzip.

### Patch Changes

- Updated dependencies [a9768ec]
  - @jotis-me/icons@0.6.0
  - @jotis-me/tokens@0.6.0

## 0.5.0

### Minor Changes

- a375e45: Dropdown admite elección única: con `selectedValue` el menú elige una opción entre varias, marcada con un check a la derecha y anunciada como `menuitemradio` con `aria-checked`. Cada opción lleva su `value` y `onSelectionChange(value)` avisa al elegir y cierra el menú. Sin `selectedValue`, el menú de acciones se comporta como siempre.
- 71d7816: Navegación y progreso del Figma, fase 2: siete componentes nuevos y el catálogo pasa de 84 a 91.

  **Cambio que rompe: `Select`.** Deja de ser el menú nativo del navegador y pasa a ser el del Figma, una lista bajo el campo hecha con el `Select` de React Aria. Su `onChange` ya no recibe el evento del `<select>`, sino el valor elegido: donde leías `event.target.value`, pasa a leer el argumento (`onChange={(valor) => …}`). El resto (`value`, `defaultValue`, `name`, `disabled`, `placeholder`, `size`) sigue igual, y el valor sigue viajando en un formulario con `name`. Pesa más: la lista de React Aria lleva `Select` de unos 25 a unos 85 kB en gzip (como `Dropdown` o `MultiSelect`), y con él `Input` (por `leadingSelect` y `trailingSelect`), `Tabs` y lo que usa un campo (`Banner`, `FilterBar`, `SidebarNav`, `ColorPicker`).

  Componentes nuevos:
  - `ProgressSteps`: los pasos de un proceso (completo, actual, pendiente) en cinco tipos (`icons-centered`, `icons-text`, `text-line`, `minimal`, `minimal-connected`), con marcadores de check, número o icono, tamaños `sm` y `md` y orientación horizontal o vertical.
  - `ProgressCircle`: progreso en círculo o semicírculo, con su valor y una etiqueta, de `xxs` a `lg`. Se pinta en el servidor.
  - `PaginationDots`: puntos o rayas que dicen en qué página estás, en `md` y `lg`, con o sin marco; con `onChange` llevan a otra página.
  - `Carousel`: pasa diapositivas con flechas, puntos, ← y → y deslizando el dedo; las diapositivas ocultas quedan inertes.
  - `HeaderNav`: la cabecera de una app en cuatro tipos (`simple`, `dual-tier`, `tabs` y `centered`), con su menú móvil, que abre un panel desde la izquierda.
  - `ContextMenu`: menú del botón derecho (o de Mayús+F10 y la tecla de menú) sobre una zona, con atajos, iconos, grupos con check o punto y submenús.
  - `HelpIcon`: el icono de ayuda de 16px que abre un tooltip al pasar el ratón o enfocarlo.

  Y variantes nuevas, sin cambiar lo que ya había:
  - `Select` e `Input` (`leadingSelect` y `trailingSelect`): opciones con texto de apoyo, icono, avatar o punto delante y un check en la elegida.
  - `Tabs`: `orientation="vertical"` (por debajo de `lg` pasa a un desplegable) y los tipos `button-minimal` y `line`.
  - `Tooltip`: `placement` (arriba, abajo, izquierda o derecha) y `arrow` (centrada, al principio, al final o sin flecha).
  - `Slideout`: `side="left"` para abrirlo desde la izquierda.
  - Los campos con foco (`Input`, `Select`, `Textarea`, `NumberInput`, `TagInput`, `MultiSelect`, `VerificationCodeInput`) llevan solo el borde de 2px de marca, sin el anillo exterior que se sumaba con teclado y se veía como un borde doble.
- a27c3e8: Seis piezas de la web de documentación pasan al paquete, y el catálogo crece de 78 a 84 componentes:
  - `TransparencyGrid`: fondo de damero que indica transparencia y sigue el tema, en cuadros de 8 o 16px.
  - `ScaledPreview`: pinta una pieza a su ancho real y la encoge para que quepa en una caja, sin JavaScript.
  - `Kbd`: tecla o atajo con dos variantes, `menu` (la de los atajos de Dropdown y CommandMenu, que ya existía privada) y `field` (la pista «Ctrl K» de un campo de búsqueda).
  - `LinkCard`: card cuyo enlace cubre toda su superficie, con una vista previa opcional inerte y fuera del enlace.
  - `Pager`: navegación «Anterior y siguiente» al final de una página.
  - `CopyTooltip` y el hook `useCopy`: copiar al portapapeles con una burbuja «Copiado», como la de `Tooltip`, junto al elemento pulsado. `CodeSnippet` conserva su propia confirmación.

### Patch Changes

- 0c76166: CommandMenu: con el foco en el buscador, la opción activa lleva también el anillo de foco.

  Bordes que tapaban los fondos de dentro: CodeSnippet (columna de números y pestañas), CalendarView (fila de los días de la semana, días de otro mes y la fecha de la cabecera) y CommandMenu (pie) llevan ahora un borde de verdad en lugar de una sombra interior, así que se ve entero.
- Updated dependencies [858d806]
  - @jotis-me/icons@0.5.0
  - @jotis-me/tokens@0.5.0

## 0.4.0

### Minor Changes

- ebf83b3: Formularios del Figma, fase 1. Cuatro componentes nuevos:
  - `NumberInput`: campo numérico con botones para restar y sumar, en horizontal o vertical, con mínimo, máximo, paso y formato `es-ES`.
  - `TagInput`: convierte lo escrito en etiquetas con Enter o coma, dentro o debajo del campo.
  - `VerificationCodeInput`: código de 4 o 6 dígitos, una casilla por dígito, con pegado, autocompletado (`one-time-code`) y `onComplete`.
  - `MultiSelect`: varias opciones con buscador y casillas; el campo resume lo elegido y la lista trae «Restablecer» y «Elegir todo».

  Y variantes nuevas, sin cambiar lo que ya había:
  - `Input`: `prefix` (texto fijo delante), `leadingSelect` / `trailingSelect` (desplegable nativo dentro del campo) y botón para mostrar la contraseña con `type="password"` (`revealable`, `revealLabels`). `Input` pasa a ser componente de cliente; un campo de texto se sigue pintando igual en el servidor.
  - `RadioGroup`: `appearance="card"` (opciones en tarjetas con `media` y `supporting`) e `indicator`.
  - `Toggle`: `variant="slim"`.

### Patch Changes

- cee0e19: `Dropdown` abierto de inicio (`defaultOpen`) ya no repite ids ni deja referencias ARIA rotas en el HTML de servidor. El panel en línea iba dentro del `MenuTrigger` de React Aria y cada opción recibía las props del botón (su `id`, `aria-controls`, `aria-haspopup`…). Ahora va fuera, y la etiqueta, la descripción y el atajo de cada opción van en sus huecos de React Aria. El aspecto y el comportamiento no cambian: el botón sigue cerrando el menú abierto de inicio y elegir una opción lo cierra.
- @jotis-me/icons@0.4.0
  - @jotis-me/tokens@0.4.0

## 0.3.0

### Minor Changes

- 94ffbf3: Scaena entra en la suite: `apps.scaena` / `appIcons.scaena` (`Sc`, tono `lime`), con sus SVG y PNG en `dist/app-icons/` y `app="scaena"` en `AppIcon`. `lime` no bloquea ningún tono libre: sus vecinos (`yellow` y `green`) ya estaban vetados.

### Patch Changes

- Updated dependencies [94ffbf3]
  - @jotis-me/icons@0.3.0
  - @jotis-me/tokens@0.3.0

## 0.2.0

### Minor Changes

- f691517: Regula entra en la familia de iconos de app: `AppIcon app="regula"` pinta "Re" en `fuchsia`. `@jotis-me/icons` publica sus SVG, favicon y PNG en `app-icons/regula-*`. Como `purple` y `pink` son vecinos de `fuchsia`, dejan de valer para una app nueva.

### Patch Changes

- 7749e46: `BrowserFrame`: el área de contenido es una región con foco (`tabIndex={0}`, `<section>` con la dirección como nombre y anillo de foco), para que una pantalla que no cabe se pueda desplazar con el teclado. Antes, a anchos estrechos, axe lo marcaba como región desplazable sin foco.
- cd49f95: `Checkbox`: con `indeterminate`, `aria-checked="mixed"` se pone al montar, junto con la propiedad `indeterminate` de la casilla. Antes, el HTML de servidor anunciaba "mixed" en una casilla nativa que hasta hidratar no lo estaba.
- 815df97: `ColorPicker`: la barra de tono tiene nombre propio («Tono», cambiable con `hueLabel`). Antes, en el HTML de servidor, su `aria-labelledby` apuntaba a una etiqueta que no existía hasta hidratar.
- Updated dependencies [f691517]
  - @jotis-me/icons@0.2.0
  - @jotis-me/tokens@0.2.0

## 0.1.0

### Minor Changes

- 060d186: Primera versión pública del sistema de diseño de la suite jotis.me: tokens semánticos en claro y oscuro con su tema de Tailwind v4 y las fuentes de la suite; los 81 iconos de línea como componentes React y SVG sueltos, con los iconos de app y los adornos; y los 74 componentes de la guía en React, compatibles con Next.js (App Router) y Astro.

### Patch Changes

- Updated dependencies [060d186]
  - @jotis-me/tokens@0.1.0
  - @jotis-me/icons@0.1.0
