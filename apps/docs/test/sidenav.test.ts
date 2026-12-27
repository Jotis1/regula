import { loadRenderers } from "astro:container";
import { getContainerRenderer } from "@astrojs/react";
import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";
import SideNav from "../src/components/SideNav.astro";
import { COMPONENT_GROUPS, STANDARD_AREAS } from "../src/lib/catalog";
import { navSectionOf, sidebarTree } from "../src/nav";

describe("sidebarTree, en el lateral", () => {
	it("Componentes: «Todos los componentes» y todos los grupos con su recuento, los del directo incluidos", () => {
		const { items } = sidebarTree("/components/button/", "section");
		expect(items[0]).toMatchObject({ label: "Todos los componentes", href: "/components/" });
		const parents = items.slice(1);
		expect(parents).toHaveLength(13);
		expect(parents.map((p) => [p.label, p.badge])).toEqual(
			COMPONENT_GROUPS.map((g) => [g.label, String(g.components.length)]),
		);
	});

	it("marca la página actual y su grupo", () => {
		const { items } = sidebarTree("/components/button/", "section");
		const acciones = items.find((i) => i.label === "Acciones");
		expect(acciones?.children?.find((c) => c.active)?.href).toBe("/components/button/");
		expect(items.flatMap((i) => i.children ?? []).filter((c) => c.active)).toHaveLength(1);
	});

	it("un componente del directo: el mismo árbol de Componentes, con su grupo marcado", () => {
		const { items } = sidebarTree("/components/stream-scene/", "section");
		expect(items).toHaveLength(14);
		expect(items.find((i) => i.label === "Stream")?.children?.some((c) => c.active)).toBe(true);
	});

	it("Normas y Empezar: solo páginas, sin grupos", () => {
		const found = sidebarTree("/standards/color/", "section").items;
		expect(found).toHaveLength(STANDARD_AREAS.length + 1);
		expect(found.every((i) => i.href && !i.children)).toBe(true);
		const start = sidebarTree("/start/install/", "section").items;
		expect(start.map((i) => i.href)).toEqual([
			"/",
			"/start/install/",
			"/start/typography/",
			"/start/mcp/",
			"/changelog/",
		]);
	});

	it("la portada, el historial y la 404 están en Empezar", () => {
		for (const path of ["/", "/changelog/", "/esto-no-existe/"]) expect(navSectionOf(path)).toBe("start");
	});

	it("every first-level option has its own icon, and the components of a group have none", () => {
		const trees = ["/", "/components/", "/icons/", "/standards/"].map(
			(p) => sidebarTree(p, "section").items,
		);
		for (const items of [...trees, sidebarTree("/", "all").items]) {
			const icons = items.map((i) => i.icon);
			expect(items.filter((i) => !i.icon).map((i) => i.label)).toEqual([]);
			expect(new Set(icons).size, String(items[0]?.label)).toBe(items.length);
			expect(items.flatMap((i) => i.children ?? []).filter((c) => c.icon)).toEqual([]);
		}
	});

	it("«tabla» llega a Table por las palabras clave", () => {
		const { keywords } = sidebarTree("/components/button/", "section");
		expect(keywords["/components/table/"]).toContain("tabla");
	});
});

describe("sidebarTree, en el menú", () => {
	it("lleva los cuatro bloques y solo abre el de la página actual", () => {
		const { items } = sidebarTree("/standards/color/", "all");
		expect(items.map((i) => [i.label, i.defaultOpen])).toEqual([
			["Empezar", false],
			["Componentes", false],
			["Iconos", false],
			["Normas", true],
		]);
	});

	it("los grupos son enlaces a su ancla y el filtro los encuentra por sus componentes", () => {
		const { items, keywords } = sidebarTree("/components/button/", "all");
		const components = items.find((i) => i.label === "Componentes");
		expect(components?.defaultOpen).toBe(true);
		expect(components?.children?.map((c) => c.href)).toEqual([
			"/components/",
			...COMPONENT_GROUPS.map((g) => `/components/#${g.id}`),
		]);
		expect(keywords["/components/#datos"]).toContain("tabla");
		expect(items.find((i) => i.label === "Stream")).toBeUndefined();
	});
});

describe("SideNav", () => {
	let html: Record<"lateral" | "menu", string> = { lateral: "", menu: "" };
	beforeAll(async () => {
		const renderers = await loadRenderers([getContainerRenderer()]);
		const container = await AstroContainer.create({ renderers });
		const render = (props: Record<string, unknown>) =>
			container.renderToString(SideNav, {
				props,
				request: new Request("https://regula.jotis.me/components/button/"),
			});
		html = {
			lateral: await render({ current: "/components/button/" }),
			menu: await render({ current: "/components/button/", idPrefix: "menu" }),
		};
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

	it("el menú lleva los cuatro bloques y sus propios ids", () => {
		expect(html.menu?.match(/<details/g)).toHaveLength(4);
		// Los ids del campo los pone React con un prefijo por componente dentro de una misma página (aquí cada
		// render es una página aparte, así que se comprueba en el e2e); los de SideNav llevan el `idPrefix`
		expect(html.lateral).toContain('id="docnav-keywords"');
		expect(html.menu).toContain('id="menu-keywords"');
	});
});
