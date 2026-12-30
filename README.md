<a href="https://regula.jotis.me">
	<picture>
		<source media="(prefers-color-scheme: dark)" srcset=".github/readme/regula-dark.webp">
		<img alt="Regula, el sistema de diseño de la suite jotis.me: «Busca antes de construir», rodeado de componentes" src=".github/readme/regula-light.webp">
	</picture>
</a>

# Regula

El sistema de diseño de la suite jotis.me (Ornatus, Scaena, Iter…): tokens, componentes React, iconos y las normas para usarlos, en claro y en oscuro.

**[Web](https://regula.jotis.me)** | **[Componentes](https://regula.jotis.me/components/)** | **[Normas](https://regula.jotis.me/standards/)** | **[Instalación](https://regula.jotis.me/start/install/)** | **[Historial](https://regula.jotis.me/changelog/)**

## Empezar

Para Next.js o Astro, con Tailwind CSS v4:

```sh
bun add @jotis-me/react
```

```css
@import "tailwindcss";
@import "@jotis-me/react/styles.css";
```

```tsx
import { Button } from "@jotis-me/react";

<Button>Guardar</Button>
```

El montaje completo de cada framework está en [la instalación](https://regula.jotis.me/start/install/).

## Con tu agente de IA

El servidor MCP de Regula le da los componentes, los tokens y las normas, para que busque antes de escribir. Sin cuenta ni clave:

```sh
claude mcp add --transport http regula https://regula.jotis.me/mcp
```

## Paquetes

| Paquete            | Qué trae                                                           |
| ------------------ | ------------------------------------------------------------------ |
| `@jotis-me/tokens` | Tokens semánticos en claro y oscuro, tema de Tailwind v4 y fuentes |
| `@jotis-me/react`  | Los componentes de la guía para Next.js y Astro, y el icono de app |
| `@jotis-me/assets` | Logos, iconos de pago, cursores, trazos a mano y favicons de app   |

Los iconos de línea, los de archivo y las banderas son los de [Untitled UI](https://www.untitledui.com/icons) (`@untitledui/icons`, `@untitledui/file-icons` y `@untitledui/country-flags`).

## Desarrollo

Requiere [Bun](https://bun.sh).

```sh
bun install                  # instala las dependencias de todos los workspaces
bun run build                # construye los paquetes y la web (la web necesita los paquetes construidos)
bun run --cwd apps/docs dev  # arranca la web (por defecto en http://localhost:4321)
bun run test                 # pasa los tests de todos los workspaces
bun run typecheck            # comprueba los tipos de todos los workspaces
bun run lint                 # Biome: lint y formato
```

| Carpeta      | Contenido                                                                           |
| ------------ | ----------------------------------------------------------------------------------- |
| `packages/`  | Paquetes publicados en npm                                                          |
| `apps/docs`  | La web regula.jotis.me (Astro)                                                      |
| `examples/`  | Proyectos Next.js y Astro que consumen los paquetes                                 |
| `openspec/`  | Specs y cambios                                                                     |

El repo es la fuente de verdad del sistema (tokens, iconos, marca, componentes, fichas y guía). El artefacto "Jotis.me" de Claude se genera desde aquí y es de solo lectura. La guía original de la que salió todo (versión `9fe2`, carpeta `reference/`) está en el historial, en la etiqueta `reference-original`.

## Licencia

MIT. Las fuentes incluidas (Geist, Geist Mono, Bricolage Grotesque) tienen licencia SIL Open Font License 1.1.
