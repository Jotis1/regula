// What the review of the guide found broken, measured in the interactive example of each component.
import type { Locator, Page } from "@playwright/test";
import { expect, hydrated, islandOf, test } from "./fixtures";

const MOBILE = { width: 390, height: 900 };

async function preview(page: Page, slug: string) {
	await page.goto(`/components/${slug}/`);
	const el = page.locator("[data-playground-preview]").first();
	await el.scrollIntoViewIfNeeded();
	await hydrated(islandOf(el));
	// The example is inside a Suspense: the island is hydrated before React confirms it, and a click in between is lost
	await expect.poll(() => el.evaluate((e) => window.islandReady(e))).toBe(true);
	return el;
}
const box = async (el: Locator) => {
	const b = await el.boundingBox();
	if (!b) throw new Error("not visible");
	return b;
};

test("Slider: the track fills the preview", async ({ page }) => {
	const el = await preview(page, "slider");
	expect((await box(el.getByRole("group", { name: "Volumen" }))).width).toBeGreaterThan(150);
});

test("ColorPickerDropdown: a click opens it and Escape closes it", async ({ page }) => {
	const el = await preview(page, "color-picker-dropdown");
	await el.getByRole("button").first().click();
	const panel = page.getByRole("dialog");
	await expect(panel).toBeVisible();
	await page.keyboard.press("Escape");
	await expect(panel).toBeHidden();
});

test("FilterBar: narrow, its icon is centered; and the button opens the filters", async ({ page }) => {
	await page.setViewportSize(MOBILE);
	const el = await preview(page, "filter-bar");
	// Only the icon is left in a type of the design and without filters to count
	await page.locator('[data-prop="type"] button').first().click();
	await page.getByRole("option", { name: "simple", exact: true }).click();
	await el.getByRole("button", { name: "Limpiar todo" }).click();
	const button = el.getByRole("button", { name: "Filtros" });
	const [b, icon] = [await box(button), await box(button.locator("svg"))];
	expect(Math.abs(icon.x - b.x - (b.x + b.width - icon.x - icon.width))).toBeLessThan(1);
	await button.click();
	const panel = page.getByRole("dialog", { name: "Filtros" });
	await expect(panel).toBeVisible();
	await page.keyboard.press("Escape");
	await expect(panel).toBeHidden();
});

test("Pager: on a phone, each card is as tall as on a desktop", async ({ page }) => {
	const el = await preview(page, "pager");
	const wide = (await box(el.locator("nav a").first())).height;
	await page.setViewportSize(MOBILE);
	const cards = el.locator("nav a");
	await expect.poll(async () => (await box(cards.nth(1))).y > (await box(cards.first())).y).toBe(true);
	expect((await box(cards.first())).height).toBe(wide);
});

test("Modal: its buttons are inside, with the margin of the card", async ({ page }) => {
	const el = await preview(page, "modal");
	const dialog = el.getByRole("dialog");
	// The example is narrow: the buttons go one per line, and the last one is «Cancelar»
	const [d, b] = [await box(dialog), await box(dialog.getByRole("button", { name: "Cancelar" }))];
	expect(d.y + d.height - b.y - b.height).toBe(24);
	const main = await box(dialog.getByRole("button", { name: "Eliminar" }));
	expect(main.x + main.width).toBeLessThanOrEqual(d.x + d.width - 24);
});

test("TextEditor: in focus, only the brand border", async ({ page }) => {
	const el = await preview(page, "text-editor");
	const area = el.locator("[contenteditable]").first();
	await area.click();
	const shadow = await area.evaluate((e) => getComputedStyle(e).boxShadow);
	// Every colored layer is inside the field: no ring around it
	expect(shadow).toContain("2px inset");
	expect(shadow).not.toContain("0px 0px 0px 4px");
});

test("Table and MessageInput: a background does not cover their border", async ({ page }) => {
	const border = (el: Locator) =>
		el.evaluate((e) => {
			const css = getComputedStyle(e, "::after");
			return { inset: css.inset, position: css.position, shadow: css.boxShadow };
		});
	const table = (await preview(page, "table")).locator("table").locator("xpath=../..");
	const line = await border(table);
	expect(line).toMatchObject({ inset: "0px", position: "absolute" });
	expect(line.shadow).toContain("1px inset");

	const input = await preview(page, "message-input");
	await page.locator("[data-playground-shortcuts] button").first().click();
	await page.getByRole("option", { name: "Hablar con un asistente" }).click();
	const field = input.getByRole("textbox");
	await field.click();
	const frame = field.locator("xpath=../../..");
	await expect.poll(async () => (await border(frame)).shadow).toContain("2px inset");
});

test("LaptopMockup: the same frame at both sides", async ({ page }) => {
	const el = await preview(page, "laptop-mockup");
	const body = await box(el.locator("svg rect").first());
	const screen = await box(el.locator("svg + div"));
	const [left, right] = [screen.x - body.x, body.x + body.width - screen.x - screen.width];
	expect(Math.abs(left - right)).toBeLessThan(0.6);
});

test("Banner: with little room, its buttons go under the text", async ({ page }) => {
	await page.setViewportSize(MOBILE);
	const el = await preview(page, "banner");
	const text = await box(el.getByText("Ahora con presupuestos compartidos."));
	const button = await box(el.getByRole("button", { name: "Ver novedades" }));
	expect(button.y).toBeGreaterThanOrEqual(text.y + text.height);
});

test("Pagination: with little room, both buttons fit", async ({ page }) => {
	const el = await preview(page, "pagination");
	const canvas = await box(el);
	for (const name of ["Anterior", "Siguiente"]) {
		const b = await box(el.getByRole("button", { name }));
		expect(b.x).toBeGreaterThan(canvas.x);
		expect(b.x + b.width).toBeLessThan(canvas.x + canvas.width);
	}
});

test("FilterPanel: the field is chosen with the keyboard, and Escape closes only the list", async ({
	page,
}) => {
	const el = await preview(page, "filter-panel");
	await el.getByRole("button", { name: "Añadir filtro" }).click();
	const field = el.getByRole("button", { name: /Campo del filtro 1/ });
	await field.focus();
	await page.keyboard.press("Enter");
	const list = page.getByRole("listbox");
	await expect(list).toBeVisible();
	await page.keyboard.press("Escape");
	await expect(list).toBeHidden();
	await expect(field).toBeFocused();
	await page.keyboard.press("Enter");
	await page.keyboard.press("ArrowDown");
	await page.keyboard.press("Enter");
	await expect(list).toBeHidden();
	await expect(field).not.toContainText("Elige");
});

test("FilterMenu: Escape in the list of a field leaves the menu open", async ({ page }) => {
	const el = await preview(page, "filter-menu");
	await el.getByRole("button", { name: "Filtros" }).click();
	const menu = page.getByRole("dialog", { name: "Filtros" });
	await menu.getByRole("button", { name: "Añadir filtro" }).click();
	await menu.getByRole("button", { name: /Campo del filtro 1/ }).click();
	const list = page.getByRole("listbox");
	await expect(list).toBeVisible();
	await page.keyboard.press("Escape");
	await expect(list).toBeHidden();
	await expect(menu).toBeVisible();
});
