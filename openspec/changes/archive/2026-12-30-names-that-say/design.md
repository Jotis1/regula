# Diseño

Medido en `components.json` el 2026-12-30: 149 componentes y 1.544 props. Lo común (`size`, `value`, `onChange`, `open`, `disabled`, `label`, `hint`, `error`) ya es coherente y no se toca. No hay interfaz nueva: no se construye ninguna pieza.

## D1. `variant` es el aspecto y `type`, qué cosa es

Decidido por Jotis el 2026-12-30. La prueba: si al cambiar el valor sigue siendo lo mismo con otra pinta, es `variant`; si pasa a ser otra cosa o a llevar otros datos, es `type`.

| Cambio | Componentes |
| --- | --- |
| `type` → `variant` (22) | `BackgroundOverlay`, `Badge`, `BadgeGroup`, `BlogPostCard`, `Breadcrumbs`, `Carousel`, `ChartMarker`, `CheckIcon`, `CheckItem`, `FilterBar`, `Footer`, `HeaderNav`, `JobPostCard`, `Pagination`, `PricingCard`, `ProgressSteps`, `SidebarNav`, `SubscribeCard`, `Tabs`, `TeamMemberCard`, `Testimonial`, `TreeView` |
| `variant` → `type` (2) | `StreamPoll` (votación o predicción), `StreamScene` (empieza, vuelvo, termina, apagado) |
| Otro nombre → `variant` (7) | `Banner` (`layout`), `CreditCard` y `SocialButton` (`theme`), `FieldGroup` y `RadioGroup` (`appearance`), `MultiSelect` (`display`), `TokenSwatch` (`layout`) |
| `type` se queda (8) | `ActivityFeed`, `Autocomplete`, `ChatBadge`, `ColorPicker`, `InlineCTA`, `Input`, `Message`, `StreamAlert` |

- Tres palabras conservan su sitio: `hierarchy`, la importancia de un botón; `layout`, cómo se colocan las partes (`DataList`, `Modal`, `SocialButtonGroup`); y `theme`, el tono (`Banner`, `Footer`, `BrowserFrame`).
- El aspecto de una parte acaba en `Variant`: `arrowStyle`, `iconStyle`, `chartStyle` y `progressStyle` pasan a `arrowVariant`, `iconVariant`, `chartVariant` y `progressVariant`, como ya hacen `Modal` y `Dropdown`.
- `Testimonial` usa `full` en vez de `full-width`, como `Alert` y `Banner`.
- Los tipos exportados siguen a su prop: `FooterType` pasa a `FooterVariant`. También el campo `type` de `ChartMarkerAt`.

## D2. Valores que dicen lo que son

Decidido por Jotis el 2026-12-30: un nombre aproximado ayuda más que un número. El nombre del Figma se queda en un comentario del código, para poder encontrarlo.

| `Footer` hoy | Nuevo | Qué es |
| --- | --- | --- |
| `large-01` | `columns` (por defecto) | Columnas de enlaces y la marca abajo |
| `large-02` | `columns-social` | Marca al lado, columnas y redes en una banda |
| `large-03` | `columns-app` | Columnas y descarga de la app |
| `large-04` | `columns-newsletter` | Marca al lado, columnas y suscripción |
| `large-14` | `columns-tagline` | Marca al lado, columnas y un lema abajo |
| `large-05` | `newsletter-top` | Suscripción arriba y columnas |
| `large-07` | `links-app` | Una fila de enlaces y la app |
| `large-08` | `links-newsletter` | Una fila de enlaces y suscripción |
| `large-06`, `large-12` | `cta-band` | Llamada en una banda de color y columnas |
| `large-10` | `cta-split` | Llamada con los botones al otro lado y columnas |
| `large-13` | `cta-centered` | Llamada centrada, sin enlaces |
| `large-09` | `cta-centered-columns` | Llamada centrada y columnas |
| `large-11` | `cta-centered-links` | Llamada centrada y una fila de enlaces |
| `large-15` | `centered` | Marca y enlaces centrados |
| `large-16` | `centered-newsletter` | Marca y enlaces centrados, con suscripción |
| `small-01` | `compact-links` | Una línea con enlaces |
| `small-02` | `compact` | Una línea con marca y copyright |
| `small-03` | `compact-social` | Una línea con redes |
| `small-04` | `compact-app` | Marca y app, y el copyright debajo |

