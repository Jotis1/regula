// Header of the redesign (reference/docs-design/Header.dc.html): brand, sections, search and theme.
import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

const header = (page: Page) => page.locator("body > header");
const sections = (page: Page) => page.getByRole("navigation", { name: "Secciones" });

test.use({ viewport: { width: 1440, height: 900 } });

test("muestra el icono de Regula y «jotis.me», sin el nombre de la app, y lleva a la portada", async ({
	page,
}) => {
	await page.goto("/standards/color/");
	const brand = header(page).getByRole("link", { name: "jotis.me", exact: true });
	await expect(brand).toHaveAttribute("href", "/");
	await expect(brand).toHaveText("jotis.me");
	await expect(brand.locator("span.font-display")).toHaveCSS("font-weight", "700");
	await expect(brand.locator("span.font-display")).toHaveCSS("font-family", /Bricolage Grotesque/);
});

// Background of the Regula tile (fuchsia): Claro variant (50) in the light theme, main one (950) in the dark one
const tile = (page: Page) =>
	header(page).getByRole("link", { name: "jotis.me", exact: true }).locator("svg:visible path").first();

test("en claro lleva la variante Claro del icono y en oscuro la principal", async ({ page }) => {
	await page.emulateMedia({ colorScheme: "light" });
	await page.goto("/");
	await expect(tile(page)).toHaveAttribute("fill", "#fdf4ff");
	await page.emulateMedia({ colorScheme: "dark" });
	await page.goto("/");
	await expect(tile(page)).toHaveAttribute("fill", "#4b004f");
});

test("tiene las cuatro secciones en orden", async ({ page }) => {
	await page.goto("/");
	const links = sections(page).getByRole("link");
	await expect(links).toHaveText(["Empezar", "Componentes", "Iconos", "Normas"]);
	expect(await links.evaluateAll((as) => as.map((a) => a.getAttribute("href")))).toEqual([
		"/start/install/",
		"/components/",
		"/icons/",
		"/standards/",
	]);
});

for (const [path, current] of [
	["/start/install/", "Empezar"],
	["/standards/color/", "Normas"],
	["/components/button/", "Componentes"],
	["/components/stream-scene/", "Componentes"],
	["/icons/", "Iconos"],
] as const) {
	test(`en ${path} marca «${current}» como sección actual`, async ({ page }) => {
		await page.goto(path);
		const marked = sections(page).locator("a[aria-current]");
		await expect(marked).toHaveCount(1);
		await expect(marked).toHaveText(current);
		await expect(marked).toHaveAttribute("aria-current", "page");
	});
}

test("en la portada no marca ninguna sección", async ({ page }) => {
	await page.goto("/");
	await expect(sections(page).locator("a[aria-current]")).toHaveCount(0);
});

test("el salto al contenido aparece con el teclado y lleva al contenido", async ({ page }) => {
	await page.goto("/standards/color/");
	await page.keyboard.press("Tab");
	const skip = page.getByRole("link", { name: "Saltar al contenido" });
	await expect(skip).toBeFocused();
	await expect(skip).toBeInViewport();
	await expect(skip).toHaveAttribute("href", "#contenido");
	await expect(page.locator("#contenido")).toHaveCount(1);
});

test("la búsqueda tiene aspecto de campo y el selector de tema dice lo elegido", async ({ page }) => {
	await page.emulateMedia({ colorScheme: "light" });
	await page.goto("/");
	const search = header(page).getByRole("button", { name: /Buscar en Regula/ });
	await expect(search).toContainText("Ctrl K");
	await expect(search).toHaveAttribute("aria-keyshortcuts", "Control+K Meta+K");
	expect((await search.boundingBox())?.width).toBe(300);
	await expect(header(page).getByRole("button", { name: "Tema: Sistema" })).toBeVisible();
});

