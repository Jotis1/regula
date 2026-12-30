import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Page } from "@playwright/test";
// biome-ignore lint/performance/noNamespaceImport: iterates over every export of the module
import * as lineIcons from "@untitledui/icons";
import { clipboard, expect, hydrated, test } from "./fixtures";

// The line icons are the ones from @untitledui/icons: the count comes from the package itself
const names = Object.keys(lineIcons)
	.filter((k) => /^[A-Z]/.test(k))
	.sort((a, b) => a.localeCompare(b));
const total = names.length;
const pascal = (k: string) =>
	k
		.split("-")
		.map((p) => p.charAt(0).toUpperCase() + p.slice(1))
		.join("");
const categories: Record<string, string[]> = JSON.parse(
	readFileSync(join(import.meta.dirname, "../src/data/icon-categories.json"), "utf8"),
);
const kebab = (s: string) =>
	s
		.replace(/([a-z])([A-Z])/g, "$1-$2")
		.replace(/([a-zA-Z])(\d)/g, "$1-$2")
		.toLowerCase();
// The gallery sorts the icons by name, like `localeCompare`
const sorted = (list: readonly string[]) => [...list].sort((a, b) => a.localeCompare(b));

/** The gallery is an island: waits for it to hydrate before using it. */
async function ready(page: Page) {
	await page.goto("/icons/");
	await hydrated(page.locator("astro-island").filter({ has: page.locator("#icon-search") }));
}

/** Presses «Mostrar más» until there is nothing left to show. */
async function showAll(page: Page) {
	const more = page.locator("#icon-more");
	while (await more.isVisible()) await more.click();
}

test("la galería enseña los primeros iconos con el recuento total y pide «Mostrar más» para el resto", async ({
	page,
}) => {
	await ready(page);
	await expect(page.locator("#icon-count")).toBeEmpty();
	await expect(page.locator("[data-item]")).toHaveCount(96);
	await page.locator("#icon-more").click();
	await expect(page.locator("[data-item]")).toHaveCount(96 + 240);
	await showAll(page);
	await expect(page.locator("[data-item]")).toHaveCount(total);
	await expect(page.locator("#icon-more")).toBeHidden();
});

test("cambiar la búsqueda vuelve a empezar por los primeros iconos", async ({ page }) => {
	await ready(page);
	await page.locator("#icon-more").click();
	await expect(page.locator("[data-item]")).toHaveCount(96 + 240);
	await page.locator("#icon-search").fill("calendar");
	await expect(page.locator("#icon-more")).toBeHidden();
	await page.locator("#icon-search").fill("");
	await expect(page.locator("[data-item]")).toHaveCount(96);
});

test("el HTML de /icons/ y los SVG que se piden no crecen con los iconos del set", async ({
	page,
	request,
}) => {
	const html = await (await request.get("/icons/")).text();
	expect(Buffer.byteLength(html)).toBeLessThan(400 * 1024);
	const svgs = new Set<string>();
	page.on("request", (r) => {
		if (/\.svg(\?|$)/.test(r.url())) svgs.add(r.url());
	});
	await ready(page);
	await page.waitForLoadState("networkidle");
	// The images of the grid are lazy: only the ones in view are requested (plus the panel)
	expect(svgs.size).toBeGreaterThan(5);
	expect(svgs.size).toBeLessThan(160);
});

test("buscar «cal» deja solo los iconos cuyo nombre lo contiene", async ({ page }) => {
	await ready(page);
	await page.getByLabel("Buscar icono").fill("cal");
	const expected = sorted(names.filter((n) => `${n} ${kebab(n)}`.toLowerCase().includes("cal")));
	await expect(page.locator("#icon-count")).toHaveText(`${expected.length} de ${total}`);
	await showAll(page);
	const visible = await page
		.locator("[data-item]")
		.evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.item as string));
	expect(visible).toEqual(expected);
	expect(visible).toContain("Calendar");
});

test("el buscador acepta el nombre con guiones", async ({ page }) => {
	await ready(page);
	await page.getByLabel("Buscar icono").fill("search-lg");
	await expect(page.locator('[data-item="SearchLg"]')).toBeVisible();
});

