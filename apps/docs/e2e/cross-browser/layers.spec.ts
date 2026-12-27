// Layers with more than fits, in the three browsers: everything can be reached, and the help opens with a finger.
import type { Locator, Page } from "@playwright/test";
import { expect, hydrated, settled, test } from "../fixtures";

const open = async (page: Page, width: number, height: number, name?: string) => {
	await page.setViewportSize({ width, height });
	await page.goto("/visual/layers-test/");
	await hydrated(page.locator("astro-island"));
	await page.evaluate(() => document.fonts.ready);
	const dialog = page.getByRole("dialog");
	if (name) {
		await page.getByRole("button", { name, exact: true }).click();
		await settled(dialog);
	}
	return dialog;
};
const box = async (el: Locator) => {
	const b = await el.boundingBox();
	if (!b) throw new Error("it is not on the page");
	return { ...b, right: b.x + b.width, bottom: b.y + b.height };
};
/** With a mouse that comes from somewhere: a jump onto the element is not always a hover. */
const hover = async (page: Page, el: Locator) => {
	const b = await box(el);
	await page.mouse.move(b.right + 40, b.bottom + 40);
	await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 8 });
};
/** Whole inside another one, or inside the screen. Half a pixel is the rounding of the browser. */
const inside = (page: Page, el: Locator, outer?: Locator) =>
	expect(async () => {
		const size = page.viewportSize() ?? { width: 0, height: 0 };
		const o = outer ? await box(outer) : { x: 0, y: 0, right: size.width, bottom: size.height };
		const b = await box(el);
		expect(b.x).toBeGreaterThanOrEqual(o.x - 0.5);
		expect(b.y).toBeGreaterThanOrEqual(o.y - 0.5);
		expect(b.right).toBeLessThanOrEqual(o.right + 0.5);
		expect(b.bottom).toBeLessThanOrEqual(o.bottom + 0.5);
	}).toPass({ timeout: 5000 });

for (const [width, height] of [
	[320, 568],
	[1040, 600],
] as const)
	for (const name of [
		"Modal largo",
		"Modal con título largo",
		"Modal horizontal",
		"Modal con pie",
		"Modal con un botón largo",
		"Panel largo",
		"Hoja inferior",
	])
		test(`${name} at ${width} px: every button is inside`, async ({ page }) => {
			const dialog = await open(page, width, height, name);
			await inside(page, dialog);
			for (const button of await dialog.getByRole("button").all()) await inside(page, button, dialog);
			expect(await dialog.evaluate((d) => d.scrollWidth - d.clientWidth)).toBe(0);
		});

test("the content of a long modal scrolls, also with the keyboard", async ({ page }) => {
	const dialog = await open(page, 1040, 600, "Modal largo");
	const body = dialog.getByRole("group", { name: "Largo" });
	await body.focus();
	await page.keyboard.press("End");
	await expect
		.poll(() => body.evaluate((b) => b.scrollHeight - b.clientHeight - b.scrollTop))
		.toBeLessThan(2);
	await inside(page, dialog.getByLabel("Al final"), dialog);
	await inside(page, dialog.getByRole("heading"), dialog);
});

test("on a very low screen the whole modal scrolls, down to its buttons", async ({ page }) => {
	const dialog = await open(page, 640, 320, "Modal largo");
	await inside(page, dialog);
	const save = dialog.getByRole("button", { name: "Guardar todos los cambios" });
	await save.scrollIntoViewIfNeeded();
	await inside(page, save, dialog);
});

test("a long title does not go under the X", async ({ page }) => {
	const dialog = await open(page, 1040, 600, "Modal con título largo");
	const close = await box(dialog.getByRole("button", { name: "Cerrar" }));
	const right = await dialog.getByRole("heading").evaluate((h) => {
		const range = document.createRange();
		range.selectNodeContents(h);
		return Math.max(...[...range.getClientRects()].map((r) => r.right));
	});
	expect(right).toBeLessThanOrEqual(close.x);
});

for (const name of ["Modal largo", "Modal horizontal", "Panel largo"])
	test(`${name}: the buttons that do not fit go one per line, the main one on top`, async ({ page }) => {
		const dialog = await open(page, 320, 568, name);
		const save = await box(dialog.getByRole("button", { name: "Guardar todos los cambios" }));
		const cancel = await box(dialog.getByRole("button", { name: "Cancelar ahora mismo" }));
		expect(save.bottom).toBeLessThan(cancel.y);
		expect(Math.abs(save.width - cancel.width)).toBeLessThan(1);
		// And back to one row when there is room again
		if (name === "Panel largo") return;
		await page.setViewportSize({ width: 1040, height: 600 });
		await expect(async () => {
			const [a, b] = [
				await box(dialog.getByRole("button", { name: "Guardar todos los cambios" })),
				await box(dialog.getByRole("button", { name: "Cancelar ahora mismo" })),
			];
			expect(a.y).toBe(b.y);
			expect(b.right).toBeLessThan(a.x);
		}).toPass({ timeout: 5000 });
	});

test("a tall card stays on the screen and scrolls to its end", async ({ page }) => {
	await open(page, 1040, 600);
	await hover(page, page.getByRole("link", { name: "Con tarjeta" }));
	const last = page.getByText("Línea 40", { exact: true });
	await expect(last).toBeAttached();
	const card = last.locator("..");
	await settled(card);
	await inside(page, card);
	await card.hover();
	await page.mouse.wheel(0, 3000);
	await inside(page, last, card);
});

test("a long tooltip is whole on a narrow screen", async ({ page }) => {
	await open(page, 320, 568);
	await hover(page, page.getByRole("button", { name: "Con tooltip" }));
	const tip = page.getByRole("tooltip");
	await expect(tip).toBeVisible();
	await inside(page, tip);
	expect(await tip.evaluate((t) => t.scrollWidth - t.clientWidth)).toBeLessThanOrEqual(0);
});

test.describe("with a finger", () => {
	test.use({ hasTouch: true });
	test("a tap opens the help, and another one, or one outside, closes it", async ({ page }) => {
		await open(page, 390, 800);
		const help = page.getByRole("button", { name: "Ayuda: Qué incluye" });
		const tip = page.getByRole("tooltip");
		await help.tap();
		await expect(tip).toContainText("Todos los gastos del mes.");
		await inside(page, tip);
		await help.tap();
		await expect(tip).toHaveCount(0);
		await help.tap();
		await expect(tip).toBeVisible();
		await page.getByText("Presupuesto").tap();
		await expect(tip).toHaveCount(0);
		await help.tap();
		await page.keyboard.press("Escape");
		await expect(tip).toHaveCount(0);
		// 11 px from its center: out of the icon, inside its area
		const b = await box(help);
		await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2 + 11);
		await expect(tip).toBeVisible();
	});
	test("a tooltip on a button that does something else does not open", async ({ page }) => {
		await open(page, 390, 800);
		await page.getByRole("button", { name: "Con tooltip" }).tap();
		await page.getByRole("button", { name: "Ayuda: Qué incluye" }).tap();
		await expect(page.getByRole("tooltip")).toHaveCount(1);
		await expect(page.getByRole("tooltip")).toContainText("Qué incluye");
	});
});
