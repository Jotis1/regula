// What the review of the interactive examples found, measured in the three browsers.
import type { Locator, Page } from "@playwright/test";
import { expect, hydrated, test } from "../fixtures";

const open = async (page: Page, width: number) => {
	await page.setViewportSize({ width, height: 800 });
	await page.goto("/visual/review-test/");
	await hydrated(page.locator("astro-island"));
	await page.evaluate(() => document.fonts.ready);
};
const boxOf = async (l: Locator) => {
	const b = await l.boundingBox();
	if (!b) throw new Error("it is not seen");
	return b;
};

test("no avatar of a group covers the initials of the one before", async ({ page }) => {
	await open(page, 1280);
	const covered = await page.locator("[data-avatars]").evaluateAll((groups) =>
		groups.flatMap((group) => {
			const avatars = [...(group.firstElementChild?.children ?? [])];
			return avatars.slice(0, -1).flatMap((avatar, i) => {
				const range = document.createRange();
				range.selectNodeContents(avatar.firstElementChild as Element);
				const next = avatars[i + 1]?.getBoundingClientRect().left ?? 0;
				// The width of a letter has some air at its side, which is not ink
				const over = range.getBoundingClientRect().right - next;
				return over > 0.5 ? [`${group.getAttribute("data-avatars")}: ${over}`] : [];
			});
		}),
	);
	expect(covered).toEqual([]);
});

for (const width of [320, 1280])
	test(`the bubble of a marker stays below the legend, at ${width} px`, async ({ page }) => {
		await open(page, width);
		for (const kind of ["line", "bar", "rows"]) {
			const chart = page.locator(`[data-chart="${kind}"]`);
			const legend = await boxOf(chart.locator("figure > :first-child"));
			const bubble = await boxOf(chart.locator("span.bg-primary-solid"));
			expect(bubble.y, kind).toBeGreaterThanOrEqual(legend.y + legend.height);
		}
	});

test("the rows of a Textarea are its height", async ({ page }) => {
	await open(page, 1280);
	const heights: number[] = [];
	for (const name of ["Con 1", "Con 2", "Con 3", "Sin decir filas"])
		heights.push((await boxOf(page.getByRole("textbox", { name }))).height);
	for (const [i, height] of heights.entries()) if (i) expect(height).toBeGreaterThan(heights[i - 1] ?? 0);
});

test("a header with underline tabs has one line, and with others its own", async ({ page }) => {
	await open(page, 1280);
	await expect(page.locator('[data-header="tabs"] .border-t')).toBeHidden();
	await expect(page.locator('[data-header="tabs"] [data-tabs-line]')).toBeVisible();
	await expect(page.locator('[data-header="buttons"] .border-t')).toBeVisible();
});

test("the account of SidebarNav is as wide as its search", async ({ page }) => {
	await open(page, 1280);
	const nav = page.getByRole("navigation");
	const field = await boxOf(nav.getByRole("textbox").locator("xpath=.."));
	const account = await boxOf(nav.getByRole("button", { name: "Arthur Dent" }));
	expect(account.x).toBeCloseTo(field.x, 0);
	expect(account.width).toBeCloseTo(field.width, 0);
});

test("onMenu alone paints its button", async ({ page }) => {
	await open(page, 1280);
	await page.locator("[data-menu]").getByRole("button", { name: "Más opciones" }).click();
	await expect(page.locator("[data-menu]")).toHaveAttribute("data-menu", "1");
});
