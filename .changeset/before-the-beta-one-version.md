---
"@jotis-me/react": minor
"@jotis-me/tokens": minor
"@jotis-me/assets": minor
---

**Cambio que rompe:** cada componente tiene un solo aspecto, y las mismas cosas se llaman igual en todos. TypeScript señala los nombres que cambian; el aspecto, míralo en la pantalla.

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
