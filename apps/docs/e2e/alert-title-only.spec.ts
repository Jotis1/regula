// Alert and Notification with only a title: the title is centered vertically with the 40 px icon. With a description,
// the title stays at the top, aligned with the top edge of the icon.
import { expect, test } from "./fixtures";

/** The vertical center of the icon (first child of the notice) and that of the title, in pixels. */
async function centres(page: import("@playwright/test").Page, name: string, title: string) {
	const box = page.locator(`[data-case="${name}"] [role="status"]`);
	const icon = await box.locator("> *").first().boundingBox();
	const text = await box.getByText(title, { exact: true }).boundingBox();
	if (!icon || !text) throw new Error(`sin medidas en ${name}`);
	return {
		icon: icon.y + icon.height / 2,
		title: text.y + text.height / 2,
		iconTop: icon.y,
		titleTop: text.y,
	};
}

test("solo con título, el centro del título y el del icono están a la misma altura", async ({ page }) => {
	await page.goto("/visual/alert-title-only/");
	for (const [name, title] of [
		["alert", "Guardado"],
		["closable", "Guardado"],
		["notification", "Copia completada"],
	] as const) {
		const m = await centres(page, name, title);
		expect(Math.abs(m.icon - m.title), name).toBeLessThanOrEqual(1);
	}
});

test("con descripción, el título va arriba, como antes", async ({ page }) => {
	await page.goto("/visual/alert-title-only/");
	const m = await centres(page, "described", "Con descripción");
	expect(m.titleTop - m.iconTop).toBeLessThanOrEqual(1);
	expect(Math.abs(m.icon - m.title)).toBeGreaterThan(4);
});
