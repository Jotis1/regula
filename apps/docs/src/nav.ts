// Navegación de la web, desde el catálogo (src/lib/catalog.ts): las páginas que no son de componente, que usan
// también la búsqueda y los tests, y la navegación lateral completa de DocNav.dc.html, con los componentes por
// grupos. Los textos van en castellano; las URLs, en inglés.
import type { HeaderNavItem, IconProp, SidebarNavItem } from "@jotis-me/react";
import {
	Announcement01,
	BarChart01,
	Bell01,
	BookOpen01,
	Brush01,
	CheckDone01,
	ClockRewind,
	Code02,
	Compass03,
	CpuChip01,
	CreditCard01,
	Cube01,
	Cursor01,
	CursorClick01,
	Download01,
	Edit05,
	Eye,
	File02,
	File06,
	Flag01,
	Folder,
	GitBranch01,
	Globe01,
	Grid01,
	HomeLine,
	Image01,
	Laptop02,
	LayersThree01,
	LayoutAlt01,
	List,
	Lock01,
	MessageSquare01,
	Package,
	Palette,
	PlayCircle,
	Printer,
	RefreshCcw01,
	Route,
	Ruler,
	SearchMd,
	Server01,
	Speedometer02,
	Star06,
	Sun,
	Table,
	Tag01,
	TextInput,
	Tool02,
	Translate01,
	Type01,
	VideoRecorder,
} from "@untitledui/icons";
import {
	COMPONENT_GROUPS,
	COMPONENT_KEYWORDS,
	labelOf,
	SECTIONS,
	type SectionId,
	STANDARD_AREAS,
	sectionOf,
	slugOf,
} from "./lib/catalog";
import { fold } from "./lib/fold";

export interface NavItem {
	label: string;
	href: string;
	/** Más texto por el que lo encuentra el filtro (no se muestra). */
	keywords?: string;
	/** Only on the first level: the components of a group have none. */
	icon?: IconProp;
}
export interface NavGroup {
	id: string;
	label: string;
	icon?: IconProp;
	items: NavItem[];
}
export interface NavSection {
	id: "start" | "icons" | "components" | "standards";
	title: string;
	items: NavItem[];
	groups: NavGroup[];
	/** Recuento que se muestra junto al título (componentes de la sección). */
	count?: number;
}

/** The icon of each section, component group and standards area, by its id. A test checks none is missing or repeated. */
const SECTION_ICONS: Record<SectionId, IconProp> = {
	start: Flag01,
	components: Cube01,
	icons: Image01,
	standards: BookOpen01,
};
const GROUP_ICONS: Record<string, IconProp> = {
	acciones: CursorClick01,
	formularios: TextInput,
	navegacion: Compass03,
	capas: LayersThree01,
	"avisos-y-carga": Bell01,
	"etiquetas-e-identidad": Tag01,
	datos: Table,
	graficas: BarChart01,
	"estructura-de-pagina": LayoutAlt01,
	"contenido-y-medios": PlayCircle,
	"fondos-y-maquetas": Laptop02,
	"web-de-marketing": Announcement01,
	stream: VideoRecorder,
};
const AREA_ICONS: Record<string, IconProp> = {
	naming: Tag01,
	language: MessageSquare01,
	stack: Tool02,
	structure: Folder,
	code: Code02,
	testing: CheckDone01,
	documentation: File02,
	versioning: Package,
	security: Lock01,
	content: Edit05,
	color: Palette,
	typography: Type01,
	layout: Ruler,
	states: Sun,
	iconography: Star06,
	backgrounds: Image01,
	brand: Brush01,
	print: Printer,
	components: Cube01,
	accessibility: Eye,
	performance: Speedometer02,
	seo: SearchMd,
	localization: Translate01,
	git: GitBranch01,
	ci: RefreshCcw01,
	process: Route,
	agents: CpuChip01,
};

const components: NavGroup[] = COMPONENT_GROUPS.map((g) => ({
	id: g.id,
	label: g.label,
	icon: GROUP_ICONS[g.id],
	items: g.components.map((name) => ({
		label: labelOf(name),
		href: `/components/${slugOf(name)}/`,
		keywords: [name, COMPONENT_KEYWORDS[slugOf(name)]].filter(Boolean).join(" "),
	})),
}));
const countOf = (groups: NavGroup[]) => groups.reduce((n, g) => n + g.items.length, 0);

