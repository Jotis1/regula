// Component pages: card, live examples, props, code snippets and navigation.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { Locator, Page } from "@playwright/test";
import { COMPONENT_GROUPS, labelOf } from "../src/lib/catalog";
import { expect, islandOf, hydrated as islandReady, test, themeReady } from "./fixtures";

/** The code block (CodeSnippet) is a `client:visible` island: its tabs respond after it hydrates. */
async function hydrated(page: Page, selector: string) {
	const island = page.locator(`${selector} astro-island`);
	await island.scrollIntoViewIfNeeded();
	await islandReady(island);
}

const dir = join(import.meta.dirname, "../src/content/components");
const pages = readdirSync(dir)
	.map((f) => ({
		slug: f.replace(/\.md$/, ""),
		name: (readFileSync(join(dir, f), "utf8").match(/^name: (.+)$/m) as RegExpMatchArray)[1] as string,
	}))
	.map((p) => ({ ...p, label: labelOf(p.name) }));

// The side tree is the same on every component page, stream pieces included
for (const start of ["/components/button/", "/components/stream-scene/"])
	test(`la navegación lateral de ${start} lista todas las páginas de componente`, async ({ page }) => {
		await page.goto(start);
		const nav = page.getByRole("navigation", { name: "Documentación" });
		for (const { label, slug } of pages)
			await expect(
				nav.getByRole("link", { name: label, exact: true, includeHidden: true }),
			).toHaveAttribute("href", `/components/${slug}/`);
	});

/**
 * The component in a parent that does not stretch it. A `@container` box does not count the width of its content, so without
 * a width of its own it is left with none (design D1 of first-real-site-fixes). `content`: what it takes without that rule.
 */
const inCenteredColumn = (example: Locator) =>
	example.evaluate((preview) => {
		const stage = preview.querySelector("[data-playground-stage]") ?? preview.firstElementChild;
		// Some examples limit their component with a box of their own, which would hide it
		const wrapped = stage?.querySelector(":scope > div[class^='mx-auto'] > :only-child");
		const column = document.createElement("div");
		column.style.cssText = "display:flex;flex-direction:column;align-items:center;width:800px";
		column.append(...(wrapped ? [wrapped] : (stage?.children ?? [])));
		document.body.append(column);
		const widths = () => [...column.children].map((e) => Math.round(e.getBoundingClientRect().width));
		const own = widths();
		for (const box of column.querySelectorAll<HTMLElement>("*")) box.style.containerType = "normal";
		return { own, content: widths() };
	});

for (const { slug, name, label } of pages) {
	test(`${name}: ficha, ejemplos vivos, props y código`, async ({ page }) => {
		await page.goto(`/components/${slug}/`);
		// The first one: the PageHeader example renders its own <h1>. It reads «Code snippet», not «CodeSnippet»
		await expect(page.getByRole("heading", { level: 1 }).first()).toHaveText(label);
		await expect(page.getByRole("link", { name: label, exact: true })).toHaveAttribute(
			"aria-current",
			"page",
		);
		// The interactive example hydrates when it comes into view: after that it renders the component
		const example = page.locator("section[aria-labelledby=ejemplo]");
		await example.scrollIntoViewIfNeeded();
		await islandReady(example.locator("astro-island").first());
		await expect(example.locator("[data-playground-preview]")).toBeVisible();
		expect(await page.locator("section[aria-labelledby=props] tbody tr").count()).toBeGreaterThan(0);
		const code = page.locator("[data-code-tabs]");
		await expect(code.getByRole("tabpanel")).toContainText(
			// The snippet also imports the other components it uses, and the types of its lists
			new RegExp(`import \\{ ${name}(, (type )?\\w+)* \\} from "@jotis-me/react";`),
		);
		const { own, content } = await inCenteredColumn(example.locator("[data-playground-preview]"));
		expect(own.length, "the component is in the column").toBeGreaterThan(0);
		for (const [i, width] of own.entries())
			expect(width, `${name}: its width in a centered column`).toBeGreaterThanOrEqual(content[i] ?? 0);
	});
}