- `large-06` y `large-12` solo se distinguen en el tamaño del título. Queda el grande, el de `large-12`.
- **`BlogPostCard`:** sus ocho valores mezclan dos cosas. Se separan en `variant` (`simple` o `card`) y `meta`, lo que acompaña al título: `category` (01, por defecto), `read-time` (02), `tags` (03) y `overlay` (04, el autor sobre la foto).
- **`JobPostCard`:** `simple`, `card-link` (era `card-01`, con «Ver la oferta») y `card-details` (era `card-02`, con la jornada y el sueldo).
- **`ScreenMockup`:** `3-2` pasa a `thin-frame`. `modern` se queda.
- Los números que miden algo se quedan: `16:9`, `16`, `2xl`.

## D3. Una línea por valor

Cada valor de `variant` y de `type` dice en el JSDoc de su prop qué es y, si hay duda entre dos, cuándo elegirlo. Va en inglés. De ahí lo leen el editor, la tabla de la web y `get_component`, sin campos nuevos en el contrato del MCP. Un test falla si falta la línea de un valor.

`Input` y `ChatBadge` quedan fuera del test: el primero acepta los tipos de HTML, y las insignias se llaman como lo que son.

## D4. Los textos, en `labels`

La regla: si el componente **trae** el texto, se cambia en `labels`. Si el texto habla del contenido de la app y no hay uno por defecto, es una prop.

| Componente | Prop que se va | Clave de `labels` |
| --- | --- | --- |
| `Alert`, `Banner`, `Modal`, `Notification`, `Slideout` | `closeLabel` | `close` |
| `Avatar`, `AvatarLabel` | `statusLabel`, `badgeLabel` | `status`, `badge` |
| `AvatarGroup` | `addLabel` | `add` |
| `AvatarProfilePhoto` | `verifiedLabel` | `verified` |
| `Badge`, `Tag`, `TagInput` | `removeLabel` | `remove` |
| `BlogPostCard` | `readLabel` | `read` |
| `CamFrame` | `liveLabel` | `live` |
| `CardHeader`, `MetricCard` | `menuLabel` | `menu` |
| `ChannelBanner` | `scheduleLabel` | `schedule` |
| `ColorPicker` | `swatchesLabel`, `hexLabel`, `hueLabel` | `swatches`, `hex`, `hue` |
| `CommandMenu` | `emptyText` | `noResultsHint` |
| `CompareSlider` | `beforeLabel`, `afterLabel` | `before`, `after` |
| `Dropdown` | `searchPlaceholder`, `emptyLabel`, `accountsLabel`, `addAccountLabel` | `searchPlaceholder`, `noResults`, `accounts`, `addAccount` |
| `FieldGroup` | `requiredLabel` | `required` |
| `FilterBar` | `searchPlaceholder` | `searchPlaceholder` |
| `InlineCTA` | `emailLabel`, `emailPlaceholder`, `submitLabel` | `email`, `emailPlaceholder`, `submit` |
| `Input` | `chooseFileLabel`, `noFileLabel`, `pickerLabel`, `revealLabels` | `chooseFile`, `noFile`, `picker`, `showPassword` y `hidePassword` |
| `JobPostCard` | `viewLabel` | `view` |
| `MessageInput` | `sendLabel`, `attachLabel` | `send`, `attach` |
| `MultiSelect` | `searchLabel`, `emptyTitle`, `emptyDescription`, `clearSearchLabel`, `resetLabel`, `selectAllLabel` | `search`, `noResults`, `noResultsHint`, `clearSearch`, `reset`, `selectAll` |
| `NumberInput` | `decrementLabel`, `incrementLabel` | `decrement`, `increment` |
| `RatingBadge` | `ratingLabel` | `rating` |
| `Select` | `emptyLabel` | `noResults` |
| `Slider` | `thumbLabels` | `min` y `max` |
| `SubscribeCard` | `successMessage`, `errorMessage`, `buttonLabel` | `success`, `error`, `submit` |
| `VerificationCodeInput` | `digitLabel` | `digit` |

- Si `labels` ya tiene una clave para ese mismo texto, se usa esa en vez de crear otra.
- Se quedan como props: `aria-label`, `label`, `placeholder`, `triggerLabel` de `Dropdown`, `progressLabel` de `Notification`, `countdownLabel` de `StreamScene`, `featuresTitle` y `featuresDescription` de `PricingCard`, y `valueText` de `ProgressCircle` y `Slider`.
- `labels` de `BarChart` y `LineChart` no son textos, son las categorías del eje: pasan a `categories`.

