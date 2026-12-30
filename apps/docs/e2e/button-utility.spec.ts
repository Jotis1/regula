// ButtonUtility with the real mouse and keyboard (the one in the playground of its page, without a forced tooltip): the
// tooltip says what the button does and goes away when the mouse leaves or with Escape.
import type { Locator, Page } from "@playwright/test";
import { expect, test } from "./fixtures";

// Really hydrated: Astro removes `ssr` when it calls hydrateRoot, but React attaches its props later, in another task.
const hydrated = (page: Page) =>
	page.waitForFunction(() => {
		const button = document.querySelector("section[aria-labelledby=ejemplo] button[aria-label=Copiar]");
		return !!button && window.islandReady(button);
	});

// A real mouse: it reaches the button from outside, in several steps (a single jump does not always trigger the hover)
const approach = async (page: Page, el: Locator) => {
	await el.scrollIntoViewIfNeeded();
	const b = (await el.boundingBox()) as { x: number; y: number; width: number; height: number };
	await page.mouse.move(b.x - 60, b.y - 60);
	await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 8 });
};

test("al pasar el ratón o llegar con el teclado sale el tooltip con su nombre, y se cierra", async ({
	page,
}) => {
	await page.goto("/components/button-utility/");
	const pg = page.locator("section[aria-labelledby=ejemplo]");
	await hydrated(page);
	const button = pg.getByRole("button", { name: "Copiar", exact: true });
	await approach(page, button);
	// Without the ones of the forced previews, which are already on the page
	const tip = page.locator("[role=tooltip]:not(.pointer-events-none)");
	await expect(tip).toHaveText("Copiar");
	const [b, t] = await Promise.all([button.boundingBox(), tip.boundingBox()]);
	expect(t && b && t.y + t.height <= b.y).toBe(true);
	await page.mouse.move(0, 0);
	await expect(tip).toHaveCount(0);
	await button.focus();
	await expect(tip).toBeVisible();
	await page.keyboard.press("Escape");
	await expect(tip).toHaveCount(0);
});

test("deshabilitado no abre tooltip", async ({ page }) => {
	// The clock is the one of the test: the tooltip takes 300 ms to appear, and here that time passes without waiting
	// for it
	await page.clock.install();
	// The disabled button is in the registry example (its comparison page): the playground does not have it
	await page.goto("/visual/button-utility/");
	const disabled = page.locator("button[aria-label=Borrar][disabled]").first();
	await expect(disabled).toBeVisible();
	await approach(page, disabled);
	await page.clock.runFor(500);
	await expect(page.locator("[role=tooltip]:not(.pointer-events-none)")).toHaveCount(0);
});
