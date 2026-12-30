---
"@jotis-me/react": minor
---

**Cambio que rompe:** las props y sus valores dicen lo que son, y lo mismo se llama igual en todos los componentes. Si TypeScript te avisa, busca aquí el nombre nuevo.

- **De `type` a `variant`**, porque es el aspecto: `BackgroundOverlay`, `Badge`, `BadgeGroup`, `BlogPostCard`, `Breadcrumbs`, `Carousel`, `ChartMarker` (y `marker` en las gráficas), `CheckIcon`, `CheckItem`, `FilterBar`, `Footer`, `HeaderNav`, `JobPostCard`, `Pagination`, `PricingCard`, `ProgressSteps`, `SidebarNav`, `SubscribeCard`, `Tabs`, `TeamMemberCard`, `Testimonial` y `TreeView`.
- **De `variant` a `type`**, porque es qué cosa es: `StreamPoll` y `StreamScene`.
- **También a `variant`:** `layout` de `Banner` y `TokenSwatch`, `theme` de `CreditCard` y `SocialButton`, `appearance` de `FieldGroup` y `RadioGroup`, y `display` de `MultiSelect`.
- **Acaban en `Variant`:** `arrowStyle` de `Carousel`, `iconStyle` y `chartStyle` de `MetricCard`, `iconStyle` de `NavMenu.Item` y `progressStyle` de `FileUpload`.
- **Los tipos exportados siguen a su prop:** `BadgeType` es `BadgeVariant`, `CreditCardTheme` es `CreditCardVariant`, `StreamSceneVariant` es `StreamSceneType`, y así todos.
- **`Footer`:** `large-01` es `columns`; `02`, `columns-social`; `03`, `columns-app`; `04`, `columns-newsletter`; `05`, `newsletter-top`; `06` y `12`, `cta-band`; `07`, `links-app`; `08`, `links-newsletter`; `09`, `cta-centered-columns`; `10`, `cta-split`; `11`, `cta-centered-links`; `13`, `cta-centered`; `14`, `columns-tagline`; `15`, `centered`; `16`, `centered-newsletter`. `small-01` es `compact-links`; `02`, `compact`; `03`, `compact-social`; `04`, `compact-app`. El título de la llamada de `06` pasa a verse grande, como en `12`.
- **`BlogPostCard`:** `simple-01` es `variant="simple"` con `meta="category"`, lo de por defecto. `02` es `meta="read-time"`; `03`, `meta="tags"`; `04`, `meta="overlay"`. Lo mismo con `card`. `BlogPostCardType` se separa en `BlogPostCardVariant` y `BlogPostCardMeta`.
- **Otros valores:** en `JobPostCard`, `card-01` es `card-link` y `card-02`, `card-details`; en `ScreenMockup`, `3-2` es `thin-frame`; en `Testimonial`, `full-width` es `full`.
- **Los textos que trae cada componente, en `labels`:** `closeLabel="Cerrar"` es `labels={{ close: "Cerrar" }}`.
  - `close` en `Alert`, `Banner`, `Modal`, `Notification`, `Slideout` y las tarjetas de `SidebarNav`; `remove` en `Badge`, `Tag` y `TagInput`; `menu` en `CardHeader` y `MetricCard`.
  - `status` y `badge` en `Avatar` y `AvatarLabel`; `add` en `AvatarGroup`; `verified` en `AvatarProfilePhoto`; `required` en `FieldGroup`; `rating` en `RatingBadge`; `digit` en `VerificationCodeInput`; `live` en `CamFrame`; `schedule` en `ChannelBanner`.
  - `Input`: `chooseFile`, `noFile`, `picker`, `showPassword` y `hidePassword`. `NumberInput`: `decrement` e `increment`. `Slider`: `min` y `max`, en vez de `thumbLabels`. `ColorPicker`: `saved`, `hex` y `hue`. `CompareSlider`: `before` y `after`.
  - `Dropdown`: `searchPlaceholder`, `noResults`, `accounts` y `addAccount`. `Select`: `noResults`. `CommandMenu`: `noResultsHint`, en vez de `emptyText`. `FilterBar`: `searchPlaceholder`. `MultiSelect`: `search`, `noResults`, `noResultsHint`, `clearSearch`, `reset` y `selectAll`.
  - `BlogPostCard`: `read`. `JobPostCard`: `view`. `MessageInput`: `send` y `attach`. `InlineCTA`: `email`, `emailPlaceholder` y `submit`. `SubscribeCard`: `submit`, `success` y `error`. `Banner`: `submit`, en vez de `email.buttonLabel`.
- **`Dropdown` y las secciones de `ContextMenu`:** `selectedValue` y `selected` son `value`, y `onSelectionChange` es `onChange`.
- **`FilterBar`:** `segmentValue` es `segment`, `onSegment` es `onSegmentChange` y `onSearch` es `onSearchChange`, también en `SidebarNav`.
- **`Input`:** `icon` es `iconLeading` y `trailing` es `iconTrailing`.
- **`BarChart` y `LineChart`:** `labels` es `categories`.
- **`ProgressBar` y `Slider`:** `label` es `valuePosition`. `formatValue` de `Slider` y `formatOptions` de `NumberInput` son `format`.
- **`Pager`:** `prev` es `previous`. **`RatingBadge`:** `supportingText` es `supporting`.
- **`StreamAlert`, `StreamCounter`, `StreamMeter` y `StreamPinnedMessage`:** `state` es `motion`.
