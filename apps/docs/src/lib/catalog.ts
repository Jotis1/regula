// Single catalogue of the structure of the site (design §2): which sections the header has, which group each component
// goes in and in what order the standards areas go. The navigation, the component index, the search descriptions, the
// breadcrumbs, the related ones and previous/next come from here. The order and the names of the groups are those of
// the navigation in the design (`reference/docs-design/DocNav.dc.html`).
// Components are named as in their card (`name` in the frontmatter); a test checks that each one in the collection is
// in a single group and that no group names one that does not exist.

import { type NavTexts, nav as TEXTS } from "./i18n/es/nav";

export type SectionId = keyof NavTexts["sections"];

export interface Section {
	id: SectionId;
	label: string;
	/** Destination of the header: the first page of the section. */
	href: string;
}

/** The four sections of the header, in order. No component type gets its own: the stream pieces are a group of Componentes. */
export const SECTIONS: readonly Section[] = [
	{ id: "start", label: TEXTS.sections.start, href: "/start/install/" },
	{ id: "components", label: TEXTS.sections.components, href: "/components/" },
	{ id: "icons", label: TEXTS.sections.icons, href: "/icons/" },
	{ id: "standards", label: TEXTS.sections.standards, href: "/standards/" },
];

export interface StandardAreaEntry {
	/** Last segment of `/standards/<slug>/`; also the name of its YAML file. */
	slug: string;
	label: string;
}

/** The standards areas, in reading order. A test checks they match the files in content/standards. */
export const STANDARD_AREAS: readonly StandardAreaEntry[] = [
	{ slug: "naming", label: TEXTS.pages["/standards/naming/"] },
	{ slug: "language", label: TEXTS.pages["/standards/language/"] },
	{ slug: "stack", label: TEXTS.pages["/standards/stack/"] },
	{ slug: "structure", label: TEXTS.pages["/standards/structure/"] },
	{ slug: "code", label: TEXTS.pages["/standards/code/"] },
	{ slug: "testing", label: TEXTS.pages["/standards/testing/"] },
	{ slug: "documentation", label: TEXTS.pages["/standards/documentation/"] },
	{ slug: "versioning", label: TEXTS.pages["/standards/versioning/"] },
	{ slug: "security", label: TEXTS.pages["/standards/security/"] },
	{ slug: "composition", label: TEXTS.pages["/standards/composition/"] },
	{ slug: "content", label: TEXTS.pages["/standards/content/"] },
	{ slug: "color", label: TEXTS.pages["/standards/color/"] },
	{ slug: "typography", label: TEXTS.pages["/standards/typography/"] },
	{ slug: "layout", label: TEXTS.pages["/standards/layout/"] },
	{ slug: "states", label: TEXTS.pages["/standards/states/"] },
	{ slug: "iconography", label: TEXTS.pages["/standards/iconography/"] },
	{ slug: "backgrounds", label: TEXTS.pages["/standards/backgrounds/"] },
	{ slug: "brand", label: TEXTS.pages["/standards/brand/"] },
	{ slug: "print", label: TEXTS.pages["/standards/print/"] },
	{ slug: "components", label: TEXTS.pages["/standards/components/"] },
	{ slug: "accessibility", label: TEXTS.pages["/standards/accessibility/"] },
	{ slug: "performance", label: TEXTS.pages["/standards/performance/"] },
	{ slug: "seo", label: TEXTS.pages["/standards/seo/"] },
	{ slug: "localization", label: TEXTS.pages["/standards/localization/"] },
	{ slug: "git", label: TEXTS.pages["/standards/git/"] },
	{ slug: "ci", label: TEXTS.pages["/standards/ci/"] },
	{ slug: "process", label: TEXTS.pages["/standards/process/"] },
	{ slug: "agents", label: TEXTS.pages["/standards/agents/"] },
];

export interface ComponentGroup {
	/** Anchor in `/components/` (`/components/#acciones`). */
	id: keyof NavTexts["groups"];
	label: string;
	/** What the group is for, in one sentence: that of the group map and of the group's header in `/components/`. */
	description: string;
	/** Live-stream pieces: always dark. */
	stream?: true;
	/** Component names, in the order in which they are shown. */
	components: readonly string[];
}

const names = (list: string): string[] => list.split(" ");

/**
 * The component groups, in order: the application ones first and the Stream one at the end. Inside each group, the most
 * used go first, each variant after its main component and the rare ones at the end.
 */