/** La navegación lateral, con las secciones de la cabecera: Empezar, Iconos, Componentes y Normas. */
export const docNav: NavSection[] = [
	{
		id: "start",
		title: "Empezar",
		items: [
			{ label: "Qué es Regula", href: "/", icon: HomeLine },
			{
				label: "Instalación",
				href: "/start/install/",
				keywords: "tailwind next astro",
				icon: Download01,
			},
			{
				label: "Tipografía y textos largos",
				href: "/start/typography/",
				keywords: "prose markdown mdx blog letra fuente escala",
				icon: Type01,
			},
			{
				label: "Servidor MCP",
				href: "/start/mcp/",
				keywords: "mcp agente ia claude servidor",
				icon: Server01,
			},
			{
				label: "Historial de cambios",
				href: "/changelog/",
				keywords: "changelog versiones novedades",
				icon: ClockRewind,
			},
		],
		groups: [],
	},
	{
		id: "icons",
		title: "Iconos",
		items: [
			{ label: "Galería de iconos", href: "/icons/", icon: Grid01 },
			{ label: "Logos de terceros", href: "/icons/logos/", icon: Globe01 },
			{ label: "Banderas", href: "/icons/flags/", keywords: "paises countries", icon: Flag01 },
			{
				label: "Métodos de pago",
				href: "/icons/payments/",
				keywords: "pagos tarjetas visa mastercard",
				icon: CreditCard01,
			},
			{
				label: "Iconos de archivo",
				href: "/icons/files/",
				keywords: "carpetas pdf extensiones",
				icon: File06,
			},
			{ label: "Cursores", href: "/icons/cursors/", keywords: "puntero mouse", icon: Cursor01 },
		],
		groups: [],
	},
	{ id: "components", title: "Componentes", items: [], groups: components, count: countOf(components) },
	{
		id: "standards",
		title: "Normas",
		items: [
			{
				label: "Todas las normas",
				href: "/standards/",
				keywords: "reglas desarrollo diseño fundamentos convenciones",
				icon: List,
			},
			...STANDARD_AREAS.map((a) => ({
				label: a.label,
				href: `/standards/${a.slug}/`,
				icon: AREA_ICONS[a.slug],
			})),
		],
		groups: [],
	},
];

/** Las páginas que no son de componente (portada, instalación, iconos y normas), por sección. */
export const nav = docNav.filter((s) => s.items.length > 0).map((s) => ({ title: s.title, items: s.items }));

export interface SidebarTree {
	items: SidebarNavItem[];
	/** Texto extra por el que el filtro encuentra un enlace, ya sin tildes, por `href`. Solo lo que no está en su nombre. */
	keywords: Record<string, string>;
}

/** El bloque de la navegación que contiene la ruta; lo que no es de ninguno (portada, 404) cuenta como Empezar. */
export const navSectionOf = (pathname: string): SectionId => sectionOf(pathname) ?? "start";

const byId = (id: SectionId) => docNav.find((s) => s.id === id) as NavSection;
const ALL_COMPONENTS: NavItem = { label: "Todos los componentes", href: "/components/", icon: Grid01 };
const wordsOf = (item: NavItem) => (item.keywords ? fold(item.keywords) : undefined);

/** The current page for the navigation: every version of the changelog is the changelog. */
const pageOf = (current: string) => (current.startsWith("/changelog/") ? "/changelog/" : current);
const pagesOf = (section: NavSection): NavItem[] =>
	section.id === "components" ? [ALL_COMPONENTS, ...section.items] : section.items;

/**
 * Los elementos de `SidebarNav` de una página: el árbol de su sección. Los grupos de Componentes son desplegables, con el
 * de la página actual abierto.
 */
export function sidebarTree(current: string): SidebarTree {
	const section = byId(navSectionOf(current));
	const keywords: Record<string, string> = {};
	const leaf = (item: NavItem): SidebarNavItem => {
		const extra = wordsOf(item);
		if (extra) keywords[item.href] = extra;
		return { label: item.label, href: item.href, icon: item.icon, active: item.href === pageOf(current) };
	};
	const parent = (group: NavGroup): SidebarNavItem => ({
		label: group.label,
		icon: group.icon,
		badge: String(group.items.length),
		children: group.items.map(leaf),
	});
	return { items: [...pagesOf(section).map(leaf), ...section.groups.map(parent)], keywords };
}

/**
 * The menu of the header on a narrow screen: the four sections in the order of the header, each with what its side
 * navigation has. Only the sections have an icon.
 */
export function menuItems(current: string): HeaderNavItem[] {
	const here = navSectionOf(current);
	const leaf = (item: NavItem): HeaderNavItem => ({
		label: item.label,
		href: item.href,
		current: item.href === pageOf(current),
	});
	return SECTIONS.map((s) => {
		const section = byId(s.id);
		return {
			label: section.title,
			icon: SECTION_ICONS[s.id],
			current: section.id === here,
			children: [
				...pagesOf(section).map(leaf),
				...section.groups.map((group) => ({
					label: group.label,
					badge: String(group.items.length),
					children: group.items.map(leaf),
				})),
			],
		};
	});
}
