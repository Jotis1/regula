// Navigation of the site, from the catalog (src/lib/catalog.ts): the pages that are not of a component, which the
// search and the tests use too, and the complete side navigation of DocNav.dc.html, with the components by groups. The
// names here are the Spanish ones; `named` puts those of another language.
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
import { type NavHref, type NavTexts, nav as TEXTS } from "./lib/i18n/es/nav";
import { hrefIn, type Lang } from "./lib/i18n/index";

export interface NavItem {
	label: string;
	href: string;
	/** More text by which the filter finds it (not shown). */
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
	/** Count shown next to the title (components of the section). */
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
	label: TEXTS.recipes,
	items: [
		{
			label: TEXTS.pages["/recipes/product-home/"],
			href: "/recipes/product-home/",
			keywords: "landing inicio app servicio",
		},
		{
			label: TEXTS.pages["/recipes/local-business/"],
			href: "/recipes/local-business/",
			keywords: "restaurante peluqueria taller tienda",
		},
		{
			label: TEXTS.pages["/recipes/catalogue/"],
			href: "/recipes/catalogue/",
			keywords: "menu platos productos lista",
		},
		{
			label: TEXTS.pages["/recipes/pricing/"],
			href: "/recipes/pricing/",
			keywords: "planes tarifas suscripcion",
		},
		{
			label: TEXTS.pages["/recipes/dashboard/"],
			href: "/recipes/dashboard/",
			keywords: "dashboard metricas resumen",
		},
		{
			label: TEXTS.pages["/recipes/management-list/"],
			href: "/recipes/management-list/",
			keywords: "tabla crud filtros paginar ordenar",
		},
		{
			label: TEXTS.pages["/recipes/form/"],
			href: "/recipes/form/",
			keywords: "cambios sin guardar editar crear errores validar",
		},
		{
			label: TEXTS.pages["/recipes/board/"],
			href: "/recipes/board/",
			keywords: "kanban columnas arrastrar tarjetas",
		},
		{
			label: TEXTS.pages["/recipes/calendar/"],
			href: "/recipes/calendar/",
			keywords: "agenda eventos citas crear evento detalle dia",
		},
		{
			label: TEXTS.pages["/recipes/live-panel/"],
			href: "/recipes/live-panel/",
			keywords: "obs overlay streaming chat moderar",
		},
	],
};
const countOf = (groups: NavGroup[]) => groups.reduce((n, g) => n + g.items.length, 0);

/** The side navigation, with the sections of the header: Empezar, Iconos, Componentes and Normas. */
export const docNav: NavSection[] = [
	{
		id: "start",
		title: TEXTS.sections.start,
		items: [
			{ label: TEXTS.pages["/"], href: "/" },
			{
				label: TEXTS.pages["/start/install/"],
				href: "/start/install/",
				keywords: "tailwind next astro",
			},
			{
				label: TEXTS.pages["/start/update/"],
				href: "/start/update/",
				keywords: "update upgrade migrar beta npm bun",
			},
			{
				label: TEXTS.pages["/start/brand/"],
				href: "/start/brand/",
				keywords: "brandCss color logo favicon cliente personalizar",
			},
			{
				label: TEXTS.pages["/start/typography/"],
				href: "/start/typography/",
				keywords: "prose markdown mdx blog letra fuente escala",
			},
			{
				label: TEXTS.pages["/start/mcp/"],
				href: "/start/mcp/",
				keywords: "mcp agente ia claude servidor",
			},
			{
				label: TEXTS.pages["/changelog/"],
				href: "/changelog/",
				keywords: "changelog versiones novedades",
			},
		],
		groups: [recipes],
	},
	{
		id: "icons",
		title: TEXTS.sections.icons,
		items: [
			{ label: TEXTS.pages["/icons/"], href: "/icons/" },
			{ label: TEXTS.pages["/icons/logos/"], href: "/icons/logos/" },
			{ label: TEXTS.pages["/icons/flags/"], href: "/icons/flags/", keywords: "paises countries" },
			{
				label: TEXTS.pages["/icons/payments/"],
				href: "/icons/payments/",
				keywords: "pagos tarjetas visa mastercard",
			},
			{
				label: TEXTS.pages["/icons/files/"],
				href: "/icons/files/",
				keywords: "carpetas pdf extensiones",
			},
			{ label: TEXTS.pages["/icons/cursors/"], href: "/icons/cursors/", keywords: "puntero mouse" },
		],
		groups: [],
	},
	{
		id: "components",
		title: TEXTS.sections.components,
		items: [],
		groups: components,
		count: countOf(components),
	},
	{
		id: "standards",
		title: TEXTS.sections.standards,
		items: [
			{
				label: TEXTS.pages["/standards/"],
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

/** The pages that are not of a component (home page, installation, recipes, icons and standards), by section. */
export const nav = docNav
	.filter((s) => s.items.length > 0)
	.map((s) => ({ id: s.id, title: s.title, items: [...s.items, ...s.groups.flatMap((g) => g.items)] }));

/** An entry with its name in another language. The components are named the same in every one. */
export const named = <T extends { href: string; label: string }>(item: T, texts: NavTexts): T => ({
	...item,
	label: texts.pages[item.href as NavHref] ?? item.label,
});

/** The block of the navigation that contains the path; what belongs to none (home page, 404) counts as Empezar. */
export const navSectionOf = (pathname: string): SectionId => sectionOf(pathname) ?? "start";

export const byId = (id: SectionId) => docNav.find((s) => s.id === id) as NavSection;
const ALL_COMPONENTS: NavItem = { label: TEXTS.pages["/components/"], href: "/components/" };
/** The current page for the navigation: every version of the changelog is the changelog. */
export const pageOf = (current: string) => (current.startsWith("/changelog/") ? "/changelog/" : current);
export const pagesOf = (section: NavSection): NavItem[] =>
	section.id === "components" ? [ALL_COMPONENTS, ...section.items] : section.items;

/** The name of a group of the navigation: one of components, or the recipes. */
export const groupLabel = (group: NavGroup, texts: NavTexts): string =>
	group.id === recipes.id ? texts.recipes : texts.groups[group.id as keyof NavTexts["groups"]].label;

/**
 * The menu of the header on a narrow screen: the four sections in the order of the header, each with what its side
 * navigation has. Only the sections have an icon.
 */
export function menuItems(current: string, lang: Lang = "es", texts: NavTexts = TEXTS): HeaderNavItem[] {
	const here = navSectionOf(current);
	const leaf = (item: NavItem): HeaderNavItem => ({
		label: named(item, texts).label,
		href: hrefIn(lang, item.href),
		current: item.href === pageOf(current),
	});
	return SECTIONS.map((s) => {
		const section = byId(s.id);
		return {
			label: texts.sections[s.id],
			icon: SECTION_ICONS[s.id],
			current: section.id === here,
			children: [
				...pagesOf(section).map(leaf),
				...section.groups.map((group) => ({
					label: groupLabel(group, texts),
					badge: String(group.items.length),
					children: group.items.map(leaf),
				})),
			],
		};
	});
}
