# @jotis-me/react

![Componentes de Regula alrededor del lema «Busca antes de construir»](https://raw.githubusercontent.com/Jotis1/regula/main/.github/readme/regula-light.webp)

Los componentes de la suite jotis.me para Next.js y Astro, con Tailwind CSS v4. Trae consigo `@jotis-me/tokens` (colores, tipografía, fuentes) y `@untitledui/icons` (los iconos).

Documentación con ejemplos de cada componente: [regula.jotis.me](https://regula.jotis.me).

Esta es la beta de la 1.0. `--exact` guarda esa versión y no un rango. Sin `@beta`, `bun add` instala la última estable, que puede no tener algo de lo que leas aquí. Cómo subir de versión, en [Actualizar](https://regula.jotis.me/start/update/#probar-la-beta).

## Next.js (App Router)

```sh
bun add --exact @jotis-me/react@beta
bun add tailwindcss @tailwindcss/postcss
```

`postcss.config.mjs`:

```js
export default { plugins: { "@tailwindcss/postcss": {} } };
```

`app/globals.css`:

```css
@import "tailwindcss";
@import "@jotis-me/react/styles.css";
```

Impórtalo en `app/layout.tsx` y úsalos donde quieras:

```tsx
import { Button } from "@jotis-me/react";

export default function Page() {
	return <Button>Guardar</Button>;
}
```

Los componentes sin estado funcionan como Server Components. Los interactivos ya llevan `"use client"`: impórtalos también desde páginas de servidor.

Con `RegulaNext` en el layout, alrededor de la app, los enlaces de todos los componentes pasan a ser `next/link`: cambian de página sin recargarla y adelantan la carga de la siguiente. Vale también para los menús. `prefetch={false}` apaga esa carga por adelantado.

```tsx
import { RegulaNext } from "@jotis-me/react/next";

<body>
	<RegulaNext>{children}</RegulaNext>
</body>
```

Los componentes con una foto (`BlogPostCard`, `Testimonial`, `TeamMemberCard`, `InlineCTA`…) reciben la de `next/image`, que llena su hueco. En `sizes` va lo que ocupa la tarjeta:

```tsx
import { BlogPostCard } from "@jotis-me/react";
import Image from "next/image";
import mesa from "./mesa.webp";

<BlogPostCard
	title="La carta de otoño"
	href="/blog/carta"
	image={<Image src={mesa} alt="Una mesa junto a la ventana" fill sizes="400px" />}
/>
```

## Astro

```sh
bunx astro add react tailwind
bun add --exact @jotis-me/react@beta
```

Con Astro 5.2 o posterior, el primer comando instala React y Tailwind, los añade a `astro.config` y crea la hoja.

`src/styles/global.css`, importado desde tu layout, con la segunda línea añadida:

```css
@import "tailwindcss";
@import "@jotis-me/react/styles.css";
```

```astro
---
import { Button, ButtonGroup } from "@jotis-me/react";
---
<Button>Guardar</Button>                       <!-- HTML estático, sin JavaScript -->
<ButtonGroup client:load items={[…]} />        <!-- interactivo: necesita client:* -->
```

Las props que son funciones (`onChange`…) no pueden pasar de un `.astro` a una isla: envuelve el componente en un `.tsx` y pásale ahí la función.

Astro usa enlaces `<a>`, los mismos que pinta Regula. Para adelantar la carga de la página al pasar por encima, en `astro.config.mjs`:

```js
import { defineConfig } from "astro/config";

export default defineConfig({ prefetch: { prefetchAll: true } });
```

Las imágenes de `astro:assets` van en el `slot` de la prop y llenan su hueco:

```astro
---
import { BlogPostCard } from "@jotis-me/react";
import { Image } from "astro:assets";
import mesa from "../assets/mesa.webp";
---
<BlogPostCard title="La carta de otoño" href="/blog/carta">
	<Image slot="image" src={mesa} alt="Una mesa junto a la ventana" width={400} />
</BlogPostCard>
```

Con otro router, `RegulaLinks` recibe su componente de enlace.

## Iconos

Los iconos son los de [Untitled UI](https://www.untitledui.com/icons) (`@untitledui/icons`, MIT). Las props de icono (`icon`, `iconLeading`, `iconTrailing`, `iconOnly`…) aceptan el componente o un nodo ya pintado, no un nombre:

```tsx
import { Button } from "@jotis-me/react";
import { Plus, Rocket02 } from "@untitledui/icons";

<Button iconLeading={Plus}>Nuevo</Button>                         {/* el componente: el botón le pone tamaño y color */}
<Button iconLeading={<Rocket02 size={16} />}>Lanzar</Button>      {/* un nodo: se pinta tal cual, con su propio tamaño */}
```

Un componente es una función y **no cruza** de un Server Component (Next.js) ni de un `.astro` a un componente de cliente ni a una isla: ahí pasa el nodo (`<Plus size={16} />`) o envuelve el componente en un `.tsx` de cliente. Importa solo los iconos que uses: con `sideEffects: false` el resto no entra en tu bundle.

Iconos de archivo (`@untitledui/file-icons`) y banderas (`@untitledui/country-flags`) se usan igual, como nodo (`<FileIcon type="pdf" />`, `<FlagEs />`). Los logos de terceros, los iconos de pago y los cursores están en `@jotis-me/assets`.

El icono de app (`AppIcon`) y su geometría, también sin React, están aquí: `import { appIconSvg } from "@jotis-me/react/app-icon"`.

## Migrar desde 0.7

`@jotis-me/icons` desaparece. Cambia `icon="search-lg"` por `icon={SearchLg}` (kebab-case a PascalCase) y `<Icon name="x" />` por el componente: `bun run scripts/migrate-icons.ts <rutas>` del repo de Regula lo hace por ti. `IconRocket02` pasa a `Rocket02`; los logos, pagos y cursores, de `@jotis-me/icons/…` a `@jotis-me/assets/…`; los iconos de archivo y las banderas, a los paquetes de Untitled UI.

## Modo oscuro

Clase `dark-mode` en `<html>`. La variante `dark:` responde a esa clase.

Para que la persona elija, `@jotis-me/react/theme` trae `ThemeScript`, que va en el `<head>` y pone el tema antes de pintar, y `useTheme`, que lo dice y lo cambia entre `system`, `light` y `dark`:

```tsx
import { useTheme } from "@jotis-me/react/theme";

const [theme, setTheme] = useTheme();
```

El montaje completo, en Next y en Astro, está en [la instalación](https://regula.jotis.me/start/install/#modo-oscuro).

## Licencia

MIT.
