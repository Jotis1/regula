// DataList looks at its own width, not at the window's: jsdom has no container queries.
import { expect, test } from "./fixtures";

const pair = async (page: import("@playwright/test").Page) => {
	await page.goto("/visual/data-list/");
	const list = page.locator("dl").first();
	const [name, value] = await Promise.all([
		list.locator("dt").nth(2).boundingBox(),
		list.locator("dd").nth(2).boundingBox(),
	]);
	if (!name || !value) throw new Error("the pair has no box");
	return { list, name, value };
};

test("the value goes beside its name when there is room", async ({ page }) => {
	await page.setViewportSize({ width: 800, height: 600 });
	const { name, value } = await pair(page);
	expect(value.x).toBeGreaterThanOrEqual(name.x + name.width);
});

test("at 280 px it goes below, and a long value wraps", async ({ page }) => {
	await page.setViewportSize({ width: 312, height: 900 });
	const { list, name, value } = await pair(page);
	expect(value.y).toBeGreaterThanOrEqual(name.y + name.height);
	expect(await list.evaluate((el) => [el.clientWidth, el.scrollWidth - el.clientWidth])).toEqual([280, 0]);
});
