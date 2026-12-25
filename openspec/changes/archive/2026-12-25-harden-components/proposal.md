# Proposal

## Why

La auditoría de seguridad del 2026-12-24 encontró componentes que se fían de textos que puede haber escrito otra persona, y dos detalles de `/mcp`. El más serio: `CodeSnippet` se bloquea con un texto preparado. Medido en este equipo, uno de 200 KB tarda 9 segundos.

## What Changes

- **`CodeSnippet`:** un comentario o una cadena sin cerrar deja de bloquear la página.
- **Gráficas:** el `color` de una serie solo puede ser un color. Hoy puede cargar una imagen de otra web o, en el HTML del servidor, añadir estilos.
- **Gráficas:** unos valores casi cero, positivos y negativos a la vez, dejan de romper `BarChart` y `LineChart`.
- **`VideoPlayer`:** el póster se pinta como imagen y no puede añadir estilos.
- **`SubscribeCard`:** si se envía antes de cargar JavaScript, el correo no acaba en la dirección de la página. Su ficha deja de recomendar un `action` que no existe.
- **`StreamEvents`:** un tipo de evento desconocido deja de romper la lista.
- **Ejemplo de `CodeSnippet`:** instala `@jotis-me/react`, no `jotis`. Ese nombre está libre en npm y cualquiera podría registrarlo.
- **Artefacto de Claude Design:** un enlace `javascript:` no se ejecuta. React 19 ya lo bloquea, pero el artefacto usa React 18.
- **`/mcp`:** solo lee datos de sus propios dominios y admite 10 mensajes por petición.

Fuera de este cambio:
- Las comas en `MultiSelect` y `TagInput`: arreglarlo cambia lo que recibe el servidor de cada app, y se decide aparte.
- `ColorPicker`: su ficha ya pide colores en hexadecimal y la auditoría no encontró cómo aprovecharlo.
- Las imágenes del artefacto (`asset-shas.mjs`): solo importa si otra persona puede editarlo.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `component-library`: los componentes de la lista.
- `mcp-server`: origen de los datos y mensajes por petición.
- `design-system-artifact`: enlaces del artefacto.

## Impact

- `packages/react` con un changeset `patch`. Ninguna prop cambia.
- `apps/docs`: `/mcp`, una ficha y un ejemplo, con sus capturas de `CodeSnippet`. `scripts/artifact`: el bundle.
- Una app que hoy pase a `color` un degradado o una `url()` verá el color de la paleta.