test("TeamMemberCard with a photo is not left with no width either, and two cards share a row", async ({
	page,
}) => {
	await page.goto("/components/team-member-card/");
	const preview = page.locator("[data-playground-preview]");
	await islandReady(islandOf(preview));
	await page.locator('[data-prop="variant"] button').first().click();
	await page.getByRole("option", { name: "image-top", exact: true }).click();
	await expect(preview.locator("article")).toHaveClass(/@container/);
	const { own } = await inCenteredColumn(preview);
	expect(own).toEqual([800]);
	const row = await page.locator("body > div:last-of-type > article").evaluate((card) => {
		const parent = card.parentElement as HTMLElement;
		parent.style.cssText = "display:flex;gap:24px;width:800px";
		parent.append(card.cloneNode(true));
		return [...parent.children].map((e) => e.getBoundingClientRect().width);
	});
	expect(row).toEqual([388, 388]);
});

test("los ejemplos vivos no heredan los estilos del texto largo (tablas, listas, párrafos)", async ({
	page,
}) => {
	await page.goto("/components/date-picker/");
	// The example starts as a field: the shortcut of the range shows the calendar
	const shortcuts = page.locator("[data-playground-shortcuts]").getByRole("button", { name: "Atajos" });
	await shortcuts.scrollIntoViewIfNeeded();
	await islandReady(islandOf(shortcuts));
	await shortcuts.click();
	await page.getByRole("option", { name: "Rango con accesos rápidos", exact: true }).click();
	const grid = page.locator("[data-playground-preview] table").first();
	await grid.scrollIntoViewIfNeeded();
	const css = await grid.evaluate((t) => {
		const th = t.querySelector("th") as Element;
		return {
			border: getComputedStyle(t).borderTopWidth,
			thPadding: getComputedStyle(th).paddingLeft,
			thBg: getComputedStyle(th).backgroundColor,
		};
	});
	expect(css).toEqual({ border: "0px", thPadding: "0px", thBg: "rgba(0, 0, 0, 0)" });
	// The interactive example goes in a `not-prose` box: neither lists nor paragraphs of the long text reach it
	await page.goto("/components/text-editor/");
	await expect(page.locator("section[aria-labelledby=ejemplo] [data-playground-preview]")).toBeVisible();
	expect(
		await page
			.locator("[data-playground-preview]")
			.evaluate((el) => !!el.closest(".not-prose") || !el.closest(".prose")),
	).toBe(true);
});

test("Button: su ejemplo es un botón de 40px, la regla de una primaria y sus props", async ({ page }) => {
	await page.goto("/components/button/");
	const preview = page.locator("[data-playground-preview]");
	await expect(preview.getByRole("button", { name: "Nuevo gasto" })).toHaveCSS("height", "40px");
	await expect(page.locator("section[aria-labelledby=uso]")).toContainText(
		"Una sola primary por vista o por modal",
	);
	const props = await page
		.locator("section[aria-labelledby=props] tbody tr td:first-child code")
		.allTextContents();
	for (const p of ["hierarchy", "size", "destructive", "iconOnly", "loading", "href"])
		expect(props).toContain(p);
});

