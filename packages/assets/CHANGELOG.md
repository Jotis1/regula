# @jotis-me/assets

## 1.0.0-beta.2

2027-01-01

No changes in this release.

## 1.0.0-beta.1

2027-01-01

No changes in this release.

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

### Patch Changes

- 28acca2: El README dice el gris nuevo de `text-primary` en claro, `#18181b`. Los archivos no cambian.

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

No changes in this release.

## 0.23.0

2026-12-27

### Minor Changes

- f795dae: Iter entra en la suite: `app="iter"` en `AppIcon`, con las letras `It` y el tono `rose`, y sus SVG y PNG en `dist/app-icons/`.

## 0.22.0

2026-12-27

No changes in this release.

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

No changes in this release.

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

- 44e64f9: El generador de assets usa un solo ayudante para los nombres. Lo publicado no cambia.

## 0.14.1

No changes in this release.

## 0.14.0

No changes in this release.

## 0.13.0

No changes in this release.

## 0.12.0

No changes in this release.

## 0.11.1

No changes in this release.

## 0.11.0

No changes in this release.

## 0.10.1

### Patch Changes

- 2670017: Las entradas `logos`, `payments` y `cursors` exportan cada nombre uno a uno, en lugar de `export *`. No cambia lo que se puede importar.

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

## 0.7.0

### Minor Changes

- c328f41: El set completo de iconos del Figma y cuatro entradas nuevas de recursos en color.

  **Cambio que rompe: `Icon name`, `IconName` e `iconNames` pasan a ser el núcleo.** El paquete pasa de 82 a 1.172 iconos de línea, pero `<Icon name="…" />` sigue aceptando solo los 82 de antes, con los mismos nombres y los mismos dibujos: son los que usan los componentes de `@jotis-me/react`, y así `Icon` no arrastra el set entero. Los otros 1.090 son componentes sueltos que un bundler deja fuera si no se importan, y cada uno lleva su propio dibujo: `import { IconRocket02 } from "@jotis-me/icons"`. `allIconNames` lista los 1.172, y hay un SVG de cada uno en `@jotis-me/icons/svg/<nombre>.svg`. Si escribías `name="rocket-02"` o similar con un nombre nuevo, ahora no compila: usa su componente. Las props de icono de `@jotis-me/react` aceptan también ese componente ya pintado.

  Entradas nuevas, aparte de la principal, cada una con un componente suelto por recurso y un SVG en `@jotis-me/icons/<entrada>/<nombre>.svg`:
  - `@jotis-me/icons/flags`: 261 países y regiones en círculo, cuadrado y rectángulo (`FlagSpainCircle`, `FlagCanaryIslandsRectangle`). El nombre es el del país o la región, no el código ISO: Portugal y las Azores comparten PT, Italia y Cerdeña IT, y 11 regiones no tienen.
  - `@jotis-me/icons/payments`: 56 métodos de pago en `sm` y `md` (`PaymentVisaMd`, `PaymentApplePaySm`).
  - `@jotis-me/icons/files`: 153 tipos de archivo, por extensión y genéricos, en default, gray y solid (`FileDocumentPdf`, `FileDesignFigGray`), y 8 carpetas (`FolderBrandOpen`).
  - `@jotis-me/icons/logos` suma el set `store`: las insignias de Google Play, App Store, Mac App Store, Galaxy Store y AppGallery, en relleno y en contorno (`StoreAppStoreLogo`, `StoreGooglePlayOutlineLogo`); el contorno toma el color del texto. Son las de `AppStoreBadge`.
  - `@jotis-me/icons/cursors`: 50 cursores, los clásicos y los de macOS 26 (`CursorHandGrab`, `CursorMacosResizeNorthSouth`), que sirven de `cursor` en CSS con el punto activo que pongas tú.

  Sin `title` son decorativos; con `title`, una imagen con ese nombre. La entrada principal no exporta ninguno de estos recursos. Los emojis del Figma no se incluyen: son PNG con el arte de emoji de Apple.

  El paquete pasa de 2,98 a 9,24 MB sin comprimir (597 a 2.827 ficheros) y de 1,03 a 2,78 MB comprimido. Lo que cargas en tu app es solo lo que importas.

## 0.6.0

### Minor Changes

- a9768ec: Logos de servicios de terceros en una entrada nueva, `@jotis-me/icons/logos`: los 232 de apps («App icons» del Figma), los 16 de integraciones (Next.js, React, Tailwind CSS, GitHub, Claude…) y los 34 sociales, estos dos en color y en gris. Cada uno es un componente suelto (`AppZapierLogo`, `SocialGithubLogo`, `SocialGithubLogoGray`…) que un bundler deja fuera si no se importa, y un SVG en `@jotis-me/icons/logos/<set>/<nombre>.svg` para Astro o HTML sin JavaScript. Sin `title` son decorativos; con `title`, una imagen con ese nombre. Los grises de un solo color siguen el color del texto (`currentColor`). La entrada principal no cambia. El paquete pasa de 1,37 a 2,91 MB sin comprimir (los 332 SVG y sus componentes); lo que cargas en tu app es solo el logo que importes.

## 0.5.0

### Minor Changes

- 858d806: Icono nuevo `monitor-01` (pantalla), del archivo de Figma, para representar «Sistema» en el selector de tema. El set pasa de 81 a 82 iconos.

## 0.4.0

No changes in this release.

## 0.3.0

### Minor Changes

- 94ffbf3: Scaena entra en la suite: `apps.scaena` / `appIcons.scaena` (`Sc`, tono `lime`), con sus SVG y PNG en `dist/app-icons/` y `app="scaena"` en `AppIcon`. `lime` no bloquea ningún tono libre: sus vecinos (`yellow` y `green`) ya estaban vetados.

## 0.2.0

### Minor Changes

- f691517: Regula entra en la familia de iconos de app: `AppIcon app="regula"` pinta "Re" en `fuchsia`. `@jotis-me/icons` publica sus SVG, favicon y PNG en `app-icons/regula-*`. Como `purple` y `pink` son vecinos de `fuchsia`, dejan de valer para una app nueva.

## 0.1.0

### Minor Changes

- 060d186: Primera versión pública del sistema de diseño de la suite jotis.me: tokens semánticos en claro y oscuro con su tema de Tailwind v4 y las fuentes de la suite; los 81 iconos de línea como componentes React y SVG sueltos, con los iconos de app y los adornos; y los 74 componentes de la guía en React, compatibles con Next.js (App Router) y Astro.
