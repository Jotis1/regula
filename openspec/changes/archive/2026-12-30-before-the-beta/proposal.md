# Lo que hay que arreglar y quitar antes de la beta

## Why

Dos auditorías de calidad encontraron fallos que ve quien usa los componentes, una publicación que no sabría sacar una beta y versiones antiguas que ocho componentes llevan dentro. Hasta la beta se puede romper algo entre versiones. Después, no.

## What Changes

**1. Publicación y comprobaciones**

- Una beta se puede publicar: la PR de versión acepta el modo pre, el flujo no se la salta, npm recibe la etiqueta `beta` y el historial de la 0.x tiene su límite de peso.
- Las capturas detectan cambios que hoy pasan, y enseñan el ejemplo entero.
- Dos comprobaciones que siempre daban verde (`--provenance` y los archivos que salen de un paquete) comprueban de verdad.

**2. Fallos**

- Datos: `NumberInput`, `TreeView`, `Select`, `MultiSelect`, `ColorPicker`.
- Directo: `Notification`, el chat seleccionable, `ChatBox`, `StreamGoal`, `Terminal`, las fotos que fallan una vez.
- Lo demás: `CalendarView`, `TextEditor`, `VideoPlayer`, `Carousel`, `CodeSnippet`, `Table`, `CommandMenu`, `TagInput`, `FieldGroup`, `FilterBar`.
- El código que la web da para copiar compila, y el buscador del MCP encuentra lo que existe.
- «Elegir todo» de `MultiSelect` elige solo lo que se ve al buscar.

**3. Recortes en los componentes (BREAKING)**

- `MetricCard`, `Table`, `ColorPicker`, `FilterBar`, `Message`, `InlineCTA`, `SectionHeader` y `PageHeader` se quedan con una sola versión.
- Salen las props repetidas: `Select type="tags"`, las etiquetas de `Textarea`, `Message typing`, `ActivityFeed connector`, `ContentDivider actions`, `SectionHeader buttonGroup`, `defaultStrings` y los mandos de `ColorPicker` que no hacen nada.
- Un nombre para cada cosa. La tabla está en `design.md`.

**4. Lo que sobra fuera de los componentes**

- `reference/`, un trabajo del CI que nunca se ha usado, el Lighthouse a mano de la web publicada (dos usos, ambos en noviembre), dos dependencias y una función que nadie llama.
- La prueba de accesibilidad a 390 px va dentro de la que ya carga esa página: 204 cargas menos en el CI.

## Capabilities

### Modified Capabilities

- `component-library`, `docs-site`, `mcp-server`, `package-distribution`, `standards-compliance`, `engineering-standards` y `design-system-artifact`.

## Impact

- `@jotis-me/react` sube a 0.28.0 y rompe: cada cambio lleva en el changeset qué poner en su lugar.
- Cambia el aspecto de `MetricCard`, `InlineCTA` y `ColorPicker` sin sus props nuevas, y el reparto del texto en `Table`. Jotis aprueba esas capturas antes de fusionar.
- Unas 700 líneas menos en los componentes, estimado, y 322 archivos menos en el repo.

## Out of scope

- Quitar el artefacto que se usa para diseñar con Claude. Falta saber si Jotis lo usa.
- El nombre del aspecto por defecto en `TextEditor`, `VideoPlayer` y `MessageInput`, pasar los textos sueltos a `labels` y agrupar el catálogo de textos: van en el repaso de nombres, el paso siguiente.
- Los eventos que pasan de medianoche en la vista de mes: hoy salen solo el día en que empiezan, y las specs no dicen otra cosa.
- Unir los dos constructores de filtros, `paymentIcon` de `RadioGroup` y el botón de tres puntos de `CardHeader` y `MetricCard`: ahorran poco para lo que cambian.
- Derivar la lista de ejemplos de la web de sus archivos. No afecta a quien usa Regula y puede ir después.