// The text of a paragraph of the card as it is read: without the Markdown marks
const plain = (md: string) => md.replace(/\*\*|`/g, "").replace(/(^|\s)_([^_]+)_/g, "$1$2");

test("la ficha se reparte por etiqueta sin cambiar su texto: «Evita» va en la sección Evita", async ({
	page,
}) => {
	const md = readFileSync(join(dir, "cam-frame.md"), "utf8");
	const evita = (md.match(/^\*\*Evita\.\*\*.*$/m) as RegExpMatchArray)[0];
	await page.goto("/components/cam-frame/");
	const section = page.locator("[data-card-section=evita]");
	await expect(section.getByRole("heading", { name: "Evita" })).toBeVisible();
	await expect(section.locator("p")).toHaveText([plain(evita)]);
});

test("TransparencyGrid: los cuadros usan los colores del tema, en claro y en oscuro", async ({ page }) => {
	const read = async (scheme: "light" | "dark") => {
		await page.emulateMedia({ colorScheme: scheme });
		await page.goto("/components/transparency-grid/");
		// The first checkerboard of the examples box: the one with the text «Cuadros de 8px»
		const grid = page.locator("[data-playground-preview] > div:last-child > *").first();
		await expect(grid).toBeVisible();
		return grid.evaluate((el) => {
			// The real color of each token in this theme, measured with a test element inside the checkerboard itself
			const probe = (token: string) => {
				const p = document.createElement("div");
				p.style.background = `var(${token})`;
				el.appendChild(p);
				const color = getComputedStyle(p).backgroundColor;
				p.remove();
				return color;
			};
			const style = getComputedStyle(el);
			return {
				bg: style.backgroundColor,
				image: style.backgroundImage,
				primary: probe("--bg-primary"),
				secondary: probe("--bg-secondary"),
			};
		});
	};
	const light = await read("light");
	const dark = await read("dark");
	for (const theme of [light, dark]) {
		expect(theme.bg).toBe(theme.primary);
		expect(theme.image).toContain("linear-gradient");
		expect(theme.image).toContain(theme.secondary);
	}
	expect(dark.primary).not.toBe(light.primary);
	expect(dark.secondary).not.toBe(light.secondary);
});

test("Dropdown: la tabla de props lleva la elección y el check de la elegida no se queda en el gris de los iconos", async ({
	page,
}) => {
	await page.goto("/components/dropdown/");
	const props = page.getByRole("region", { name: "Props de Dropdown" });
	await expect(props).toContainText("onChange");
	// The registry examples (the theme menu, the accounts one) are on their comparison page
	await page.goto("/visual/dropdown/");
	const examples = page.locator("body > astro-island");
	await islandReady(examples);
	// The theme menu (the single-choice one); the accounts one also marks one with its radio
	const checked = examples
		.getByRole("menu", { name: "Tema" })
		.locator('[role="menuitemradio"][aria-checked="true"]');
	await expect(checked).toHaveCount(1);
	const color = (svg: Locator) => svg.evaluate((el) => getComputedStyle(el).color);
	// The first icon is the one of the option (gray, fg-quaternary) and the last one the check (brand color)
	expect(await color(checked.locator("svg").last())).not.toBe(await color(checked.locator("svg").first()));
});

test("CommandMenu: con el foco en el buscador, la opción activa lleva el anillo de foco; sin foco, solo el fondo", async ({
	page,
}) => {
	await page.goto("/visual/command-menu/");
	const examples = page.locator("body > astro-island");
	await islandReady(examples);
	const search = examples.getByRole("combobox").first();
	const active = examples.locator('[role="option"][aria-selected="true"]').first();
	const ring = () => active.evaluate((el) => getComputedStyle(el).boxShadow);
	expect(await ring()).toBe("none");
	await search.focus();
	await expect.poll(ring).toContain("rgb(97, 95, 255)"); // focus-ring #615FFF
	await search.blur();
	await expect.poll(ring).toBe("none");
});

test("pestañas de código: flechas para cambiar, Astro con client:load en un interactivo", async ({
	page,
}) => {
	await page.goto("/components/regula-messages/");
	await hydrated(page, "[data-code-tabs]");
	const tabs = page.locator("[data-code-tabs]").getByRole("tab");
	const next = tabs.nth(0);
	const astro = tabs.nth(1);
	await next.focus();
	await page.keyboard.press("ArrowRight");
	await expect(astro).toBeFocused();
	await expect(astro).toHaveAttribute("aria-selected", "true");
	await expect(next).toHaveAttribute("tabindex", "-1");
	const panel = page.locator("[data-code-tabs]").getByRole("tabpanel");
	await expect(panel).toHaveCount(1);
	await expect(panel).toContainText("<RegulaMessages client:load");
	await page.keyboard.press("ArrowRight");
	await expect(next).toBeFocused();
	await expect(panel).toContainText("export default function Page()");
	await page.keyboard.press("ArrowLeft");
	await expect(astro).toHaveAttribute("aria-selected", "true");
});

test("los estáticos no llevan directiva en Astro y avisan si necesitan una función", async ({ page }) => {
	await page.goto("/components/badge/");
	await hydrated(page, "[data-code-tabs]");
	await page.locator("[data-code-tabs]").getByRole("tab", { name: "Astro" }).click();
	const panel = page.locator("[data-code-tabs]").getByRole("tabpanel");
	await expect(panel).not.toContainText("client:");
	await expect(page.locator("section[aria-labelledby=codigo]")).toContainText("onRemove");
});

test("Button: migas con su grupo, importación, índice, relacionados y anterior/siguiente (Button.dc.html)", async ({
	page,
}) => {
	await page.setViewportSize({ width: 1440, height: 900 });
	await page.goto("/components/button/");
	const crumbs = page.getByRole("navigation", { name: /migas/i });
	await expect(crumbs.getByRole("link", { name: "Componentes" })).toHaveAttribute("href", "/components/");
	await expect(crumbs.getByRole("link", { name: "Acciones" })).toHaveAttribute(
		"href",
		"/components/#acciones",
	);
	// The import, in a read-only field with its copy button (PageHeader, design D1)
	const importLine = page.locator("main header").first().getByRole("textbox", { name: "Importación" });
	await expect(importLine).toHaveValue('import { Button } from "@jotis-me/react"');
	await expect(importLine).toHaveAttribute("readonly", "");
	await expect(page.locator("main header").first().getByRole("button", { name: "Copiar" })).toBeVisible();
	const headings = await page.locator("article h2").allTextContents();
	expect(headings.slice(0, 8)).toEqual([
		"Ejemplo interactivo",
		"Cuándo usarlo",
		"Evita",
		"Props",
		"Tipos",
		"Código",
		"Detalles y accesibilidad",
		"Relacionados",
	]);
	const toc = page.getByRole("navigation", { name: "En esta página" });
	await expect(toc.getByRole("link", { name: "Props" })).toHaveAttribute("href", "#props");
	// Related, at the end of the page: the next three of its group in `LinkCard`, with their description
	const related = page.getByRole("navigation", { name: "Relacionados" });
	await expect(related.getByRole("link")).toHaveCount(3);
	for (const [name, slug] of [
		["Button utility", "button-utility"],
		["Close button", "close-button"],
		["Button group", "button-group"],
	])
		await expect(related.getByRole("link", { name: new RegExp(`^${name}`) })).toHaveAttribute(
			"href",
			`/components/${slug}/`,
		);
	await expect(related.getByRole("link", { name: /^Button group/ })).toContainText("Grupo segmentado");
	await expect(toc.getByRole("link", { name: "Relacionados" })).toHaveAttribute("href", "#relacionados");
	const pager = page.getByRole("navigation", { name: "Anterior y siguiente" });
	await expect(pager.getByRole("link")).toHaveCount(1);
	await expect(pager.getByRole("link", { name: /Siguiente\s*Button utility/ })).toHaveAttribute(
		"href",
		"/components/button-utility/",
	);
	// Stream is one more type of component: its crumbs start at Componentes too
	await page.goto("/components/stream-alert/");
	await expect(page.getByRole("navigation", { name: /migas/i }).getByRole("link").first()).toHaveText(
		"Componentes",
	);
	await expect(page.getByRole("navigation", { name: "Anterior y siguiente" }).getByRole("link")).toHaveText(
		/Stream events/,
	);
});

test("a 390px ninguna página de componente se desplaza en horizontal: la tabla de props va en su caja", async ({
	page,
}) => {
	test.setTimeout(180_000);
	await page.setViewportSize({ width: 390, height: 844 });
	const wide: string[] = [];
	for (const { slug } of pages) {
		await page.goto(`/components/${slug}/`);
		if ((await page.evaluate(() => document.documentElement.scrollWidth)) > 390) wide.push(slug);
	}
	expect(wide).toEqual([]);
	// Below `lg` the props are a collapsible list; the table, with its box that receives the focus, is for desktop
	await expect(page.getByRole("list", { name: /^Props de / })).toBeVisible();
	await page.setViewportSize({ width: 1440, height: 900 });
	await expect(page.getByRole("region", { name: /^Props de / })).toHaveAttribute("tabindex", "0");
});

test("/components/ lista todos los componentes del catálogo, cada uno enlazado a su página, con las anclas de sus grupos", async ({
	page,
}) => {
	await page.goto("/components/");
	await expect(page.getByRole("heading", { level: 1 })).toHaveText("Componentes");
	const index = page.locator("[data-index]");
	// The link of each card (the previews can have drawn links: Breadcrumbs, SidebarNav…)
	const links = index.locator("[data-group] > li > a");
	await expect(links).toHaveCount(pages.length);
	for (const { slug, label } of pages) {
		const link = index.locator(`[data-group] > li > a[href="/components/${slug}/"]`);
		await expect(link).toHaveCount(1);
		await expect(link.locator("span").first()).toHaveText(label);
	}
	// The breadcrumbs of each page point to these anchors (/components/#acciones)
	for (const id of ["acciones", "formularios", "stream"])
		await expect(page.locator(`#${id} h2`)).toHaveCount(1);
	await expect(page.locator("#acciones")).toContainText("Lo que se pulsa para que pase algo.");
});