test("sin resultados lo dice", async ({ page }) => {
	await ready(page);
	await page.getByLabel("Buscar icono").fill("zzzz");
	// Empty state that names what was searched for and offers the way out (docs-site, «Estados de la web»)
	await expect(page.getByRole("heading", { name: "Nada con «zzzz»" })).toBeVisible();
	await expect(page.locator("#icon-count")).toHaveText(`0 de ${total}`);
	await expect(page.locator("#icon-count")).toHaveAttribute("aria-live", "polite");
	await page.getByRole("button", { name: "Limpiar búsqueda" }).click();
	await expect(page.getByLabel("Buscar icono")).toHaveValue("");
	await expect(page.getByLabel("Buscar icono")).toBeFocused();
	await expect(page.locator("#icon-count")).toBeEmpty();
	await expect(page.locator("[data-item]")).toHaveCount(96);
});

test("/icons/flags/?icon=es abre la galería de banderas con España filtrada y elegida", async ({ page }) => {
	await page.goto("/icons/flags/?icon=es");
	await hydrated(page.locator("astro-island").filter({ has: page.locator("#flag-search") }));
	await expect(page.locator("#flag-search")).toHaveValue("España");
	await expect(page.locator('[data-item="es"] button')).toHaveAttribute("aria-pressed", "true");
});

test("cambiar de set: desde /icons/, «Banderas» abre /icons/flags/ y la navegación la marca como actual", async ({
	page,
}) => {
	await page.goto("/icons/");
	const nav = page.getByRole("navigation", { name: "Tipo de icono" });
	// Links rendered on the server, each one with its count: they work without waiting for any island
	await expect(nav.getByRole("link")).toHaveCount(6);
	await expect(nav.getByRole("link", { name: /^De línea/ })).toHaveAttribute("aria-current", "page");
	await expect(nav.getByRole("link", { name: /^De línea/ })).toContainText(String(total));
	await expect(nav.locator("[aria-current]")).toHaveCount(1);
	await nav.getByRole("link", { name: /^Banderas/ }).click();
	await expect(page).toHaveURL(/\/icons\/flags\/$/);
	const after = page.getByRole("navigation", { name: "Tipo de icono" });
	await expect(after.getByRole("link", { name: /^Banderas/ })).toHaveAttribute("aria-current", "page");
	await expect(after.locator("[aria-current]")).toHaveCount(1);
});

test("los filtros van en una sola fila en escritorio y la rejilla es de baldosas", async ({ page }) => {
	await page.setViewportSize({ width: 1440, height: 900 });
	await ready(page);
	// The count only speaks while something filters
	await page.getByLabel("Buscar icono").fill("activity");
	const tops = await Promise.all(
		[
			page.getByLabel("Buscar icono"),
			page.getByRole("button", { name: /Categoría/ }),
			page.getByRole("group", { name: "Tamaño de la vista previa" }),
			page.locator("#icon-count"),
		].map(async (l) => {
			const box = await l.boundingBox();
			return box ? box.y + box.height / 2 : -1;
		}),
	);
	// Same vertical axis, with room for the different heights of each control
	expect(Math.max(...tops) - Math.min(...tops)).toBeLessThan(8);
	const tile = page.locator('[data-item="Activity"] button');
	await expect(tile).toHaveAttribute("title", "Activity");
	await expect(tile).toHaveAttribute("aria-pressed", "true");
	// The panel stays fixed on the right, 320 px wide
	const panel = await page.getByRole("complementary", { name: "Icono elegido" }).boundingBox();
	expect(Math.round(panel?.width ?? 0)).toBe(320);
});

test("filtrar por categoría deja solo los iconos de esa categoría", async ({ page }) => {
	await ready(page);
	await page.getByRole("button", { name: /Categoría/ }).click();
	await page.getByRole("option", { name: /^Tiempo/ }).click();
	// From the category in the Figma, the ones that still exist in @untitledui/icons
	const expected = (categories.time as string[]).map(pascal).filter((n) => names.includes(n));
	await expect(page.locator("#icon-count")).toHaveText(`${expected.length} de ${total}`);
	const visible = await page
		.locator("[data-item]")
		.evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.item as string));
	expect(sorted(visible)).toEqual(sorted(expected));
});

test("el tamaño de vista previa cambia los iconos de la rejilla", async ({ page }) => {
	await page.setViewportSize({ width: 1440, height: 900 });
	await ready(page);
	await page.getByLabel("Buscar icono").fill("calendar");
	const img = page.locator('[data-item="Calendar"] img');
	await expect(img).toHaveAttribute("height", "24");
	await page
		.getByRole("group", { name: "Tamaño de la vista previa" })
		.getByRole("button", { name: "16" })
		.click();
	await expect(img).toHaveAttribute("height", "16");
});

