// Footer in a 375 px container: the columns of links stack two by two, like the Figma on mobile.
import { expect, test } from "./fixtures";

test("a 375 px las columnas van de dos en dos", async ({ page }) => {
	await page.goto("/visual/footer/");
	const footer = page.locator("[data-footer-mobile] footer");
	const titles = footer.getByRole("heading", { level: 2 });
	await expect(titles).toHaveCount(4);
	const boxes = await titles.evaluateAll((els) => els.map((e) => e.getBoundingClientRect()));
	// Two per row: the first and the second at the same height, the third one below
	expect(Math.round(boxes[0]?.top ?? 0)).toBe(Math.round(boxes[1]?.top ?? 1));
	expect(boxes[2]?.top ?? 0).toBeGreaterThan((boxes[0]?.top ?? 0) + 20);
	expect(Math.round(boxes[2]?.left ?? 0)).toBe(Math.round(boxes[0]?.left ?? 1));
});
