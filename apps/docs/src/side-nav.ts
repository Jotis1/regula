// The side navigation of a page (SideNav.astro), which only the server paints: its icons do not reach the browser as code.
import type { IconProp, SidebarNavItem } from "@jotis-me/react";
import {
	Announcement01,
	BarChart01,
	Bell01,
	BookClosed,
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
import { STANDARD_AREAS } from "./lib/catalog";
import { fold } from "./lib/fold";
import { byId, type NavGroup, type NavItem, navSectionOf, pageOf, pagesOf } from "./nav";

/** The icon of each group of pages or components and each standards area, by its id. A test checks none is missing or repeated. */
const GROUP_ICONS: Record<string, IconProp> = {
	recetas: BookClosed,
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
	composition: LayoutAlt01,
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

/** The icon of each page of the first level, by its address. */
const PAGE_ICONS: Record<string, IconProp | undefined> = {
	"/": HomeLine,
	"/start/install/": Download01,
	"/start/typography/": Type01,
	"/start/mcp/": Server01,
	"/changelog/": ClockRewind,
	"/icons/": Grid01,
	"/icons/logos/": Globe01,
	"/icons/flags/": Flag01,
	"/icons/payments/": CreditCard01,
	"/icons/files/": File06,
	"/icons/cursors/": Cursor01,
	"/standards/": List,
	"/components/": Grid01,
	...Object.fromEntries(STANDARD_AREAS.map((a) => [`/standards/${a.slug}/`, AREA_ICONS[a.slug]])),
};

export interface SidebarTree {
	items: SidebarNavItem[];
	/** Texto extra por el que el filtro encuentra un enlace, ya sin tildes, por `href`. Solo lo que no está en su nombre. */
	keywords: Record<string, string>;
}

const wordsOf = (item: NavItem) => (item.keywords ? fold(item.keywords) : undefined);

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
		return {
			label: item.label,
			href: item.href,
			icon: PAGE_ICONS[item.href],
			current: item.href === pageOf(current),
		};
	};
	const parent = (group: NavGroup): SidebarNavItem => ({
		label: group.label,
		icon: GROUP_ICONS[group.id],
		badge: String(group.items.length),
		children: group.items.map(leaf),
	});
	return { items: [...pagesOf(section).map(leaf), ...section.groups.map(parent)], keywords };
}
