// Catálogo único de la estructura de la web (design §2): qué secciones hay en la cabecera, en qué grupo va cada
// componente y en qué orden van las áreas de normas. De aquí salen la navegación, el índice de componentes, las
// descripciones de la búsqueda, las migas, los relacionados y anterior/siguiente. El orden y los nombres de los
// grupos son los de la navegación del diseño (`reference/docs-design/DocNav.dc.html`).
// Los componentes se nombran como en su ficha (`name` del frontmatter); un test comprueba que cada uno de la
// colección está en un solo grupo y que ningún grupo nombra uno que no existe.

export type SectionId = "start" | "components" | "icons" | "standards";

export interface Section {
	id: SectionId;
	label: string;
	/** Destino de la cabecera: la primera página de la sección. */
	href: string;
}

/** The four sections of the header, in order. No component type gets its own: the stream pieces are a group of Componentes. */
export const SECTIONS: readonly Section[] = [
	{ id: "start", label: "Empezar", href: "/start/install/" },
	{ id: "components", label: "Componentes", href: "/components/" },
	{ id: "icons", label: "Iconos", href: "/icons/" },
	{ id: "standards", label: "Normas", href: "/standards/" },
];

export interface StandardAreaEntry {
	/** Last segment of `/standards/<slug>/`; also the name of its YAML file. */
	slug: string;
	label: string;
}

/** The standards areas, in reading order. A test checks they match the files in content/standards. */
export const STANDARD_AREAS: readonly StandardAreaEntry[] = [
	{ slug: "naming", label: "Nombres" },
	{ slug: "language", label: "Idioma" },
	{ slug: "stack", label: "Stack y herramientas" },
	{ slug: "structure", label: "Estructura" },
	{ slug: "code", label: "Código" },
	{ slug: "testing", label: "Tests" },
	{ slug: "documentation", label: "Documentación" },
	{ slug: "versioning", label: "Versiones y dependencias" },
	{ slug: "security", label: "Seguridad" },
	{ slug: "composition", label: "Composición" },
	{ slug: "content", label: "Contenido" },
	{ slug: "color", label: "Color" },
	{ slug: "typography", label: "Tipografía" },
	{ slug: "layout", label: "Espaciado" },
	{ slug: "states", label: "Sombras y estados" },
	{ slug: "iconography", label: "Iconografía" },
	{ slug: "backgrounds", label: "Fondos" },
	{ slug: "brand", label: "Marca" },
	{ slug: "print", label: "Documentos y PDF" },
	{ slug: "components", label: "Componentes" },
	{ slug: "accessibility", label: "Accesibilidad" },
	{ slug: "performance", label: "Rendimiento" },
	{ slug: "seo", label: "SEO" },
	{ slug: "localization", label: "Internacionalización" },
	{ slug: "git", label: "Git" },
	{ slug: "ci", label: "CI" },
	{ slug: "process", label: "Proceso" },
	{ slug: "agents", label: "Agentes" },
];

export interface ComponentGroup {
	/** Ancla en `/components/` (`/components/#acciones`). */
	id: string;
	label: string;
	/** Para qué sirve el grupo, en una frase: la del mapa de grupos y la cabecera del grupo en `/components/`. */
	description: string;
	/** Live-stream pieces: always dark. */
	stream?: true;
	/** Nombres de componente, en el orden en que se muestran. */
	components: readonly string[];
}

const names = (list: string): string[] => list.split(" ");

/**
 * Los grupos de componentes, en orden: los de aplicación primero y el de Stream al final. Inside each group, the most
 * used go first, each variant after its main component and the rare ones at the end.
 */
