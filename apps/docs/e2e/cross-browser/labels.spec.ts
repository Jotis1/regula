// Labels and people with long texts and broken photos, in the three browsers.
import type { Page } from "@playwright/test";
import { expect, hydrated, test } from "../fixtures";

const open = async (page: Page, width: number) => {
	await page.setViewportSize({ width, height: 800 });
	await page.goto("/visual/labels-test/");
	await hydrated(page.locator("astro-island"));
	await page.evaluate(() => document.fonts.ready);
};

test("a photo that does not load leaves the initials", async ({ page }) => {
	await open(page, 390);
	const broken = page.locator("[data-case=broken]");
	await expect(broken.locator("img")).toHaveCount(0);
	await expect(broken.getByRole("img", { name: "Arthur Dent" })).toHaveText("AD");
	await expect(broken.getByRole("img", { name: "Ford Prefect" })).toHaveText("FP");
});

test("«99+» has room at its sides", async ({ page }) => {
	await open(page, 390);
	const spare = await page.getByText("99+", { exact: true }).evaluate((el) => {
		const range = document.createRange();
		range.selectNodeContents(el);
		return el.getBoundingClientRect().width - range.getBoundingClientRect().width;
	});
	// Its edge takes 3 of them
	expect(spare).toBeGreaterThan(9);
});

test("the X: 24 px for a finger, and the focus goes on after removing", async ({ page }) => {
	await open(page, 390);
	const x = (name: string) => page.getByRole("button", { name: `Quitar ${name}`, exact: true });
	const box = await x("Dos").boundingBox();
	if (!box) throw new Error("not visible");
	const [cx, cy] = [box.x + box.width / 2, box.y + box.height / 2];
	for (const [dx, dy] of [
		[-11, 0],
		[11, 0],
		[0, -11],
		[0, 11],
	] as const)
		expect(
			await page.evaluate(
				([px, py]) =>
					document.elementFromPoint(px, py)?.closest("button")?.getAttribute("aria-label"),
				[cx + dx, cy + dy] as const,
			),
		).toBe("Quitar Dos");
	await x("Dos").focus();
	await page.keyboard.press("Enter");
	await expect(x("Tres")).toBeFocused();
	await page.keyboard.press("Enter");
	await expect(x("Uno")).toBeFocused();
});
