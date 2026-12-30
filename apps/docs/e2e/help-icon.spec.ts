// HelpIcon with the real mouse and keyboard (the one of SectionLabel: the example on its own page is always open): the
// tooltip appears pointing at the icon, and goes away when the mouse leaves or with Escape.
import type { Locator, Page } from "@playwright/test";
import { expect, test } from "./fixtures";

// Really hydrated: Astro removes `ssr` when it calls hydrateRoot, but React attaches its props later, in another task.
const hydrated = (page: Page) =>
	page.waitForFunction(() => {
		const button = document.querySelector("section[aria-labelledby=ejemplo] button[aria-label^='Ayuda']");
		return !!button && window.islandReady(button);
	});

// Waits until the page stops scrolling and the element stays in place: a scroll closes the tooltip
const still = async (el: Locator) => {
	let y = -1;
	await expect
		.poll(async () => {
			const before = y;
			y = (await el.boundingBox())?.y ?? -1;
			return y === before;
		})
		.toBe(true);
};

// A real mouse: it reaches the icon from outside, in several steps (a single jump does not always trigger the hover)
const approach = async (page: Page, el: Locator) => {
	await el.scrollIntoViewIfNeeded();
	await still(el);
	const b = (await el.boundingBox()) as { x: number; y: number; width: number; height: number };
	await page.mouse.move(b.x - 60, b.y - 60);
	await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 8 });
};

test("al pasar el ratón o llegar con el teclado sale el tooltip, y se cierra", async ({ page }) => {
	await page.goto("/components/section-label/");
	const pg = page.locator("section[aria-labelledby=ejemplo]");
	await hydrated(page);
	const icon = pg.getByRole("button", { name: /^Ayuda/ });
	// Without the ones of the forced previews (`open`), which are already on the page
	const tip = page.locator("[role=tooltip]:not(.pointer-events-none)");
	// The canvas mounts the component lazily: if the mouse arrives before it is ready, it approaches again
	await expect(async () => {
		await page.mouse.move(0, 0);
		await approach(page, icon);
		await expect(tip).toBeVisible({ timeout: 1500 });
	}).toPass();
	const [i, t] = await Promise.all([icon.boundingBox(), tip.boundingBox()]);
	// By default, above and centered over the icon
	expect(t && i && t.y + t.height <= i.y).toBe(true);
	expect(t && i && Math.abs(t.x + t.width / 2 - (i.x + i.width / 2))).toBeLessThan(2);
	await page.mouse.move(0, 0);
	await expect(tip).toHaveCount(0);
	// With a real keyboard, on a freshly loaded page (without the trace of the mouse): Tab from the canvas, which comes
	// before the controls, to the icon
	await page.reload();
	await hydrated(page);
	await pg.getByRole("region", { name: "Vista previa" }).focus();
	await still(icon);
	for (let n = 0; n < 6 && !(await icon.evaluate((el) => el === document.activeElement)); n++)
		await page.keyboard.press("Tab");
	await expect(tip).toBeVisible();
	await page.keyboard.press("Escape");
	await expect(tip).toHaveCount(0);
});

test("placement=right: el tooltip sale a la derecha del icono", async ({ page }) => {
	await page.goto("/components/help-icon/");
	const pg = page.locator("section[aria-labelledby=ejemplo]");
	await hydrated(page);
	await pg.getByRole("button", { name: /placement/ }).click();
	await page.getByRole("listbox").last().getByRole("option", { name: "right", exact: true }).click();
	const icon = pg.getByRole("button", { name: "Ayuda: Qué incluye" });
	// This example is painted open
	const tip = pg.getByRole("tooltip");
	await expect
		.poll(async () => {
			const [i, t] = await Promise.all([icon.boundingBox(), tip.boundingBox()]);
			return !!t && !!i && t.x >= i.x + i.width;
		})
		.toBe(true);
});