export const COMPONENT_GROUPS: readonly ComponentGroup[] = [
	{
		id: "acciones",
		label: "Acciones",
		description: "Lo que se pulsa para que pase algo.",
		components: names(
			"Button ButtonUtility CloseButton ButtonGroup ToggleButton CopyValue SocialButton SocialButtonGroup AppStoreBadge",
		),
	},
	{
		id: "formularios",
		label: "Formularios",
		description: "Para pedir datos sin que duela.",
		components: names(
			"Input Textarea Select MultiSelect Autocomplete Checkbox Radio RadioGroup Toggle FieldGroup NumberInput DatePicker FileUpload Slider TagInput VerificationCodeInput ColorPicker ColorPickerDropdown TextEditor",
		),
	},
	{
		id: "navegacion",
		label: "Navegación",
		description: "Para moverse y saber dónde estás.",
		components: names(
			"Tabs Dropdown ContextMenu SidebarNav HeaderNav Breadcrumbs Pagination PaginationDots Pager ProgressSteps CommandMenu TreeView SkipLink",
		),
	},
	{
		id: "capas",
		label: "Capas",
		description: "Lo que aparece encima de la página.",
		components: names("Modal Slideout Popover HoverCard Tooltip HelpIcon CopyTooltip Spotlight"),
	},
	{
		id: "avisos-y-carga",
		label: "Avisos y carga",
		description: "Para decir qué pasa y cuánto falta.",
		components: names(
			"Alert Notification ToastProvider Banner EmptyState Spinner Skeleton ProgressBar ProgressCircle",
		),
	},
	{
		id: "etiquetas-e-identidad",
		label: "Etiquetas e identidad",
		description: "Estados, personas y marcas.",
		components: names(
			"Badge BadgeGroup Tag Avatar AvatarGroup AvatarLabel AvatarProfilePhoto FeaturedIcon IconTile AppIcon CheckIcon CheckItem Rating RatingBadge Kbd Highlight TokenSwatch",
		),
	},
	{
		id: "datos",
		label: "Datos",
		description: "Tablas, listas y cifras.",
		components: names(
			"Table FilterBar FilterMenu FilterPanel DataList MetricCard AnimatedNumber ActivityFeed CalendarView EventDetail",
		),
	},
	{
		id: "graficas",
		label: "Gráficas",
		description: "Números que se miran.",
		components: names("LineChart BarChart PieChart RadarChart ActivityGauge ChartLegend ChartMarker"),
	},
	{
		id: "estructura-de-pagina",
		label: "Estructura de página",
		description: "Cabeceras, secciones y pies.",
		components: names(
			"Container PageHeader SectionHeader SectionLabel SectionFooter CardHeader ContentDivider Accordion Disclosure LinkCard InlineCTA RegulaMessages RegulaLinks",
		),
	},
	{
		id: "contenido-y-medios",
		label: "Contenido y medios",
		description: "Texto largo, código, imágenes y vídeo.",
		components: names(
			"Message MessageInput CodeSnippet Terminal ImageViewer Carousel CompareSlider VideoPlayer QRCode FileAttachment",
		),
	},
	{
		id: "fondos-y-maquetas",
		label: "Fondos y maquetas",
		description: "Decorado y marcos.",
		components: names(
			"BackgroundPattern BackgroundOverlay TransparencyGrid BrowserFrame ScreenMockup LaptopMockup PhoneMockup CreditCard ExampleCard ScaledPreview",
		),
	},
	{
		id: "web-de-marketing",
		label: "Web de marketing",
		description: "Para contar la app a quien no la tiene.",
		components: names(
			"Footer PricingCard Testimonial TeamMemberCard BlogPostCard SubscribeCard JobPostCard",
		),
	},
	{
		id: "stream",
		label: "Stream",
		description: "Lo que se ve en un directo y en la página del canal.",
		stream: true,
		// Alerts, whole scenes, what goes over the game and the channel page
		components: names(
			"StreamAlert StreamEvents ChatBox ChatBadge StreamPinnedMessage StreamScene StreamCountdown CamFrame StreamGoal StreamPoll StreamCounter StreamMeter StreamStatus NowPlaying ChannelPanel ChannelBanner",
		),
	},
];