test("/components/: the links to the four groups the stream pieces had still get to them", async ({
	page,
}) => {
	for (const id of ["stream-alertas", "stream-escenas", "stream-overlay", "stream-canal"]) {
		await page.goto(`/components/#${id}`);
		await expect(page.getByRole("heading", { name: "Stream", exact: true })).toBeInViewport();
	}
});

// The index (redesign-docs-site-v2, design D5 and D8): map of groups, search box and states
const visibleCards = (page: Page) => page.locator("[data-group] > li:visible > a");

test("/components/ - Mapa de grupos: antes de las cards hay un enlace por cada uno de los 13 grupos, con su frase y su recuento", async ({
	page,
}) => {
	await page.goto("/components/");
	const map = page.getByRole("region", { name: /^Qué necesitas hacer/ });
	const links = map.getByRole("link");
	await expect(links).toHaveCount(COMPONENT_GROUPS.length);
	expect(COMPONENT_GROUPS).toHaveLength(13);
	for (const g of COMPONENT_GROUPS) {
		const link = map.locator(`a[href="#${g.id}"]`);
		await expect(link).toHaveCount(1);
		await expect(link).toContainText(g.label);
		await expect(link).toContainText(`${g.components.length} componentes`);
		await expect(link).toContainText(g.description);
	}
	// The map goes before the first card
	const before = await page.evaluate(() => {
		const map = document.querySelector("[data-index-map]") as Element;
		const card = document.querySelector("[data-group] > li") as Element;
		return !!(map.compareDocumentPosition(card) & Node.DOCUMENT_POSITION_FOLLOWING);
	});
	expect(before).toBe(true);
	// And each link leads to its group
	await map.getByRole("link", { name: /^Gráficas/ }).click();
	await expect(page).toHaveURL(/\/components\/#graficas$/);
	await expect(page.locator("#graficas")).toBeInViewport();
});

test("/components/ - Buscar por lo que hace: «fecha» deja DatePicker y CalendarView y anuncia cuántos quedan", async ({
	page,
}) => {
	await page.goto("/components/");
	const search = page.getByRole("textbox", { name: "Buscar por nombre o por lo que hace" });
	const status = page.locator("[data-index-count]");
	await expect(status).toHaveAttribute("role", "status");
	await expect(status).toBeEmpty();
	await search.fill("fecha");
	await expect(visibleCards(page)).toHaveCount(2);
	expect(await visibleCards(page).evaluateAll((els) => els.map((a) => a.getAttribute("href")))).toEqual([
		"/components/date-picker/",
		"/components/calendar-view/",
	]);
	await expect(status).toHaveText(`2 de ${pages.length} componentes`);
	// Only the groups with results remain; the map steps aside while searching
	await expect(page.locator("[data-index-group]:visible")).toHaveCount(2);
	await expect(page.locator("[data-index-map]")).toBeHidden();
	// By name (as it is read and as it is written in the code), without accents or capitals, and by keyword
	await search.fill("DATEPICKER");
	await expect(visibleCards(page)).toHaveCount(1);
	await search.fill("boton");
	await expect(page.locator('[data-group] > li:visible > a[href="/components/button/"]')).toHaveCount(1);
	// Several words: all of them have to be there
	await search.fill("fecha rango");
	await expect(visibleCards(page)).toHaveCount(1);
	// Escape empties it and everything comes back
	await search.press("Escape");
	await expect(search).toHaveValue("");
	await expect(visibleCards(page)).toHaveCount(pages.length);
	await expect(page.locator("[data-index-map]")).toBeVisible();
	await expect(status).toBeEmpty();
});

test("/components/ on a phone shows every picture, without the descriptions, and still searches by them", async ({
	page,
}) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto("/components/");
	await expect(visibleCards(page)).toHaveCount(pages.length);
	const button = page.locator('[data-group] a[href="/components/button/"] > span');
	await expect(button.nth(0)).toBeVisible();
	await expect(button.nth(1)).toBeHidden();
	await page.getByRole("textbox", { name: "Buscar por nombre o por lo que hace" }).fill("fecha");
	await expect(visibleCards(page)).toHaveCount(2);
	await page.setViewportSize({ width: 1440, height: 900 });
	await page.goto("/components/");
	await expect(button.nth(1)).toBeVisible();
});

