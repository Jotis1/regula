// Labels and people with long texts and broken photos, in the three browsers.
import type { Page } from "@playwright/test";
import { expect, hydrated, test } from "../fixtures";

const open = async (page: Page, width: number) => {
	await page.setViewportSize({ width, height: 800 });
	await page.goto("/visual/labels-test/");
	await hydrated(page.locator("astro-island"));
	await page.evaluate(() => document.fonts.ready);
};

for (const width of [320, 1040])
	test(`at ${width} px nothing goes out of its box, and the X is always in view`, async ({ page }) => {
		await open(page, width);
		const out = await page.locator("[data-case]").evaluateAll((cases) =>
			cases.flatMap((el) => {
				const box = el.getBoundingClientRect();
				return [...el.querySelectorAll("*")]
					.filter((e) => !e.closest(".sr-only") && e.getBoundingClientRect().right > box.right + 1)
					.map(
						(e) =>
							`${(el as HTMLElement).dataset.case}: ${e.tagName} ${e.textContent?.slice(0, 20)}`,
					);
			}),
		);
		expect(out).toEqual([]);
		// What is not cut has to be read whole: no line of text wider than its box
		const lines = await page
			.locator(
				"[data-case=avatar-label], [data-case=check-item], [data-case=highlight], [data-case=rating-badge]",
			)
			.evaluateAll((cases) =>
				cases.map((el) => {
					const range = document.createRange();
					range.selectNodeContents(el);
					const most = Math.max(...[...range.getClientRects()].map((r) => r.right));
					return most - el.getBoundingClientRect().right;
				}),
			);
		for (const line of lines) expect(line).toBeLessThanOrEqual(1);
	});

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
