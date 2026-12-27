# El orden de los componentes en el menú

## Why

El menú de componentes es una lista escrita a mano, sin una regla detrás: `Textarea` va detrás de `VerificationCodeInput`, `Tooltip` separado de `CopyTooltip`, y nadie sabe dónde poner uno nuevo. Además, cuatro componentes están en grupos donde no se buscan.

## What Changes

**La regla.** Dentro de cada grupo van primero los más usados, cada variante detrás de su componente principal y al final los de casos raros.

**Cuatro cambian de grupo:**

- `FilterBar`, de Navegación a Datos, con `FilterMenu` y `FilterPanel`.
- `Accordion`, de Web de marketing a Estructura de página, con `Disclosure`.
- `AppIcon`, de Fondos y maquetas a Etiquetas e identidad.
- `ProgressSteps`, de Avisos y carga a Navegación.

**El orden nuevo:**

| Grupo | Componentes |
| --- | --- |
| Acciones (9) | Button, ButtonUtility, CloseButton, ButtonGroup, ToggleButton, CopyValue, SocialButton, SocialButtonGroup, AppStoreBadge |
| Formularios (19) | Input, Textarea, Select, MultiSelect, Autocomplete, Checkbox, Radio, RadioGroup, Toggle, FieldGroup, NumberInput, DatePicker, FileUpload, Slider, TagInput, VerificationCodeInput, ColorPicker, ColorPickerDropdown, TextEditor |
| Navegación (13) | Tabs, Dropdown, ContextMenu, SidebarNav, HeaderNav, Breadcrumbs, Pagination, PaginationDots, Pager, ProgressSteps, CommandMenu, TreeView, SkipLink |
| Capas (8) | Modal, Slideout, Popover, HoverCard, Tooltip, HelpIcon, CopyTooltip, Spotlight |
| Avisos y carga (9) | Alert, Notification, ToastProvider, Banner, EmptyState, Spinner, Skeleton, ProgressBar, ProgressCircle |
| Etiquetas e identidad (17) | Badge, BadgeGroup, Tag, Avatar, AvatarGroup, AvatarLabel, AvatarProfilePhoto, FeaturedIcon, IconTile, AppIcon, CheckIcon, CheckItem, Rating, RatingBadge, Kbd, Highlight, TokenSwatch |
| Datos (9) | Table, FilterBar, FilterMenu, FilterPanel, DataList, MetricCard, AnimatedNumber, ActivityFeed, CalendarView |
| Gráficas (7) | LineChart, BarChart, PieChart, RadarChart, ActivityGauge, ChartLegend, ChartMarker |
| Estructura de página (12) | Container, PageHeader, SectionHeader, SectionLabel, SectionFooter, CardHeader, ContentDivider, Accordion, Disclosure, LinkCard, InlineCTA, RegulaMessages |
| Contenido y medios (9) | Message, MessageInput, CodeSnippet, Terminal, ImageViewer, Carousel, CompareSlider, VideoPlayer, QRCode |
| Fondos y maquetas (10) | BackgroundPattern, BackgroundOverlay, TransparencyGrid, BrowserFrame, ScreenMockup, LaptopMockup, PhoneMockup, CreditCard, ExampleCard, ScaledPreview |
| Web de marketing (8) | MarketingNav, Footer, PricingCard, Testimonial, TeamMemberCard, BlogPostCard, SubscribeCard, JobPostCard |
| Stream (16) | StreamAlert, StreamEvents, ChatBox, ChatBadge, StreamPinnedMessage, StreamScene, StreamCountdown, CamFrame, StreamGoal, StreamPoll, StreamCounter, StreamMeter, StreamStatus, NowPlaying, ChannelPanel, ChannelBanner |

«Los más usados» es un criterio, no una medida: la única app que ya usa Regula en serio es Iter, y solo usa 21 de los 146.

## Capabilities

### Modified Capabilities

- `docs-site`: la regla del orden y el grupo de los cuatro componentes.

## Impact

- `apps/docs`: `src/lib/catalog.ts`, del que salen el menú, el índice, «Anterior», «Siguiente», los relacionados y el orden del MCP. Tests que fijan vecinos y recuentos.
- El artefacto de Claude Design, que se agrupa igual.
- Las direcciones de los componentes no cambian. Los paquetes tampoco: no lleva changeset.

## Fuera de este cambio

- El orden de los grupos entre sí y sus nombres.
- Contar el uso de cada componente en las apps y ordenar solo.
- El repaso de cada componente: va después, grupo a grupo.