test("/components/ - Sin resultados en el índice: «botonn» enseña un estado vacío que lo nombra y «Limpiar búsqueda»", async ({
	page,
}) => {
	await page.goto("/components/");
	const search = page.getByRole("textbox", { name: "Buscar por nombre o por lo que hace" });
	const empty = page.locator("[data-index-empty]");
	await expect(empty).toBeHidden();
	await search.fill("botonn");
	await expect(visibleCards(page)).toHaveCount(0);
	await expect(empty).toBeVisible();
	await expect(empty.getByRole("heading")).toHaveText("Nada con «botonn»");
	await expect(page.locator("[data-index-count]")).toHaveText("Sin resultados");
	await empty.getByRole("button", { name: "Limpiar búsqueda" }).click();
	await expect(empty).toBeHidden();
	await expect(search).toHaveValue("");
	await expect(search).toBeFocused();
	await expect(visibleCards(page)).toHaveCount(pages.length);
});

test("/components/ - carga: cada captura lleva un Skeleton en su hueco hasta que carga su imagen", async ({
	page,
}) => {
	// The captures do not arrive until the wait is released
	let release: () => void = () => {};
	const held = new Promise<void>((resolve) => {
		release = resolve;
	});
	await page.route(/\.webp(\?|$)/, async (route) => {
		await held;
		await route.continue();
	});
	await page.goto("/components/", { waitUntil: "domcontentloaded" });
	const first = page.locator('[data-showcase-card="Button"]');
	await first.scrollIntoViewIfNeeded();
	const skeleton = first.locator("> span");
	await expect(skeleton).toBeVisible();
	await expect(skeleton).toHaveAttribute("aria-hidden", "true");
	// The text of the card is already there: only the capture is waiting
	await expect(card(page, "button").locator("> a")).toContainText("Button");
	release();
	await expect(first).toHaveAttribute("data-loaded", "");
	await expect(skeleton).toBeHidden();
	// The first three are still not lazy: the Skeleton does not change how they load
	await expect(first.locator("img").first()).toHaveAttribute("loading", "eager");
});