/**
 * Palabras en castellano por las que el filtro de la navegación encuentra un componente, además de su nombre
 * (las de DocNav.dc.html): "tabla" encuentra `Table`.
 */
export const COMPONENT_KEYWORDS: Readonly<Record<string, string>> = {
	button: "botón acción",
	input: "campo texto formulario",
	"number-input": "número cantidad importe dinero euros precio",
	select: "desplegable opciones",
	checkbox: "casilla",
	toggle: "interruptor",
	table: "tabla datos",
	alert: "aviso error",
	"toast-provider": "aviso notificación deshacer borrar",
	"tree-view": "árbol carpetas arrastrar mover ordenar",
	modal: "diálogo ventana",
	tooltip: "ayuda",
	tabs: "pestañas",
	badge: "etiqueta insignia",
	"empty-state": "vacío",
	"date-picker": "fecha calendario filtrar por fechas",
	"progress-bar": "progreso presupuesto límite gastado",
	"metric-card": "cifra comparar mes anterior",
	"command-menu": "búsqueda comandos buscador rápido teclado atajo",
	"file-attachment": "archivo adjunto documento descargar pdf",
	"file-upload": "archivos adjuntos adjuntar subir",
	"activity-feed": "actividad comentarios historial",
	"stream-scene": "escena empezando pausa offline",
	"stream-alert": "alerta follow sub raid",
	"chat-box": "chat mensajes",
};

/** `ButtonGroup` → `button-group`: el nombre de la ficha y de su URL (`/components/<slug>/`). */
export function slugOf(name: string): string {
	return name.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
}

/**
 * `CodeSnippet` → `Code snippet`: el nombre que se lee (títulos, navegación, cards, buscador). El identificador
 * (`CodeSnippet`) se queda en el código: importaciones, props y referencias en las fichas. Las siglas no se
 * tocan (`InlineCTA` → `Inline CTA`).
 */
export function labelOf(name: string): string {
	const words = name.match(/[A-Z]+(?![a-z])|[A-Z]?[a-z0-9]+/g) ?? [name];
	return words.map((w, i) => (i === 0 || /^[A-Z]{2,}$/.test(w) ? w : w.toLowerCase())).join(" ");
}

/** Todos los componentes del catálogo, en el orden de la navegación. */
export function catalogComponents(): string[] {
	return COMPONENT_GROUPS.flatMap((g) => [...g.components]);
}

/**
 * La sección de la cabecera a la que pertenece una ruta, o `undefined` en la portada.
 */
export function sectionOf(pathname: string): SectionId | undefined {
	const path = pathname.endsWith("/") ? pathname : `${pathname}/`;
	if (["/start/", "/recipes/", "/changelog/"].some((p) => path.startsWith(p))) return "start";
	if (path.startsWith("/icons/")) return "icons";
	if (path.startsWith("/standards/")) return "standards";
	if (path.startsWith("/components/")) return "components";
	return undefined;
}

/** El grupo de un componente por su nombre (`Button`) o su slug (`button`). */
export function groupOf(nameOrSlug: string): ComponentGroup | undefined {
	const slug = slugOf(nameOrSlug);
	return COMPONENT_GROUPS.find((g) => g.components.some((c) => slugOf(c) === slug));
}

/**
 * Anterior y siguiente de un componente, en el orden de la navegación y sin salir de su sección (Componentes o
 * Stream), y sus relacionados: los demás de su grupo. Un nombre fuera del catálogo no tiene ninguno.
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
 * Los lienzos de tamaño fijo de Twitch, con su página a tamaño real (`/components/<slug>/full/`) y las props con
 * las que se pintan allí (las de su fragmento de uso).
 */
export const FULL_SIZE: Readonly<
	Record<string, { width: number; height: number; props: Record<string, unknown> }>
> = {
	StreamScene: {
		width: 1920,
		height: 1080,
		props: { variant: "brb", seconds: 480, countdownLabel: "Vuelvo en" },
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
