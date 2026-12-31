// Side navigation of the redesign (reference/docs-design/Main.dc.html), with the `SidebarNav` of the package: the tree
// of the current section, with its groups as <details> (design D2 of redesign-docs-site-v2).
import type { Page } from "@playwright/test";
import { COMPONENT_GROUPS, STANDARD_AREAS } from "../src/lib/catalog";
import { expect, test } from "./fixtures";

const docnav = (page: Page) => page.getByRole("navigation", { name: "Documentación" });
const filterOf = (page: Page) => docnav(page).getByLabel("Filtrar navegación");
const group = (page: Page, label: string) =>
	docnav(page)
		.locator("details")
		.filter({ has: page.locator("summary", { hasText: label }) });
const link = (page: Page, name: string) => docnav(page).getByRole("link", { name, exact: true });

test.use({ viewport: { width: 1440, height: 900 } });

test("el filtro «tabla» deja Table con su grupo abierto", async ({ page }) => {
	await page.goto("/components/button/");
	await filterOf(page).fill("tabla");
	await expect(link(page, "Table")).toBeVisible();
	await expect(group(page, "Datos")).toHaveAttribute("open", "");
	// What does not match is hidden: Button, which was open, and the rest of the groups
	await expect(link(page, "Button")).toBeHidden();
	await expect(link(page, "Todos los componentes")).toBeHidden();
	await expect(group(page, "Acciones")).toBeHidden();
	// When it is emptied it goes back to how it was: Acciones open (the current page) and Datos closed
	await filterOf(page).fill("");
	await expect(group(page, "Acciones")).toHaveAttribute("open", "");
	await expect(group(page, "Datos")).not.toHaveAttribute("open", "");
	await expect(link(page, "Todos los componentes")).toBeVisible();
});

test("el filtro no distingue tildes, encuentra por palabras clave y avisa cuando no hay nada", async ({
	page,
}) => {
	await page.goto("/components/button/");
	await filterOf(page).fill("dialogo");
	await expect(link(page, "Modal")).toBeVisible();
	// Every word, in any order: the keywords of Input are «campo texto formulario»
	await filterOf(page).fill("texto campo");
	await expect(link(page, "Input")).toBeVisible();
	await filterOf(page).fill("zzzz");
	await expect(page.locator("aside [data-docnav-empty]")).toBeVisible();
	await page.goto("/start/install/");
	await filterOf(page).fill("tailwind");
	await expect(link(page, "Instalación")).toBeVisible();
	await expect(link(page, "Qué es Regula")).toBeHidden();
});

test("la tecla / lleva al filtro", async ({ page }) => {
	await page.goto("/standards/color/");
	await page.locator("body").press("/");
	await expect(filterOf(page)).toBeFocused();
});

test("Componentes: «Todos los componentes» y todos los grupos con su recuento", async ({ page }) => {
	await page.goto("/components/button/");
	const groups = COMPONENT_GROUPS;
	expect(groups).toHaveLength(13);
	await expect(link(page, "Todos los componentes")).toHaveAttribute("href", "/components/");
	await expect(docnav(page).locator("summary")).toHaveCount(groups.length);
	for (const g of groups)
		await expect(group(page, g.label).locator("summary")).toHaveText(
			new RegExp(`^\\s*${g.label}\\s*${g.components.length}$`),
		);
	// Acciones: Button, ButtonGroup, ToggleButton, ButtonUtility, CloseButton, CopyValue, SocialButton,
	// SocialButtonGroup and AppStoreBadge
	await expect(group(page, "Acciones").locator("summary")).toContainText("9");
	// The stream pieces are one more group of Componentes
	await expect(group(page, "Stream")).toHaveCount(1);
	await page.goto("/components/");
	await expect(link(page, "Todos los componentes")).toHaveAttribute("aria-current", "page");
});

test("going to another page does not move the navigation, and what was typed early filters", async ({
	page,
}) => {
	await page.addInitScript(() => {
		const moved: string[] = [];
		Object.assign(window, { moved });
		new PerformanceObserver((list) => {
			for (const entry of list.getEntries() as (PerformanceEntry & { sources: { node?: Node }[] })[])
				for (const { node } of entry.sources)
					if (node?.parentElement?.closest("aside")) moved.push(node.nodeName);
		}).observe({ type: "layout-shift", buffered: true });
	});
	// The scripts arrive after the text is typed
	let release = () => {};
	const typed = new Promise<void>((resolve) => {
		release = resolve;
	});
	await page.goto("/components/button/");
	await page.route("**/*.js", async (route) => {
		await typed;
		await route.continue();
	});
	await docnav(page).getByRole("link", { name: "Button group", exact: true }).click();
	await page.waitForURL("**/button-group/", { waitUntil: "commit" });
	await filterOf(page).fill("tabla");
	release();
	await expect(docnav(page).getByRole("link", { name: "Table", exact: true })).toBeVisible();
	await expect(docnav(page).getByRole("link", { name: "Button group", exact: true })).toBeHidden();
	await page.goto("/components/select/");
	await expect(filterOf(page)).toBeVisible();
	expect(await page.evaluate(() => (window as unknown as { moved: string[] }).moved)).toEqual([]);
});

