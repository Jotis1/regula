// Slider with `range` in real Chromium: each handle is operated with the keyboard separately, the minimum does not go
// past the maximum and dragging with the mouse moves the nearest handle.
import { expect, hydrated, test } from "./fixtures";

test.use({ viewport: { width: 900, height: 900 } });

const ready = async (page: import("@playwright/test").Page) => {
	await page.goto("/visual/slider/");
	await page.waitForFunction(() => {
		const input = document.querySelector("input[type=range]");
		const root = input?.closest("[data-rac]");
		return !!root && window.islandReady(root);
	});
};

test("el mando izquierdo del rango cambia solo el mínimo y no pasa del máximo", async ({ page }) => {
	await ready(page);
	const min = page.getByRole("slider", { name: /Mínimo/ }).first();
	const max = page.getByRole("slider", { name: /Máximo/ }).first();
	await expect(min).toHaveValue("25");
	await expect(max).toHaveValue("50");
	await min.focus();
	await page.keyboard.press("ArrowRight");
	await expect(min).toHaveValue("26");
	await expect(max).toHaveValue("50");
	await page.keyboard.press("End");
	await expect(min).toHaveValue("50");
	await expect(max).toHaveValue("50");
});

test("el mando derecho se maneja aparte y Tab pasa de un mando al otro", async ({ page }) => {
	await ready(page);
	const min = page.getByRole("slider", { name: /Mínimo/ }).first();
	const max = page.getByRole("slider", { name: /Máximo/ }).first();
	await min.focus();
	await page.keyboard.press("Tab");
	await expect(max).toBeFocused();
	await page.keyboard.press("ArrowLeft");
	await expect(max).toHaveValue("49");
	await expect(min).toHaveValue("25");
});

test("arrastrar la pista con el ratón mueve el mando", async ({ page }) => {
	await ready(page);
	const min = page.getByRole("slider", { name: /Mínimo/ }).first();
	const thumb = min.locator("xpath=ancestor::div[contains(@class,'size-6')][1]");
	const box = (await thumb.boundingBox()) as { x: number; y: number; width: number; height: number };
	await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
	await page.mouse.down();
	await page.mouse.move(box.x + box.width / 2 - 60, box.y + box.height / 2, { steps: 5 });
	await page.mouse.up();
	expect(Number(await min.inputValue())).toBeLessThan(25);
});

// The mouse, on the interactive example: the value is the one seen, from end to end
test("the ends of the line are min and max, and a click near it moves the handle", async ({ page }) => {
	await page.goto("/components/slider/");
	const canvas = page.locator("[data-playground]").getByRole("region", { name: "Vista previa" });
	const slider = canvas.getByRole("slider");
	await expect(slider).toHaveValue("50");
	await hydrated(page.locator("astro-island", { has: page.locator("[data-playground]") }).first());
	const line = async () => {
		const b = await canvas
			.getByRole("group", { name: /Volumen|Precio/ })
			.locator(".bg-quaternary")
			.boundingBox();
		if (!b) throw new Error("not visible");
		return { x: (percent: number) => b.x + 12 + ((b.width - 24) * percent) / 100, y: b.y + b.height / 2 };
	};
	await canvas.scrollIntoViewIfNeeded();
	const { x, y } = await line();
	for (const [percent, dy] of [
		[10, 0],
		[80, 10],
		[30, -10],
	] as const) {
		await page.mouse.click(x(percent), y + dy);
		await expect(slider).toHaveValue(String(percent));
	}
	await page.mouse.move(x(30), y);
	await page.mouse.down();
	await page.mouse.move(x(100), y, { steps: 8 });
	await expect(slider).toHaveValue("100");
	await page.mouse.move(x(0), y, { steps: 8 });
	await expect(slider).toHaveValue("0");
	await page.mouse.up();

	// `range` on, both handles moved, and off: no NaN, and no hidden handle that stops the one left
	const range = page.locator('[data-prop="range"]').getByRole("switch");
	await range.press("Space");
	await expect(canvas.getByRole("slider")).toHaveCount(2);
	await expect(canvas.getByRole("slider").first()).toHaveValue("25");
	await expect(canvas).not.toContainText("NaN");
	await page.mouse.click(x(10), y);
	await page.mouse.click(x(42), y);
	await expect(canvas.getByRole("slider").first()).toHaveValue("42");
	await page.mouse.click(x(60), y);
	await expect(canvas.getByRole("slider").nth(1)).toHaveValue("60");
	await range.press("Space");
	await expect(slider).toHaveCount(1);
	await page.mouse.click(x(100), y);
	await expect(slider).toHaveValue("100");

	// The same from the shortcut
	await page.locator("[data-playground-shortcuts]").getByRole("button").click();
	await page.getByRole("option", { name: "Rango" }).click();
	await expect(slider).toHaveCount(2);
	await expect(page.getByRole("listbox")).toHaveCount(0);
	await range.press("Space");
	await expect(slider).toHaveCount(1);
	// Choosing the shortcut can move the page: the line is measured again
	const again = await line();
	await page.mouse.click(again.x(100), again.y);
	await expect(slider).toHaveValue("100");
});

test("con la etiqueta debajo, la caja termina donde termina la etiqueta", async ({ page }) => {
	await page.goto("/visual/slider/");
	await page.evaluate(() => document.fonts.ready);
	const gaps = await page.evaluate(() =>
		[...document.querySelectorAll('span[aria-hidden="true"].text-md')].flatMap((label) => {
			// The label hangs from the handle, and the box is the group of the slider
			const box = label.closest('[role="group"]');
			return box ? [box.getBoundingClientRect().bottom - label.getBoundingClientRect().bottom] : [];
		}),
	);
	expect(gaps.length).toBeGreaterThan(0);
	for (const gap of gaps) expect(Math.abs(gap)).toBeLessThanOrEqual(1);
});
