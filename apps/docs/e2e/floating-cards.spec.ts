// HoverCard in a real browser: keyboard and mouse path, which jsdom does not lay out.
import { expect, test } from "./fixtures";

// The interactive examples paint them open; here they are closed
const open = async (page: import("@playwright/test").Page, selector: string) => {
	await page.goto("/visual/layers-test/");
	const trigger = page.locator(selector);
	await trigger.scrollIntoViewIfNeeded();
	await page.waitForFunction((el) => window.islandReady(el), await trigger.elementHandle());
	return trigger;
};

test("HoverCard: stays while the mouse goes to the card, and closes after leaving", async ({ page }) => {
	const link = await open(page, 'a:has-text("Arthur Dent")');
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
	const link = await open(page, 'a:has-text("Arthur Dent")');
	// A key press first, so that the browser counts the focus as keyboard focus
	await page.keyboard.press("Tab");
	await link.focus();
	const card = page.getByRole("dialog").getByText("Lleva los informes y la app del móvil.");
	await expect(card).toBeVisible();
	await page.keyboard.press("Escape");
	await expect(card).toHaveCount(0);
	await expect(link).toBeFocused();
});
