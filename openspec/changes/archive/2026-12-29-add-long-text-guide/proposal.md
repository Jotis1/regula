# Una guía de tipografía, con estilos para textos largos

## Why

La web de Regula tiene estilos para textos largos (`.prose`: un Markdown, una entrada de blog, una lección), pero no se publican. Iter los copió a mano y su copia ya se ha quedado atrás. Otras librerías publican esos estilos y una guía de textos. Regula solo tiene las normas de tipografía, que dicen qué cumplir pero no enseñan cómo se ve ni cómo se usa.

## What Changes

- **La clase `prose` se publica** en `@jotis-me/react/styles.css`, que las apps ya importan. Si una app no la usa, no pesa nada.
- **Cubre todo lo que sale de un Markdown.** Hoy faltan `h4`, citas, separadores, imágenes con su pie, bloques de código, tareas, teclas y tablas completas.
- **`not-prose`** deja fuera un componente que va dentro del texto.
- **Página nueva «Tipografía» en Empezar** (`/start/typography/`):
  - las dos familias y la escala, con cada tamaño dibujado y su clase;
  - un Markdown de verdad al lado de cómo queda;
  - cómo se usa en Next y en Astro.
- **Norma nueva `TYP-007`**, de nivel «debería»: el texto largo va en `prose`. Así un agente también la encuentra por el MCP.
- La web de Regula usa la clase publicada y borra la suya.

## Capabilities

### Modified Capabilities

- `component-library`: la clase `prose` del paquete.
- `docs-site`: la página de tipografía.
- `engineering-standards`: `TYP-007`.

## Impact

- `packages/react/styles.css`, con changeset menor. No hay dependencias nuevas.
- `apps/docs`: la página, el menú de Empezar, `global.css` y la norma.
- Una app con `@tailwindcss/typography` tendría dos clases `prose`: se dice en la guía.

## Fuera de este cambio

- Un componente que convierta Markdown en HTML. Cada app elige su conversor, y ese HTML hay que limpiarlo si lo escribe otra persona.
- Tamaños `prose-sm` o `prose-lg`, hasta que una app los pida.