test.describe("/components/ sin JavaScript", () => {
	test.use({ javaScriptEnabled: false });

	test("se ve entero y el buscador, que no haría nada, no se pinta", async ({ page }) => {
		await page.goto("/components/");
		await expect(visibleCards(page)).toHaveCount(pages.length);
		await expect(page.locator("[data-index-map] a")).toHaveCount(COMPONENT_GROUPS.length);
		await expect(page.locator("[data-index-search] input")).toBeHidden();
		await expect(page.locator("[data-index-empty]")).toBeHidden();
	});
});

// Captures of the cards (change adopt-untitled-ui-icons): one WebP image per theme of the most characteristic part of
// each component, inert and outside the link, which covers the whole card.
const card = (page: Page, slug: string) =>
	page.locator(`[data-group] > li:has(> a[href="/components/${slug}/"])`);

/** The images of a card that show with the current theme (the one of the other theme has `display: none`). */
const shown = (page: Page, name: string) =>
	page
		.locator(`[data-showcase-card="${name}"] img`)
		.evaluateAll((els) =>
			els
				.filter((e) => getComputedStyle(e).display !== "none")
				.map((e) => (e as HTMLImageElement).dataset.showcaseTheme),
		);

test("/components/: la card de ButtonGroup es una captura WebP, decorativa, y su nombre se lee separado", async ({
	page,
}) => {
	await page.goto("/components/");
	const c = card(page, "button-group");
	await c.scrollIntoViewIfNeeded();
	const preview = c.locator("[data-showcase-card]");
	await expect(preview.locator("img").first()).toHaveAttribute("src", /button-group-light.*\.webp$/);
	await expect(preview).toHaveAttribute("aria-hidden", "true");
	await expect(preview).toHaveAttribute("inert", "");
	await expect(preview.locator("img").first()).toHaveAttribute("alt", "");
	// The image is no longer the mounted component: there are no buttons inside the card
	await expect(preview.locator("button")).toHaveCount(0);
	await expect(page.locator("[data-group] [data-live-preview]")).toHaveCount(0);
	await expect(c.locator("> a")).toHaveAccessibleName(/^Button group Grupo segmentado/);
});

