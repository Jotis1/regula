# Biblioteca de componentes

## ADDED Requirements

### Requirement: Paneles en la cabecera
Un elemento de `HeaderNav` con `panel` SHALL ser un botón que abre un menú con columnas y, si se pasan, cabecera, columna aparte y pie. Con `menu="dropdown"` SHALL salir bajo su botón y con `menu="full-width"`, a todo el ancho de la cabecera. El foco SHALL entrar en el panel y Escape SHALL cerrarlo y devolverlo al botón.

#### Scenario: Menú a todo el ancho
- **WHEN** el usuario abre con el teclado un elemento con `panel` y `menu="full-width"`
- **THEN** el panel ocupa el ancho de la cabecera, el foco entra en él y Escape lo cierra devolviendo el foco al botón

#### Scenario: Panel en el móvil
- **WHEN** a 390 px se abre el menú y se pulsa un elemento con `panel`
- **THEN** sus columnas salen debajo de la fila, dentro del mismo menú

### Requirement: Cabecera de una web pública
`HeaderNav` SHALL poder flotar en una caja con `floating`. Con `mobileActions="menu"`, las acciones SHALL ir al pie del menú del móvil, a todo el ancho. Sin nada que enseñar en el menú, la cabecera no SHALL llevar botón de menú.

#### Scenario: Acciones en el móvil
- **WHEN** a 390 px se abre el menú de una cabecera con «Entrar» y «Empezar» y `mobileActions="menu"`
- **THEN** los dos botones salen al pie del menú, a todo el ancho

#### Scenario: Solo la marca
- **WHEN** a 390 px se pinta una cabecera sin elementos, acciones ni pie
- **THEN** no hay botón de menú

### Requirement: Una sola cabecera
Regula SHALL tener un solo componente para la barra de arriba, `HeaderNav`, para apps y para webs públicas. El paquete no SHALL exportar `MarketingNav`, y la dirección de su ficha SHALL llevar a la de `HeaderNav`.

#### Scenario: Enlace antiguo
- **WHEN** alguien abre `/components/marketing-nav/`
- **THEN** llega a la ficha de `HeaderNav`

## RENAMED Requirements

- FROM: `### Requirement: Navegación y pie de marketing`
- TO: `### Requirement: Pie de marketing`

## MODIFIED Requirements

### Requirement: Pie de marketing
`Footer` SHALL pintar los veinte tipos del Figma en los temas default y marca, y SHALL adaptarse a móvil como sus variantes del Figma. `HeaderNav` SHALL cubrir los veinte tipos de cabecera de marketing del Figma.

#### Scenario: Menú a todo el ancho
- **WHEN** el usuario abre con el teclado un menú de `HeaderNav` con `menu="full-width"`
- **THEN** el panel ocupa el ancho de la cabecera, el foco entra en él y Escape lo cierra devolviendo el foco al disparador

#### Scenario: Pie en móvil
- **WHEN** se pinta `Footer` en un contenedor de 375px de ancho
- **THEN** las columnas de enlaces se apilan como en la variante móvil del Figma

### Requirement: Catálogo completo de componentes
La librería SHALL exportar cada componente del catálogo del sistema, con su tipo de props, y el catálogo SHALL ser el mismo en el paquete, en la web y en el artefacto generado. El catálogo parte de los 74 componentes de la guía original y crece con cada cambio que añade uno.

#### Scenario: Exportaciones
- **WHEN** se lista lo que exporta el punto de entrada del paquete
- **THEN** aparecen, como mínimo, Accordion, ActivityFeed, ActivityGauge, Alert, AppIcon, AppStoreBadge, Avatar, AvatarGroup, AvatarLabel, AvatarProfilePhoto, BackgroundOverlay, BackgroundPattern, Badge, BadgeGroup, Banner, BarChart, BlogPostCard, Breadcrumbs, BrowserFrame, Button, ButtonGroup, ButtonUtility, CalendarView, CardHeader, Carousel, ChartLegend, ChartMarker, CheckIcon, CheckItem, Checkbox, CloseButton, CodeSnippet, ColorPicker, ColorPickerDropdown, CommandMenu, CompareSlider, ContentDivider, ContextMenu, CopyTooltip, CreditCard, DatePicker, Disclosure, Dropdown, EmptyState, ExampleCard, FeaturedIcon, FileUpload, FilterBar, FilterMenu, FilterPanel, Footer, HeaderNav, HelpIcon, IconTile, InlineCTA, Input, JobPostCard, Kbd, LaptopMockup, LineChart, LinkCard, Message, MessageInput, MetricCard, Modal, MultiSelect, Notification, NumberInput, PageHeader, Pager, Pagination, PaginationDots, PhoneMockup, PieChart, PricingCard, ProgressBar, ProgressCircle, ProgressSteps, RadarChart, Radio, RadioGroup, Rating, RatingBadge, ScaledPreview, ScreenMockup, SectionFooter, SectionHeader, SectionLabel, Select, SidebarNav, Skeleton, Slideout, Slider, SocialButton, SocialButtonGroup, Spinner, Spotlight, SubscribeCard, Table, Tabs, Tag, TagInput, TeamMemberCard, Testimonial, TextEditor, Textarea, Toggle, TokenSwatch, Tooltip, TransparencyGrid, TreeView, VerificationCodeInput y VideoPlayer, y los de Stream: CamFrame, ChannelBanner, ChannelPanel, ChatBadge, ChatBox, NowPlaying, StreamAlert, StreamCounter, StreamCountdown, StreamEvents, StreamGoal, StreamMeter, StreamPinnedMessage, StreamPoll, StreamScene y StreamStatus, todos con sus tipos de props

#### Scenario: Catálogo coherente
- **WHEN** se compara lo que exporta el paquete con los componentes que tienen página en la web
- **THEN** son la misma lista, sin componentes de más ni de menos en ninguno de los dos lados