export const COMPONENT_GROUPS: readonly ComponentGroup[] = [
	{
		id: "acciones",
		...TEXTS.groups.acciones,
		components: names(
			"Button ButtonUtility CloseButton ButtonGroup ToggleButton CopyValue SocialButton SocialButtonGroup AppStoreBadge",
		),
	},
	{
		id: "formularios",
		...TEXTS.groups.formularios,
		components: names(
			"Input Textarea Select MultiSelect Autocomplete Checkbox Radio RadioGroup Toggle FieldGroup NumberInput DatePicker FileUpload Slider TagInput VerificationCodeInput ColorPicker ColorPickerDropdown TextEditor",
		),
	},
	{
		id: "navegacion",
		...TEXTS.groups.navegacion,
		components: names(
			"Tabs Dropdown ContextMenu SidebarNav HeaderNav Breadcrumbs Pagination PaginationDots Pager ProgressSteps CommandMenu TreeView SkipLink",
		),
	},
	{
		id: "capas",
		...TEXTS.groups.capas,
		components: names("Modal Slideout Popover HoverCard Tooltip HelpIcon CopyTooltip Spotlight"),
	},
	{
		id: "avisos-y-carga",
		...TEXTS.groups["avisos-y-carga"],
		components: names(
			"Alert Notification ToastProvider Banner EmptyState Spinner Skeleton ProgressBar ProgressCircle",
		),
	},
	{
		id: "etiquetas-e-identidad",
		...TEXTS.groups["etiquetas-e-identidad"],
		components: names(
			"Badge BadgeGroup Tag Avatar AvatarGroup AvatarLabel AvatarProfilePhoto FeaturedIcon IconTile AppIcon CheckIcon CheckItem Rating RatingBadge Kbd Highlight TokenSwatch",
		),
	},
	{
		id: "datos",
		...TEXTS.groups.datos,
		components: names(
			"Table FilterBar FilterMenu FilterPanel DataList MetricCard AnimatedNumber ActivityFeed CalendarView EventDetail",
		),
	},
	{
		id: "graficas",
		...TEXTS.groups.graficas,
		components: names("LineChart BarChart PieChart RadarChart ActivityGauge ChartLegend ChartMarker"),
	},
	{
		id: "estructura-de-pagina",
		...TEXTS.groups["estructura-de-pagina"],
		components: names(
			"Container PageHeader SectionHeader SectionLabel SectionFooter Card CardImage CardHeader CardBody CardFooter ContentDivider Accordion Disclosure LinkCard InlineCTA RegulaMessages RegulaLinks",
		),
	},
	{
		id: "contenido-y-medios",
		...TEXTS.groups["contenido-y-medios"],
		components: names(
			"Message MessageInput CodeSnippet Terminal ImageViewer Carousel CompareSlider VideoPlayer QRCode FileAttachment",
		),
	},
	{
		id: "fondos-y-maquetas",
		...TEXTS.groups["fondos-y-maquetas"],
		components: names(
			"BackgroundPattern BackgroundOverlay TransparencyGrid BrowserFrame ScreenMockup LaptopMockup PhoneMockup CreditCard ExampleCard ScaledPreview",
		),
	},
	{
		id: "web-de-marketing",
		...TEXTS.groups["web-de-marketing"],
		components: names(
			"Footer PricingCard Testimonial TeamMemberCard BlogPostCard SubscribeCard JobPostCard",
		),
	},
	{
		id: "stream",
		...TEXTS.groups.stream,
		stream: true,
		// Alerts, whole scenes, what goes over the game and the channel page
		components: names(
			"StreamAlert StreamEvents ChatBox ChatBadge StreamPinnedMessage StreamScene StreamCountdown CamFrame StreamGoal StreamPoll StreamCounter StreamMeter StreamStatus NowPlaying ChannelPanel ChannelBanner",
		),
	},
];

/**
 * Other words by which the site and the MCP find a component: in Spanish («tabla» finds `Table`) and those that other
 * systems use (`drawer` finds `Slideout`).
 */
