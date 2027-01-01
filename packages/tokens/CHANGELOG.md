# @jotis-me/tokens

## 1.0.0-beta.2

2027-01-01

No changes in this release.

## 1.0.0-beta.1

2027-01-01

### Major Changes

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

## 0.31.0

2026-12-31

### Patch Changes

- 8e4b762: La descripción de cada componente que enseña el editor está en inglés, como ya lo estaban las de sus props.
  
  **English**
  
  The description of each component that the editor shows is in English, as those of its props already were.

## 0.30.0

2026-12-30

No changes in this release.

## 0.29.0

2026-12-30

### Minor Changes

- fa10786: Los grises pasan de la escala `neutral` de Tailwind a `zinc`, que se ve menos marrón junto a la marca.
  
  - Tokens: cada gris cambia al mismo escalón de `zinc`, en claro y en oscuro. Los nombres son los mismos, también `utility-neutral-*`. Si copiaste un hexadecimal a mano, como `#171717`, cámbialo por su token.
  - `CreditCard`, `TokenSwatch` y el icono de app en `mono`: los mismos grises nuevos.
  - `TextEditor`: su paleta también. Un texto ya guardado conserva su color, pero su muestra ya no sale marcada.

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

## 0.27.0

2026-12-30

No changes in this release.

## 0.26.0

2026-12-29

No changes in this release.

## 0.25.0

2026-12-29

No changes in this release.

## 0.24.0

2026-12-29

### Minor Changes

- d59b814: Las piezas grandes son más redondas y las casillas se quedan como estaban.
  
  - Radios: `radius-md` pasa de 6 a 8 px, `radius-lg` de 8 a 10, `radius-xl` de 12 a 14, `radius-2xl` de 16 a 18 y `radius-3xl` de 24 a 26. También cambian `rounded-md` a `rounded-3xl` en tu app.
  - `Checkbox`: conserva sus 4 y 6 px.
  - `BadgeGroup`: el de tipo `modern` conserva su forma.

### Patch Changes

- 8fb87ce: Los estilos de base traen también el suavizado de letra y el color de marca en los controles nativos del navegador.
  
  - El suavizado solo se nota en Mac: la letra sale algo más fina. Si tu `<body>` lleva `antialiased`, ya puedes quitarlo.
  - Una casilla o un control deslizante nativos salen en el color de marca, y no en azul.

## 0.23.0

2026-12-27

### Minor Changes

- 2a2ff27: El texto que se selecciona lleva el color de la marca y no el azul del navegador, en claro y en oscuro.
  
  - Llega con los estilos, sin cambiar nada. Una app puede poner otro con su propio `::selection`.

## 0.22.0

2026-12-27

### Patch Changes

- 68843cd: El texto de un campo vacío se lee bien en oscuro: `text-placeholder` pasa de 4,2:1 a 7,7:1 en ese tema.

## 0.21.0

No changes in this release.

## 0.20.0

No changes in this release.

## 0.19.0

No changes in this release.

## 0.18.1

No changes in this release.

## 0.18.0

No changes in this release.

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

## 0.16.2

No changes in this release.

## 0.16.1

No changes in this release.

## 0.16.0

No changes in this release.

## 0.15.1

No changes in this release.

## 0.15.0

### Patch Changes

- 4e96fc8: `tokens.json` nombra en `type.fonts` el fichero de Bricolage Grotesque que el paquete publica de verdad, `fonts/BricolageGrotesque-Variable-latin.woff2`.

## 0.14.1

### Patch Changes

- 8d822a4: El README enlaza a la norma de color en su dirección nueva, `/standards/color/`.

## 0.14.0

No changes in this release.

## 0.13.0

### Minor Changes

- 7e0bd8f: `brandCss("#0057b8")`, en `@jotis-me/tokens/brand`: el CSS que cambia los tokens de marca por los de otro color, en claro y en oscuro, con el contraste comprobado. Para apps hechas con Regula en el color de un cliente.

## 0.12.0

No changes in this release.

## 0.11.1

No changes in this release.

## 0.11.0

No changes in this release.

## 0.10.1

### Patch Changes

- 0a279e8: Los tokens (`colors`, `spacing`, `type`…) y sus tipos llevan una descripción en el editor, y `hues` y `ALERT_BASE` también. No cambia su uso.
- 1f7a046: La descripción de uso del espaciado de icono a texto dice `xs-md` con el guión simple.

## 0.10.0

No changes in this release.

## 0.9.0

No changes in this release.

## 0.8.1

No changes in this release.

## 0.8.0

### Minor Changes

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
- 5105804: Nueva clase `light-mode`, la pareja de `dark-mode`: devuelve los tokens de color y de sombra a su valor claro dentro de su contenedor, para enseñar un trozo claro dentro de una página oscura. La variante `dark:` de `theme.css` deja de aplicarse dentro de un `light-mode`. Un `dark-mode` dentro de un `light-mode` no está soportado.

## 0.7.0

No changes in this release.

## 0.6.0

No changes in this release.

## 0.5.0

No changes in this release.

## 0.4.0

No changes in this release.

## 0.3.0

No changes in this release.

## 0.2.0

No changes in this release.

## 0.1.0

### Minor Changes

- 060d186: Primera versión pública del sistema de diseño de la suite jotis.me: tokens semánticos en claro y oscuro con su tema de Tailwind v4 y las fuentes de la suite; los 81 iconos de línea como componentes React y SVG sueltos, con los iconos de app y los adornos; y los 74 componentes de la guía en React, compatibles con Next.js (App Router) y Astro.