test("/components/: cada imagen reserva su hueco y casi todas son perezosas, para que la página no salte al cargarla", async ({
	page,
}) => {
	await page.goto("/components/");
	const attrs = await page.locator("[data-showcase-card] img").evaluateAll((els) =>
		els.map((e) => ({
			lazy: e.getAttribute("loading"),
			w: e.getAttribute("width"),
			h: e.getAttribute("height"),
		})),
	);
	expect(attrs.length).toBeGreaterThan(200);
	for (const a of attrs) expect({ w: a.w, h: a.h }).toEqual({ w: "800", h: "500" });
	// All lazy except the light capture of the first three cards, which are in view on load (usually the LCP)
	expect(attrs.filter((a) => a.lazy === "eager")).toHaveLength(3);
	expect(attrs.filter((a) => a.lazy !== "eager" && a.lazy !== "lazy")).toEqual([]);
});

test("/components/: solo se descarga la captura del tema activo y la de las cards que se acercan a la pantalla", async ({
	page,
}) => {
	const requested: string[] = [];
	page.on("request", (r) => {
		if (/\.webp(\?|$)/.test(r.url())) requested.push(r.url());
	});
	await page.goto("/components/");
	await page.waitForLoadState("networkidle");
	expect(requested.length).toBeGreaterThan(0);
	// With the light theme no dark one of an application card is requested…
	expect(requested.filter((u) => /button-dark/.test(u))).toEqual([]);
	// …and those of all the cards are not requested at once: the ones further down wait
	expect(requested.length).toBeLessThan(60);
});

