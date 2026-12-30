# Diseño

## D1. Una propuesta, cuatro PR

En este orden:

1. **Publicación y comprobaciones.** Primero, porque las capturas tienen que ver bien antes de cambiar aspectos.
2. **Fallos.** No cambia ningún aspecto a propósito, así que una captura distinta es un error.
3. **Recortes.** Aquí las capturas cambian adrede. Con los fallos dentro, un error se perdería entre ellas.
4. **Lo que sobra.** No toca paquetes.

La 0.28.0 sale con las tres primeras fusionadas.

## D2. Qué versión se queda

Manda el Figma, que es el diseño original (decidido por Jotis). `MetricCard` está comprobada con su lámina: la tarjeta simple lleva el título pequeño y gris y la cifra en `display-sm`. Las otras siete se comparan con la suya antes de tocarlas, y si el Figma dice otra cosa que esta tabla, gana el Figma. **Lo que ya se cambió a propósito respecto al Figma se queda como está** (decidido por Jotis): antes de comparar se mira en `openspec/changes/archive/`, en los changesets y en el historial del archivo qué se cambió y por qué, y eso ni se rehace ni cuenta como diferencia. Separarse del original queda para la 1.x.

| Componente | Qué cambia para quien usaba la antigua |
| --- | --- |
| `Message` | Nada a la vista |
| `SectionHeader`, `PageHeader` | Casi nada; en estrecho, los botones bajan de otra forma |
| `MetricCard` | Cifra más pequeña (`display-sm`), etiqueta en `text-sm` y 20 px de margen |
| `InlineCTA` | Título en `text-md`; en estrecho, botones a todo el ancho |
| `FilterBar` | Sin `type` es `tabs-search`, que también pinta `extra` |
| `Table` | El texto no parte en líneas salvo con `wrap` |
| `ColorPicker` | El área y las barras del panel nuevo |

Dos detalles que no se dejan al azar:

- **`ColorPicker` sin `type` no enseña opacidad ni pestañas.** Una app que guarda solo el hex perdería la opacidad sin enterarse.
- **`FilterBar` solo pinta el buscador si se pide** con `search`, `searchValue` u `onSearch`, en todos los tipos. Hoy `simple` puede pintar uno que no hace nada.

`SectionHeader`, `PageHeader` e `InlineCTA` pasan a medir su propia caja (`@container`), que no tiene ancho dentro de una fila flexible. La versión antigua lo evitaba. Hay que probar los tres dentro de una fila y, si se encogen, darles `w-full`.

## D3. Nombres

| Hoy | Queda | Por qué |
| --- | --- | --- |
| `ColorPickerDropdown isOpen` | `open` | Como todas las capas |
| `Accordion expanded`, `defaultExpanded`, `onExpandedChange` | `open`, `defaultOpen`, `onOpenChange` | Como `TreeView`, que también recibe una lista |
| `SidebarNav` `active` en cada elemento | `current` | Como `HeaderNav`, y es `aria-current` |
| `Modal dividers` | `divider` | Como `SectionHeader`, `PageHeader` y `Accordion` |
| `ImageViewer onIndexChange` | `onChange` | Como `Carousel` |
| `Tag onCheckedChange` | `onChange` | Como `Toggle` y `Checkbox` |

`TreeView onCheckedChange` se queda: allí hay varias cosas que cambian. `FileAttachment detail` también, porque `size` ya significa `sm`, `md` o `lg`.

Sin alias de los nombres antiguos: TypeScript señala cada uso y el changeset dice el cambio.

## D4. Props que salen y qué poner

| Sale | En su lugar |
| --- | --- |
| `Select type="tags"` | `MultiSelect display="tags"` |
| `Textarea tags`, `defaultTags`, `onTagsChange`, `tagPlacement`, `removeTagLabel` | `TagInput multiline` |
| `Message typing` | `type="typing"` |
| `ActivityFeed connector`, `divider="divider"` | `divider="connector"`, `divider="line"` |
| `ContentDivider actions` | `children` |
| `SectionHeader buttonGroup` | `actions` |
| `defaultStrings`, `Strings` | `es`, `Messages` |
| Luces y sombras en la imagen de `ColorPicker` | Nada: no hacían nada |

`MultiSelect` gana lo que le faltaba para sustituir a `Select`: `form`, `aria-label` y opciones con `disabled`.

La temperatura de la imagen pasa a verse también hacia el frío.

## D5. Pausas que no se quedan puestas

`Notification` y el chat guardan «el foco está dentro», y el navegador no avisa cuando desaparece lo que lo tenía. Tras cada pintado se comprueba si el foco sigue dentro de verdad. Una sola pieza para los dos.

## D6. La hora de `CalendarView`

Sin `today`, la línea se pinta al montar, no en el servidor, y se renueva cada minuto. Así no hay error de hidratación ni hora parada. `today` sigue mandando si llega.

## D7. El código que se copia

Los tres generadores (ficha, ejemplo interactivo y composiciones) usan la misma regla para saber cuándo hace falta un componente de cliente. Y el código de los tres se compila en un test, no solo el de la ficha.

## D8. Publicar una beta

- Changesets mueve los changesets a `.changeset/pre/`. La PR de versión los acepta y el flujo no los cuenta como pendientes.
- Una versión con guion se publica con la etiqueta de su sufijo: `1.0.0-beta.0`, con `beta`.
- Se prueba con una copia del repo en modo pre, sin publicar. La primera beta de verdad sigue siendo la prueba final.

## D9. Las capturas

En vez del 2 %, un tope de 100 píxeles distintos: en las 450 capturas dos ejecuciones iguales salen idénticas, y 100 es más estricto que el 2 % hasta en el ejemplo más pequeño. Si el CI, que es otra máquina, varía más, se sube a lo que mida. Las capturas pasan a coger la página entera, así que cambian las de unos 22 ejemplos que hoy salen cortados.

## D10. `reference/`

Es la copia congelada de la guía original. Nada la lee y sigue en el historial de Git. Se borra, y una etiqueta (`reference-original`) apunta al último commit que la tiene. Con ella se va `check-reference.ts`, que vigilaba que nadie la leyera.

## Riesgos

- **El aspecto por defecto cambia.** Lo cubre la aprobación de capturas, antes y después, de los ocho componentes.
- **Las apps de la suite tienen que cambiar nombres al subir a la 0.28.0.** Lo cubren el changeset y `list_changes` del MCP.
- **Una beta real no se ha publicado nunca.** Si falla, lo normal es que no salga nada.
