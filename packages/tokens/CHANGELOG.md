# @jotis-me/tokens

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
