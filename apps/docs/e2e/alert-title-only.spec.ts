// Alert y Notification solo con título: el título se centra en vertical con el icono de 40 px. Con descripción, el
// título sigue arriba, alineado con el borde superior del icono.
import { expect, test } from "./fixtures";

/** El centro vertical del icono (primer hijo del aviso) y el del título, en píxeles. */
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