test("/components/: el tema cambia las capturas sin recargar; las de Stream van siempre en oscuro", async ({
	page,
}) => {
	await page.goto("/components/");
	await expect.poll(() => shown(page, "Button")).toEqual(["light"]);
	await expect.poll(() => shown(page, "StreamAlert")).toEqual(["dark"]);
	// The theme selector of the header: it opens and Oscuro is chosen
	await themeReady(page);
	await page.getByRole("button", { name: /^Tema: / }).click();
	await page.getByRole("menuitemradio", { name: "Oscuro", exact: true }).click();
	await expect.poll(() => shown(page, "Button")).toEqual(["dark"]);
	// Stream does not change: it was already dark
	expect(await shown(page, "StreamAlert")).toEqual(["dark"]);
});

test("/components/: Tab va de card en card sin entrar en las capturas", async ({ page }) => {
	await page.goto("/components/");
	const first = page.locator("[data-group] > li > a").first();
	await first.focus();
	for (let i = 0; i < 12; i++) {
		const inside = await page.evaluate(() => !!document.activeElement?.closest("[data-showcase-card]"));
		expect(inside).toBe(false);
		await expect(page.locator(":focus")).toHaveAttribute("href", /^\/components\/[a-z-]+\/$/);
		await page.keyboard.press("Tab");
	}
});

test("/components/: un clic sobre la captura abre la página del componente", async ({ page }) => {
	await page.goto("/components/");
	const image = card(page, "button").locator("[data-showcase-card]");
	await image.scrollIntoViewIfNeeded();
	// The image does not receive the mouse (pointer-events: none): the click reaches the link of the card that covers
	// it
	const box = await image.boundingBox();
	if (!box) throw new Error("la captura no tiene caja");
	await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
	await expect(page).toHaveURL(/\/components\/button\/$/);
});

test("/components/: sin islas en las cards, sin la página de ejemplos y sin ids repetidos", async ({
	page,
}) => {
	await page.goto("/components/");
	await expect(page.locator("[data-showcase-card] astro-island")).toHaveCount(0);
	await expect(page.locator("astro-island[component-url*='VisualExample']")).toHaveCount(0);
	const repeated = await page.evaluate(() => {
		const seen = new Map<string, number>();
		for (const el of document.querySelectorAll("[id]")) seen.set(el.id, (seen.get(el.id) ?? 0) + 1);
		return [...seen].filter(([, n]) => n > 1).map(([id]) => id);
	});
	expect(repeated).toEqual([]);
});

test("/components/: todas las cards tienen su imagen y se cargan sin error", async ({ page }) => {
	test.setTimeout(120_000);
	await page.goto("/components/");
	// It scrolls to the end so that all the lazy images are requested
	await page.evaluate(async () => {
		for (let y = 0; y < document.body.scrollHeight; y += 700) {
			window.scrollTo(0, y);
			await new Promise((r) => requestAnimationFrame(r));
		}
	});
	await page.waitForLoadState("networkidle");
	const broken = await page.locator("[data-showcase-card]").evaluateAll((els) =>
		els
			.filter((el) => {
				const visible = [...el.querySelectorAll("img")].find(
					(i) => getComputedStyle(i).display !== "none",
				);
				return !visible?.complete || visible.naturalWidth === 0;
			})
			.map((el) => el.getAttribute("data-showcase-card")),
	);
	expect(broken).toEqual([]);
});