test("a line icon shows no name under it, and says it on hover and to a screen reader", async ({ page }) => {
	await ready(page);
	const tile = page.getByRole("button", { name: "Activity", exact: true });
	await expect(tile).toHaveAttribute("title", "Activity");
	const text = await tile.getByText("Activity").boundingBox();
	expect(text?.width ?? 0).toBeLessThanOrEqual(1);
});

test("elegir Calendar: el panel lo muestra y su código lo importa de @untitledui/icons; se copia el nombre", async ({
	page,
	context,
}) => {
	await context.grantPermissions(["clipboard-read", "clipboard-write"]);
	await page.setViewportSize({ width: 1440, height: 900 });
	await ready(page);
	await page.getByLabel("Buscar icono").fill("calendar");
	await page.locator('[data-item="Calendar"]').click();
	await expect(page.locator('[data-item="Calendar"] button')).toHaveAttribute("aria-pressed", "true");
	const panel = page.getByRole("complementary", { name: "Icono elegido" });
	await expect(panel.locator("#icon-detail-name")).toHaveText("Calendar");
	const code = panel.getByRole("tabpanel");
	await expect(code).toContainText('import { Calendar } from "@untitledui/icons";');
	await expect(code).toContainText("<Calendar size={20} />");
	await expect(panel.getByRole("tab", { name: "Astro" })).toHaveCount(0);
	await panel.getByRole("tab", { name: "SVG", exact: true }).click();
	await expect(code).toContainText('stroke="currentColor"');
	await panel.getByRole("button", { name: "Copiar nombre" }).click();
	await expect.poll(() => clipboard(page)).toBe("Calendar");
	// The icon in several sizes, and «Copiar el código» copies the usage in React with its import
	await expect(panel.getByRole("list", { name: "Tamaños" }).getByRole("listitem")).toHaveText([
		"16 px",
		"20 px",
		"24 px",
		"32 px",
	]);
	await panel.getByRole("button", { name: "Copiar el código" }).click();
	await expect
		.poll(() => clipboard(page))
		.toContain('import { Calendar } from "@untitledui/icons";\n\n<Calendar size={20} />');
});

test("un icono que no usa ningún componente se importa igual, de @untitledui/icons", async ({ page }) => {
	await page.setViewportSize({ width: 1440, height: 900 });
	await ready(page);
	await page.getByLabel("Buscar icono").fill("rocket-02");
	await page.locator('[data-item="Rocket02"]').click();
	const panel = page.getByRole("complementary", { name: "Icono elegido" });
	await expect(panel.locator("#icon-detail-name")).toHaveText("Rocket02");
	const code = panel.getByRole("tabpanel");
	await expect(code).toContainText('import { Rocket02 } from "@untitledui/icons";');
	await panel.getByRole("tab", { name: "SVG", exact: true }).click();
	await expect(code).toContainText('stroke="currentColor"');
});

test("la página explica que las props de icono aceptan el componente y no un nombre", async ({ page }) => {
	await ready(page);
	const note = page.locator("#icon-core-note");
	await expect(note).toContainText("iconLeading={Plus}");
	await expect(note).toContainText("@untitledui/icons");
});

test("en móvil, tocar un icono abre la hoja con su código y Escape la cierra devolviendo el foco", async ({
	page,
}) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await ready(page);
	await expect(page.getByRole("complementary", { name: "Icono elegido" })).toBeHidden();
	await page.getByLabel("Buscar icono").fill("trash-01");
	const tile = page.locator('[data-item="Trash01"] button');
	await tile.click();
	// «Panel en móvil»: bottom sheet (Slideout `bottom`) at full width, against the bottom and with the focus inside
	const sheet = page.getByRole("dialog", { name: "Trash01" });
	await expect(sheet).toBeVisible();
	await expect
		.poll(async () => {
			const box = await sheet.boundingBox();
			return box ? Math.round(box.y + box.height) : null;
		})
		.toBe(844);
	const box = await sheet.boundingBox();
	expect(Math.round(box?.x ?? -1)).toBe(0);
	expect(Math.round(box?.width ?? 0)).toBe(390);
	expect(await sheet.evaluate((el) => el.contains(document.activeElement))).toBe(true);
	await expect(sheet.getByRole("tabpanel")).toContainText("Trash01");
	await expect(sheet.getByRole("button", { name: "Copiar el código" })).toBeVisible();
	await page.keyboard.press("Escape");
	await expect(sheet).toBeHidden();
	await expect(tile).toBeFocused();
	expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});