export const COMPONENT_KEYWORDS: Readonly<Record<string, string>> = {
	button: "botón botones acción",
	input: "campo texto formulario contraseña password email correo teléfono caja de text field login form",
	"number-input": "número cantidad importe dinero euros precio",
	select: "desplegable opciones combobox listbox picker selector lista de",
	checkbox: "casilla marcar check",
	toggle: "interruptor switch encender apagar",
	table: "tabla datos data grid ordenable ordenar paginar",
	alert: "aviso error callout mensaje",
	"toast-provider": "aviso notificación deshacer borrar snackbar toaster flotante",
	"tree-view": "árbol carpetas arrastrar mover ordenar soltar",
	modal: "diálogo ventana dialog popup emergente confirmar confirmación lightbox delete confirmation confirm dialog cambios sin guardar",
	tooltip: "ayuda globo hint",
	tabs: "pestañas",
	badge: "etiqueta insignia chip píldora pill estado",
	"empty-state": "vacío estado sin resultados placeholder nada",
	"date-picker": "fecha calendario filtrar por fechas",
	"progress-bar": "progreso presupuesto límite gastado loading bar",
	"metric-card": "cifra comparar mes anterior kpi stat card",
	"command-menu":
		"búsqueda comandos buscador rápido teclado atajo command palette paleta spotlight search bar",
	"file-attachment": "archivo adjunto documento descargar pdf",
	"file-upload": "archivos adjuntos adjuntar subir dropzone arrastrar soltar subida",
	"activity-feed": "actividad comentarios historial timeline línea de tiempo cronología",
	"stream-scene": "escena empezando pausa offline",
	"stream-alert": "alerta follow sub raid",
	"chat-box": "chat mensajes moderar",
	slideout: "drawer sheet cajón panel lateral bandeja side panel",
	autocomplete: "combobox typeahead autocompletar sugerencias",
	"progress-steps": "stepper wizard asistente pasos",
	spinner: "loader loading cargando carga espera",
	skeleton: "loader loading cargando carga esqueleto shimmer",
	notification: "notificación toast snackbar aviso",
	"sidebar-nav": "sidebar barra lateral menú lateral navegación drawer",
	"header-nav": "navbar topbar barra superior menú principal navegación",
	accordion: "acordeón faq preguntas frecuentes plegable collapse",
	disclosure: "acordeón plegable collapse mostrar más desplegar",
	breadcrumbs: "migas de pan ruta",
	pagination: "páginas paginador",
	pager: "anterior siguiente",
	slider: "range rango deslizador volumen",
	"multi-select": "multiselección selección múltiple varios combobox",
	"tag-input": "chips etiquetas palabras clave tokens",
	tag: "etiqueta chip filtro",
	"verification-code-input": "otp pin 2fa código de un solo uso",
	textarea: "texto largo multilínea comentario",
	radio: "opción única",
	"radio-group": "opción única tarjetas de opciones",
	"button-group": "segmented control segmentado grupo",
	"button-utility": "icon button botón de icono",
	"toggle-button": "botón pulsado",
	"close-button": "cerrar aspa",
	dropdown: "menú desplegable acciones menu kebab user menu",
	"context-menu": "clic derecho menú secundario",
	popover: "emergente flotante popup",
	"hover-card": "vista previa preview al pasar",
	"image-viewer": "lightbox galería fotos ampliar zoom",
	carousel: "carrusel slider galería diapositivas",
	"compare-slider": "antes y después comparador",
	"video-player": "reproductor vídeo película",
	"now-playing": "música canción audio spotify",
	"code-snippet": "bloque de código resaltado syntax highlight",
	terminal: "consola shell línea de comandos",
	message: "chat burbuja conversación",
	"message-input": "prompt escribir mensaje chat caja",
	"text-editor": "wysiwyg texto enriquecido rich text",
	"color-picker": "selector de color paleta cuentagotas",
	"calendar-view": "calendario agenda horario semana mes citas crear evento",
	rating: "estrellas puntuación valorar stars",
	"rating-badge": "premio reseñas estrellas",
	"line-chart": "líneas área evolución sparkline",
	"bar-chart": "barras columnas histograma",
	"pie-chart": "tarta donut quesito circular reparto",
	"radar-chart": "araña spider",
	"activity-gauge": "anillos medidor gauge",
	"progress-circle": "anillo gauge circular porcentaje",
	"content-divider": "separator línea hr",
	"copy-value": "portapapeles clipboard",
	"copy-tooltip": "clipboard copiar",
	kbd: "tecla atajo shortcut",
	"inline-cta": "llamada a la acción promoción",
	banner: "cookies anuncio barra de aviso",
	"social-button": "login form iniciar sesión entrar google apple facebook",
	"social-button-group": "login iniciar sesión entrar",
	footer: "pie de página",
	container: "layout",
	card: "tarjeta tarjetas caja panel surface box tablero kanban board arrastrar",
	"page-header": "cabecera título de página",
	"section-header": "cabecera título de sección encabezado",
	"pricing-card": "precio plan tarifa suscripción",
	testimonial: "opinión cita reseña",
	"subscribe-card": "newsletter boletín correo",
	"blog-post-card": "artículo noticia",
	"avatar-group": "equipo personas apiladas",
	avatar: "foto de perfil usuario iniciales",
	"field-group": "fieldset grupo de campos formulario",
	"data-list": "description list lista de datos detalles clave valor",
	"filter-bar": "filtros buscar search bar",
	"filter-panel": "filtros facetas",
	"filter-menu": "filtros",
	"stream-countdown": "reloj temporizador timer",
	"stream-meter": "volumen micrófono audio",
	"stream-poll": "votación",
	"stream-goal": "objetivo",
	"credit-card": "tarjeta de crédito banco pago",
	"animated-number": "contador count up",
	"link-card": "enlace",
	"skip-link": "saltar al contenido",
};

