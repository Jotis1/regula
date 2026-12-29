// Navegación de la web, desde el catálogo (src/lib/catalog.ts): las páginas que no son de componente, que usan
// también la búsqueda y los tests, y la navegación lateral completa de DocNav.dc.html, con los componentes por
// grupos. Los textos van en castellano; las URLs, en inglés.
import type { HeaderNavItem, IconProp } from "@jotis-me/react";
import { BookOpen01, Cube01, Flag01, Image01 } from "@untitledui/icons";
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

export interface NavItem {
	label: string;
	href: string;
	/** Más texto por el que lo encuentra el filtro (no se muestra). */
	keywords?: string;
}
export interface NavGroup {
	id: string;
	label: string;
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

/** The icon of each section. The rest are in `side-nav.ts`: the menu of the header does not paint them, so it does not load them. */
const SECTION_ICONS: Record<SectionId, IconProp> = {
	start: Flag01,
	components: Cube01,
	icons: Image01,
	standards: BookOpen01,
};
const components: NavGroup[] = COMPONENT_GROUPS.map((g) => ({
	id: g.id,
	label: g.label,
	items: g.components.map((name) => ({
		label: labelOf(name),
		href: `/components/${slugOf(name)}/`,
		keywords: [name, COMPONENT_KEYWORDS[slugOf(name)]].filter(Boolean).join(" "),
	})),
}));
/** The recipes, one for each type of page, in the order they are read. */
export const recipes: NavGroup = {
	id: "recetas",
	label: "Recetas",
	items: [
		{
			label: "Portada de un producto",
			href: "/recipes/product-home/",
			keywords: "landing inicio app servicio",
		},
		{
			label: "Portada de un negocio local",
			href: "/recipes/local-business/",
			keywords: "restaurante peluqueria taller tienda",
		},
		{
			label: "Carta o catálogo",
			href: "/recipes/catalogue/",
			keywords: "menu platos productos lista",
		},
		{ label: "Precios", href: "/recipes/pricing/", keywords: "planes tarifas suscripcion" },
		{ label: "Panel", href: "/recipes/dashboard/", keywords: "dashboard metricas resumen" },
		{
			label: "Lista de gestión",
			href: "/recipes/management-list/",
			keywords: "tabla crud filtros paginar ordenar",
		},
		{
			label: "Formulario",
			href: "/recipes/form/",
			keywords: "cambios sin guardar editar crear errores validar",
		},
		{ label: "Tablero", href: "/recipes/board/", keywords: "kanban columnas arrastrar tarjetas" },
		{
			label: "Calendario",
			href: "/recipes/calendar/",
			keywords: "agenda eventos citas crear evento detalle dia",
		},
		{
			label: "Panel del directo",
			href: "/recipes/live-panel/",
			keywords: "obs overlay streaming chat moderar",
		},
	],
};
const countOf = (groups: NavGroup[]) => groups.reduce((n, g) => n + g.items.length, 0);

/** La navegación lateral, con las secciones de la cabecera: Empezar, Iconos, Componentes y Normas. */
export const docNav: NavSection[] = [
	{
		id: "start",
		title: "Empezar",
		items: [
			{ label: "Qué es Regula", href: "/" },
			{
				label: "Instalación",
				href: "/start/install/",
				keywords: "tailwind next astro",
			},
			{
				label: "Tipografía y textos largos",
				href: "/start/typography/",
				keywords: "prose markdown mdx blog letra fuente escala",
			},
			{
				label: "Servidor MCP",
				href: "/start/mcp/",
				keywords: "mcp agente ia claude servidor",
			},
			{
				label: "Historial de cambios",
				href: "/changelog/",
				keywords: "changelog versiones novedades",
			},
		],
		groups: [recipes],
	},
	{
		id: "icons",
		title: "Iconos",
		items: [
			{ label: "Galería de iconos", href: "/icons/" },
			{ label: "Logos de terceros", href: "/icons/logos/" },
			{ label: "Banderas", href: "/icons/flags/", keywords: "paises countries" },
			{
				label: "Métodos de pago",
				href: "/icons/payments/",
				keywords: "pagos tarjetas visa mastercard",
			},
			{
				label: "Iconos de archivo",
				href: "/icons/files/",
				keywords: "carpetas pdf extensiones",
			},
			{ label: "Cursores", href: "/icons/cursors/", keywords: "puntero mouse" },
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
			},
			...STANDARD_AREAS.map((a) => ({
				label: a.label,
				href: `/standards/${a.slug}/`,
			})),
		],
		groups: [],
	},
];

/** Las páginas que no son de componente (portada, instalación, recetas, iconos y normas), por sección. */
export const nav = docNav
	.filter((s) => s.items.length > 0)
	.map((s) => ({ title: s.title, items: [...s.items, ...s.groups.flatMap((g) => g.items)] }));

/** El bloque de la navegación que contiene la ruta; lo que no es de ninguno (portada, 404) cuenta como Empezar. */
export const navSectionOf = (pathname: string): SectionId => sectionOf(pathname) ?? "start";

export const byId = (id: SectionId) => docNav.find((s) => s.id === id) as NavSection;
const ALL_COMPONENTS: NavItem = { label: "Todos los componentes", href: "/components/" };
/** The current page for the navigation: every version of the changelog is the changelog. */
export const pageOf = (current: string) => (current.startsWith("/changelog/") ? "/changelog/" : current);
export const pagesOf = (section: NavSection): NavItem[] =>
	section.id === "components" ? [ALL_COMPONENTS, ...section.items] : section.items;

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