test("each group fits in one line, also with a scrollbar that takes room", async ({ page }) => {
	await page.goto("/components/stream-alert/");
	const aside = page.locator("aside").filter({ has: docnav(page) });
	// The test browser hides scrollbars; on Windows one takes up to 17px
	await aside.evaluate((el) => {
		el.style.paddingRight = "16px";
	});
	const tall = await docnav(page)
		.locator("summary")
		.evaluateAll((all) =>
			all.filter((s) => s.getBoundingClientRect().height > 40).map((s) => s.textContent),
		);
	expect(tall).toEqual([]);
});

test("un componente del directo abre su grupo dentro de Componentes", async ({ page }) => {
	await page.goto("/components/stream-alert/");
	await expect(docnav(page).locator("summary")).toHaveCount(COMPONENT_GROUPS.length);
	await expect(group(page, "Acciones")).toHaveCount(1);
	await page.goto("/components/stream-scene/");
	await expect(group(page, "Stream")).toHaveAttribute("open", "");
});

test("Normas: sus áreas y nada de componentes; Empezar: instalación", async ({ page }) => {
	await page.goto("/standards/color/");
	await expect(link(page, "Color")).toHaveAttribute("aria-current", "page");
	await expect(docnav(page).getByRole("link", { includeHidden: true })).toHaveCount(
		STANDARD_AREAS.length + 1,
	);
	// In Color the component groups do not appear
	await expect(docnav(page).locator("details")).toHaveCount(0);
	await expect(docnav(page).getByRole("link", { name: "Table", includeHidden: true })).toHaveCount(0);
	await page.goto("/start/install/");
	await expect(link(page, "Instalación")).toHaveAttribute("aria-current", "page");
	await expect(docnav(page).getByRole("link", { includeHidden: true })).toHaveText([
		"Qué es Regula",
		"Instalación",
		"Actualizar de versión",
		"Tu marca",
		"Tipografía y textos largos",
		"Servidor MCP",
		"Historial de cambios",
		"Portada de un producto",
		"Portada de un negocio local",
		"Carta o catálogo",
		"Precios",
		"Panel",
		"Lista de gestión",
		"Formulario",
		"Tablero",
		"Calendario",
		"Panel del directo",
	]);
	await page.goto("/changelog/");
	await expect(link(page, "Historial de cambios")).toHaveAttribute("aria-current", "page");
	await expect(
		page.getByRole("navigation", { name: "Secciones" }).getByRole("link", { name: "Empezar" }),
	).toHaveAttribute("aria-current", /page|true/);
});

test("la página actual lleva aria-current y su grupo está abierto", async ({ page }) => {
	await page.goto("/components/button/");
	await expect(link(page, "Button")).toHaveAttribute("aria-current", "page");
	await expect(group(page, "Acciones")).toHaveAttribute("open", "");
	await expect(group(page, "Formularios")).not.toHaveAttribute("open", "");
});

test("la navegación no repite ids", async ({ page }) => {
	await page.goto("/components/button/");
	const ids = await page.locator("[id]").evaluateAll((els) => els.map((e) => e.id));
	expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
});

test.describe("sin JavaScript", () => {
	test.use({ javaScriptEnabled: false });

	test("el grupo actual sale abierto, se abre y se cierra otro, y el filtro no aparece", async ({
		page,
	}) => {
		await page.goto("/components/button/");
		await expect(filterOf(page)).toBeHidden();
		await expect(group(page, "Acciones")).toHaveAttribute("open", "");
		await expect(link(page, "Button")).toBeVisible();
		await expect(link(page, "Table")).toBeHidden();
		await group(page, "Datos").locator("summary").click();
		await expect(link(page, "Table")).toBeVisible();
		await group(page, "Datos").locator("summary").click();
		await expect(link(page, "Table")).toBeHidden();
		await group(page, "Datos").locator("summary").click();
		await link(page, "Table").click();
		await expect(page).toHaveURL(/\/components\/table\/$/);
		await expect(link(page, "Table")).toHaveAttribute("aria-current", "page");
		await expect(group(page, "Datos")).toHaveAttribute("open", "");
	});
});

test.describe("páginas sin lateral", () => {
	for (const [name, url] of [
		["la portada", "/"],
		["la galería de iconos", "/icons/"],
		["los iconos de banderas", "/icons/flags/"],
		["la 404", "/esto-no-existe/"],
	] as const)
		test(`${name} no lleva navegación lateral`, async ({ page }) => {
			await page.goto(url);
			// The icon pages have their own `<aside>` (the chosen icon): the navigation is checked, not the tag
			await expect(page.locator("[data-docnav]")).toHaveCount(0);
			await expect(docnav(page)).toHaveCount(0);
			await expect(page.locator("main#contenido")).toBeVisible();
		});
});