/** `ButtonGroup` → `button-group`: the name of the card and of its URL (`/components/<slug>/`). */
export function slugOf(name: string): string {
	return name.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
}

/**
 * `CodeSnippet` → `Code snippet`: the name that is read (titles, navigation, cards, search). The identifier
 * (`CodeSnippet`) stays in the code: imports, props and references in the guide cards. Acronyms are not touched
 * (`InlineCTA` → `Inline CTA`).
 */
export function labelOf(name: string): string {
	const words = name.match(/[A-Z]+(?![a-z])|[A-Z]?[a-z0-9]+/g) ?? [name];
	return words.map((w, i) => (i === 0 || /^[A-Z]{2,}$/.test(w) ? w : w.toLowerCase())).join(" ");
}

/** All the components of the catalogue, in the order of the navigation. */
export function catalogComponents(): string[] {
	return COMPONENT_GROUPS.flatMap((g) => [...g.components]);
}

/** The section of the header that a route belongs to, or `undefined` on the home page. */
export function sectionOf(pathname: string): SectionId | undefined {
	const path = pathname.endsWith("/") ? pathname : `${pathname}/`;
	if (["/start/", "/changelog/"].some((p) => path.startsWith(p))) return "start";
	if (path.startsWith("/icons/")) return "icons";
	if (path.startsWith("/standards/")) return "standards";
	if (path.startsWith("/components/")) return "components";
	return undefined;
}

/** The group of a component by its name (`Button`) or its slug (`button`). */
export function groupOf(nameOrSlug: string): ComponentGroup | undefined {
	const slug = slugOf(nameOrSlug);
	return COMPONENT_GROUPS.find((g) => g.components.some((c) => slugOf(c) === slug));
}

/**
 * Previous and next of a component, in the order of the navigation and without leaving its section (Componentes or
 * Stream), and its related ones: the others in its group. A name outside the catalogue has none.
 */
export function neighborsOf(name: string): { prev?: string; next?: string; related: string[] } {
	const group = groupOf(name);
	if (!group) return { related: [] };
	const list = COMPONENT_GROUPS.filter((g) => g.stream === group.stream).flatMap((g) => [...g.components]);
	const i = list.findIndex((c) => slugOf(c) === slugOf(name));
	return {
		prev: list[i - 1],
		next: list[i + 1],
		related: group.components.filter((c) => slugOf(c) !== slugOf(name)),
	};
}

/**
 * The fixed-size Twitch canvases, with their page at real size (`/components/<slug>/full/`) and the props they are
 * painted with there (those of their usage snippet).
 */
export const FULL_SIZE: Readonly<
	Record<string, { width: number; height: number; props: Record<string, unknown> }>
> = {
	StreamScene: {
		width: 1920,
		height: 1080,
		props: { type: "brb", seconds: 480, countdownLabel: "Vuelvo en" },
	},
	ChannelBanner: {
		width: 1200,
		height: 480,
		props: {
			name: "Tu canal",
			tagline: "Directos tranquilos y conversación sin guion.",
			schedule: [
				{ day: "Lunes", time: "20:00" },
				{ day: "Miércoles", time: "20:00" },
				{ day: "Viernes", time: "22:00" },
			],
		},
	},
};