## D5. Nombres sueltos

| Hoy | Nuevo | Por qué |
| --- | --- | --- |
| `Dropdown`: `selectedValue`, `onSelectionChange` | `value`, `onChange` | Como cualquier otra elección |
| Sección de `ContextMenu`: `selected`, `onSelectionChange` | `value`, `onChange` | Igual; admite una o varias, como `ButtonGroup` |
| `FilterBar`: `segmentValue`, `onSegment` | `segment`, `onSegmentChange` | Hace pareja con `defaultSegment` |
| `FilterBar` y `SidebarNav`: `onSearch` | `onSearchChange` | Avisa en cada tecla, no al buscar |
| `Pager`: `prev` | `previous` | Así se llama en `Testimonial` y en todos los `labels` |
| `NumberInput`: `formatOptions`; `Slider`: `formatValue` | `format` | Como las gráficas y `AnimatedNumber` |
| `RatingBadge`: `supportingText` | `supporting` | Como `AvatarLabel` y las opciones de `Select` |
| `Input`: `icon`, `trailing` | `iconLeading`, `iconTrailing` | Con un icono a cada lado, como `Button`. Con uno solo, sigue siendo `icon` |
| `ProgressBar` y `Slider`: `label` | `valuePosition` | Dice dónde va la cifra; en el resto, `label` es un texto |
| `StreamAlert`, `StreamCounter`, `StreamMeter`, `StreamPinnedMessage`: `state` | `motion` | Es la entrada y la salida, y `StreamPoll` ya lo llama así |

`Table` conserva `selectedKeys` y `onSelectionChange`: elige filas, no un valor.

## D6. Cómo se cambia sin romper nada

- Un lote por apartado (D1, D2, D4 y D5), cada uno con sus tests, ejemplos y fichas, y en su commit.
- Los tipos hacen de red: un nombre viejo no compila. Lo que no pasa por los tipos (fichas, recetas, normas, ejemplos en texto, el artefacto) se busca con la lista de nombres viejos.
- Las capturas aprobadas no se rehacen. Si una cambia, el cambio está mal. La excepción es el pie que se quita.

## D7. El aviso de copiado, encima del campo

Lo vio Jotis el 2026-12-30. En la ficha de un componente, `data-copy` está en el bloque que envuelve al `Input`, así que `CopyTooltip` se centra sobre el bloque entero, con la etiqueta dentro. Medido: el campo empieza en 306 px y el aviso acaba en 270, por encima de la etiqueta.

Se arregla en `CopyTooltip` y no en la ficha, porque a cualquier app le pasaría igual: si lo que se copia envuelve un campo, el aviso va sobre la caja del campo. Con el botón o el valor sueltos, todo sigue como está.

## D8. Que no vuelva a pasar

Lo pidió Jotis el 2026-12-30 al aprobar la propuesta. Una guía sola no basta: los nombres de ahora se torcieron sin que nadie incumpliera nada a sabiendas. Van tres piezas:

1. **La guía es una norma, `NAM-005`.** Lleva la lista de nombres comunes y qué significa cada uno: `variant`, `type`, `hierarchy`, `layout`, `theme`, `size`, `value` y `onChange`, `open` y `onOpenChange`, `labels`, `format`, `motion`, `iconLeading` e `iconTrailing`. Así se lee en la web y la da el MCP, también a otras apps.
2. **Un test para los nombres descartados.** `appearance`, `display`, `selectedValue`, `closeLabel` y los demás de D1, D4 y D5 no pueden volver. El fallo dice cuál es el bueno.
3. **Una lista guardada con todos los nombres de props.** Un nombre que no está hace fallar el test, que manda mirar `NAM-005` antes de añadirlo. No prohíbe nada: obliga a mirar, y el nombre nuevo se ve en la revisión de la PR.

Los números de catálogo, los valores sin su línea y los textos sueltos ya los paran los tests de D3 y D4.

## Riesgos

- **Hay mucho texto que nombra estas props.** El test de D3 y la compilación de los ejemplos cubren el código; el texto suelto, solo la búsqueda.
- **`variant` y `type` tendrán casos dudosos.** `FilterBar` y `SidebarNav` cambian también lo que enseñan. Van en `variant` porque sirven para lo mismo.
- **La web enseñará más descripciones en inglés** hasta la propuesta siguiente. Las dos van antes de la beta.
