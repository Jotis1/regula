import { loadRenderers } from "astro:container";
import { getContainerRenderer } from "@astrojs/react";
import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";
import SideNav from "../src/components/SideNav.astro";
import { COMPONENT_GROUPS, STANDARD_AREAS } from "../src/lib/catalog";
import { menuItems, navSectionOf } from "../src/nav";
import { sidebarTree } from "../src/side-nav";

describe("sidebarTree, en el lateral", () => {
	it("Componentes: «Todos los componentes» y todos los grupos con su recuento, los del directo incluidos", () => {
		const { items } = sidebarTree("/components/button/");
		expect(items[0]).toMatchObject({ label: "Todos los componentes", href: "/components/" });
		const parents = items.slice(1);
		expect(parents).toHaveLength(13);
		expect(parents.map((p) => [p.label, p.badge])).toEqual(
			COMPONENT_GROUPS.map((g) => [g.label, String(g.components.length)]),
		);
	});

	it("marca la página actual y su grupo", () => {
		const { items } = sidebarTree("/components/button/");
		const acciones = items.find((i) => i.label === "Acciones");
		expect(acciones?.children?.find((c) => c.current)?.href).toBe("/components/button/");
		expect(items.flatMap((i) => i.children ?? []).filter((c) => c.current)).toHaveLength(1);
	});

	it("un componente del directo: el mismo árbol de Componentes, con su grupo marcado", () => {
		const { items } = sidebarTree("/components/stream-scene/");
		expect(items).toHaveLength(14);
		expect(items.find((i) => i.label === "Stream")?.children?.some((c) => c.current)).toBe(true);
	});

	it("Normas: solo páginas; Empezar: sus páginas y las recetas en un grupo", () => {
		const found = sidebarTree("/standards/color/").items;
		expect(found).toHaveLength(STANDARD_AREAS.length + 1);
		expect(found.every((i) => i.href && !i.children)).toBe(true);
		const start = sidebarTree("/start/install/").items;
		expect(start.map((i) => i.href)).toEqual([
			"/",
			"/start/install/",
			"/start/update/",
			"/start/brand/",
			"/start/typography/",
			"/start/mcp/",
			"/changelog/",
			undefined,
		]);
		const group = sidebarTree("/recipes/pricing/").items.at(-1);
		expect(group?.children?.map((c) => c.href)).toEqual([
			"/recipes/product-home/",
			"/recipes/local-business/",
			"/recipes/catalogue/",
			"/recipes/pricing/",
			"/recipes/dashboard/",
			"/recipes/management-list/",
			"/recipes/form/",
			"/recipes/board/",
			"/recipes/calendar/",
			"/recipes/live-panel/",
		]);
		expect(group?.children?.filter((c) => c.current).map((c) => c.label)).toEqual(["Precios"]);
	});

	it("la portada, el historial y la 404 están en Empezar", () => {
		for (const path of ["/", "/changelog/", "/esto-no-existe/"]) expect(navSectionOf(path)).toBe("start");
	});

	it("every first-level option has its own icon, and the components of a group have none", () => {
		const trees = ["/", "/components/", "/icons/", "/standards/"].map((p) => sidebarTree(p).items);
		for (const items of [...trees, menuItems("/")]) {
			const icons = items.map((i) => i.icon);
			expect(items.filter((i) => !i.icon).map((i) => i.label)).toEqual([]);
			expect(new Set(icons).size, String(items[0]?.label)).toBe(items.length);
			expect(items.flatMap((i) => i.children ?? []).filter((c) => c.icon)).toEqual([]);
		}
	});

	it("«tabla» llega a Table por las palabras clave", () => {
		const { keywords } = sidebarTree("/components/button/");
		expect(keywords["/components/table/"]).toContain("tabla");
	});
});

describe("menuItems", () => {
	it("has the four sections in the order of the header, with the one of the page as the current one", () => {
		expect(menuItems("/standards/color/").map((i) => [i.label, i.current])).toEqual([
			["Empezar", false],
			["Componentes", false],
			["Iconos", false],
			["Normas", true],
		]);
	});

	it("each section has what its side navigation has, and marks the same page", () => {
		for (const [at, path] of [
			"/changelog/2/",
			"/components/button/",
			"/icons/flags/",
			"/standards/color/",
		].entries()) {
			const flat = (
				items: readonly { label?: unknown; href?: string; children?: readonly object[] }[],
			): unknown[] => items.map((i) => [i.label, i.href, i.children && flat(i.children)]);
			const tree = sidebarTree(path).items;
			const section = menuItems(path)[at];
			expect(flat(section?.children ?? [])).toEqual(flat(tree));
			const marked = (section?.children ?? [])
				.flatMap((i) => [i, ...(i.children ?? [])])
				.filter((i) => i.current);
			const active = tree.flatMap((i) => [i, ...(i.children ?? [])]).filter((i) => i.current);
			expect(marked.map((i) => i.label)).toEqual(active.map((i) => i.label));
			expect(marked).toHaveLength(1);
		}
	});
});

describe("SideNav", () => {
	const html = { lateral: "" };
	beforeAll(async () => {
		const renderers = await loadRenderers([getContainerRenderer()]);
		const container = await AstroContainer.create({ renderers });
		html.lateral = await container.renderToString(SideNav, {
			props: { current: "/components/button/" },
			request: new Request("https://regula.jotis.me/components/button/"),
		});
	});

	it("pinta en el servidor los <details> con el grupo actual abierto y aria-current", () => {
		const { lateral } = html;
		expect(lateral).toContain('aria-label="Documentación"');
		expect(lateral).toMatch(/<details[^>]* open[^>]*>/);
		expect(lateral).toContain('aria-current="page"');
		expect(lateral.match(/<details/g)).toHaveLength(13);
	});

	it("the filter is there from the first paint and hides only without JavaScript", () => {
		expect(html.lateral).toContain('class="noscript:[');
		expect(html.lateral).toContain("&gt;nav&gt;*:has(input)]:hidden");
		expect(html.lateral).toContain('aria-label="Filtrar navegación"');
	});
});
