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
	const [d, b] = [await box(dialog), await box(dialog.getByRole("button", { name: "Eliminar" }))];
	expect(d.y + d.height - b.y - b.height).toBe(24);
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
