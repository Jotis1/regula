// Popover and HoverCard in a real browser: focus, keyboard, mouse path and window edges, which jsdom does not lay out.
import { expect, test } from "./fixtures";

const open = async (page: import("@playwright/test").Page, slug: string, selector: string) => {
	await page.goto(`/components/${slug}/`);
	const stage = page.locator("[data-playground]").first();
	const trigger = stage.locator(selector).first();
	await trigger.scrollIntoViewIfNeeded();
	await page.waitForFunction((el) => window.islandReady(el), await trigger.elementHandle());
	return trigger;
};

test("Popover: opens with the keyboard, takes the focus and gives it back on Escape", async ({ page }) => {
	const trigger = await open(page, "popover", 'button:has-text("Compartir")');
	await trigger.focus();
	await page.keyboard.press("Enter");
	const panel = page.getByRole("dialog", { name: "Compartir el informe" });
	await expect(panel).toBeVisible();
	expect(await panel.evaluate((el) => el.contains(document.activeElement))).toBe(true);
	await page.keyboard.press("Escape");
	await expect(panel).toHaveCount(0);
	await expect(trigger).toBeFocused();
});

test("Popover: fits in a 320 px window", async ({ page }) => {
	await page.setViewportSize({ width: 320, height: 700 });
	const trigger = await open(page, "popover", 'button:has-text("Compartir")');
	await trigger.click();
	const box = await page.getByRole("dialog", { name: "Compartir el informe" }).boundingBox();
	expect(box?.x).toBeGreaterThanOrEqual(0);
	expect((box?.x ?? 0) + (box?.width ?? 999)).toBeLessThanOrEqual(320);
});

test("HoverCard: stays while the mouse goes to the card, and closes after leaving", async ({ page }) => {
	const link = await open(page, "hover-card", 'a:has-text("Arthur Dent")');
	// A mouse that is already moving when it gets there, as a real one
	const at = await link.boundingBox();
	if (!at) throw new Error("the link has no box");
	await page.mouse.move(at.x - 60, at.y - 40);
	await page.mouse.move(at.x + 20, at.y + 8, { steps: 8 });
	const card = page.getByRole("dialog").getByText("Lleva los informes y la app del móvil.");
	await expect(card).toBeVisible();
	const box = await card.boundingBox();
	if (!box) throw new Error("the card has no box");
	await page.mouse.move(box.x + 20, box.y + 5, { steps: 12 });
	await expect(card).toBeVisible();
	await page.mouse.move(2, 2, { steps: 5 });
	await expect(card).toHaveCount(0);
});

test("HoverCard: opens with the keyboard and Escape closes it", async ({ page }) => {
	const link = await open(page, "hover-card", 'a:has-text("Arthur Dent")');
	// A key press first, so that the browser counts the focus as keyboard focus
	await page.keyboard.press("Tab");
	await link.focus();
	const card = page.getByRole("dialog").getByText("Lleva los informes y la app del móvil.");
	await expect(card).toBeVisible();
	await page.keyboard.press("Escape");
	await expect(card).toHaveCount(0);
	await expect(link).toBeFocused();
});