// Measurements of Header.dc.html at 1440px: height 64, side padding 32, icon 32 (BRA-005), gaps of 32 between blocks
// and 24 between sections, and the current section underlined 2px in fg-brand-primary_alt.
// The header takes the full width (`fullWidth` of HeaderNav, design D1 of redesign-docs-site-v2): with no more margin
// than the 32px padding.
const MARGIN = 0;
test("a 1440px tiene las medidas del diseño", async ({ page }) => {
	await page.goto("/components/button/");
	const box = await header(page).boundingBox();
	expect(box?.height).toBe(64);
	expect(box?.width).toBe(1440);
	const brand = await header(page).getByRole("link", { name: "jotis.me", exact: true }).boundingBox();
	expect(brand?.x).toBe(MARGIN + 32);
	const icon = await header(page)
		.getByRole("link", { name: "jotis.me", exact: true })
		.locator("svg:visible")
		.boundingBox();
	expect([icon?.width, icon?.height]).toEqual([32, 32]);
	// The list and not its `nav`, which is 4px bigger to leave room for the focus ring
	const nav = await sections(page).getByRole("list").boundingBox();
	expect((nav?.x ?? 0) - ((brand?.x ?? 0) + (brand?.width ?? 0))).toBe(32);
	const [first, second] = await sections(page)
		.getByRole("link")
		.evaluateAll((as) => as.slice(0, 2).map((a) => a.getBoundingClientRect().toJSON()));
	expect(second.x - (first.x + first.width)).toBe(24);
	// The search sits against the right margin and the theme to its left, 32px away (its width changes with the choice)
	const search = await header(page)
		.getByRole("button", { name: /Buscar en Regula/ })
		.boundingBox();
	expect(1440 - MARGIN - ((search?.x ?? 0) + (search?.width ?? 0))).toBe(32);
	const toggle = await header(page).getByRole("button", { name: /^Tema/ }).boundingBox();
	expect((search?.x ?? 0) - ((toggle?.x ?? 0) + (toggle?.width ?? 0))).toBe(32);
	const underline = await sections(page)
		.locator("a[aria-current]")
		.evaluate((a) => getComputedStyle(a).boxShadow);
	const brandAlt = await page.evaluate(() =>
		getComputedStyle(document.documentElement).getPropertyValue("--fg-brand-primary_alt").trim(),
	);
	expect(brandAlt).not.toBe("");
	expect(underline).toContain("inset");
	expect(underline).toMatch(/-2px/);
});

// The brand is always at the left edge of the window (with the 32px padding), in line with the sidebar, at any width:
// with the 1280 container centered, at 1920px it would be 352px from the edge.
test("a 1920px la marca sigue alineada con el lateral, en el mismo borde izquierdo que a 1440px", async ({
	page,
}) => {
	const brand = (p: Page) => header(p).getByRole("link", { name: "jotis.me", exact: true });
	await page.setViewportSize({ width: 1440, height: 900 });
	await page.goto("/components/button/");
	const at1440 = await brand(page).boundingBox();
	await page.setViewportSize({ width: 1920, height: 1000 });
	await page.reload();
	const at1920 = await brand(page).boundingBox();
	const aside = await page.locator("aside").first().boundingBox();
	expect(aside?.x).toBe(0);
	expect(at1920?.x).toBe(at1440?.x);
	// Between the edge of the window and the content of the sidebar (288px wide), not in the center of the window
	expect(at1920?.x).toBeLessThan(aside?.width ?? 0);
	// And the search, against the right edge
	const search = await header(page)
		.getByRole("button", { name: /Buscar en Regula/ })
		.boundingBox();
	expect(1920 - ((search?.x ?? 0) + (search?.width ?? 0))).toBe(32);
});

test("favicon: el icono de app de Regula, en SVG y PNG, servido como fichero", async ({ page, request }) => {
	await page.goto("/components/button/");
	const svg = await page.locator('link[rel="icon"][type="image/svg+xml"]').getAttribute("href");
	const png = await page.locator('link[rel="icon"][type="image/png"]').getAttribute("href");
	const apple = await page.locator('link[rel="apple-touch-icon"]').getAttribute("href");
	expect(svg).toMatch(/^\/_astro\/regula-favicon\..+\.svg$/);
	for (const href of [svg, png, apple]) expect((await request.get(href ?? "")).ok()).toBe(true);
	expect(await (await request.get(svg ?? "")).text()).toContain("<title>Regula</title>");
});

test("el icono de la cabecera lleva la virgulilla, aunque vaya por debajo de 32px", async ({ page }) => {
	await page.goto("/");
	const logo = header(page).getByRole("link", { name: "jotis.me", exact: true });
	await expect(logo.locator('svg:visible path[stroke-linecap="round"]')).toHaveCount(1);
});

test("a 1024px caben las cuatro secciones y la búsqueda es un botón de icono", async ({ page }) => {
	await page.setViewportSize({ width: 1024, height: 800 });
	await page.goto("/");
	const search = await header(page)
		.getByRole("button", { name: /Buscar en Regula/ })
		.boundingBox();
	expect(search?.width).toBe(44);
	expect((search?.x ?? 0) + (search?.width ?? 0)).toBeLessThanOrEqual(1024);
	await expect(sections(page).getByRole("link")).toHaveCount(4);
	expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(1024);
});
