// CalendarView with `detail` and `onAddEvent`: what jsdom cannot see. The room it takes, where the focus ends once a card
// has gone, and the change from one width to the other with the detail open.
import type { Locator, Page } from "@playwright/test";
import { expect, test } from "../fixtures";

const calendar = (page: Page) => page.locator("#with-detail > *");
const ready = async (page: Page, width: number) => {
	await page.setViewportSize({ width, height: 900 });
	await page.goto("/visual/calendar-view/");
	await page.waitForFunction(() => {
		const b = document.querySelector("#with-detail button");
		return !!b && window.islandReady(b);
	});
};
const box = async (el: Locator) => {
	const found = await el.boundingBox();
	if (!found) throw new Error("It has no box");
	return found;
};

test("an event opens inside the calendar, at the right of the seven days, and Escape goes back to it", async ({
	page,
}) => {
	await ready(page, 1280);
	const month = calendar(page);
	const chip = month.getByRole("button", { name: "Trabajo a fondo" });
	await chip.click();
	const detail = month.getByRole("complementary", { name: "Trabajo a fondo" });
	await expect(detail).toBeFocused();
	await expect(chip).toContainText("09:00");
	const [all, days, side] = await Promise.all([box(month), box(month.getByRole("table")), box(detail)]);
	// The month keeps its room: a list of days with no width would pass the rest
	expect(days.width).toBeGreaterThan(700);
	expect(side.x).toBeGreaterThanOrEqual(days.x + days.width - 1);
	expect(side.x + side.width).toBeLessThanOrEqual(all.x + all.width + 1);
	await page.keyboard.press("Escape");
	await expect(detail).toHaveCount(0);
	await expect(chip).toBeFocused();
});

test("a day opens a small card, and an event of its list opens the detail with the focus in it", async ({
	page,
}) => {
	await ready(page, 1280);
	const month = calendar(page);
	const day = month.getByRole("button", { name: "miércoles, 6 de enero", exact: true });
	await day.click();
	const card = page.getByRole("dialog", { name: "Miércoles, 6 de enero" });
	const rows = card.getByRole("listitem");
	await expect(rows).toHaveCount(4);
	await expect(async () => {
		const size = await box(card);
		expect(Math.round(size.width)).toBe(272);
		expect(size.height).toBeLessThan(200);
	}).toPass();
	await card.getByRole("button", { name: /Plan de SEO/ }).click();
	await expect(card).toHaveCount(0);
	await expect(month.getByRole("complementary", { name: "Plan de SEO" })).toBeFocused();
	await page.keyboard.press("Escape");
	await expect(day).toBeFocused();
});

test("on a phone it opens over the page, and with more room it goes back inside", async ({ page }) => {
	await ready(page, 390);
	const window = page.getByRole("dialog", { name: "Comida con Ford" });
	const month = calendar(page);
	await month.getByRole("button", { name: /jueves, 7 de enero/ }).click();
	await month
		.getByRole("button", { name: /Comida con Ford/ })
		.filter({ visible: true })
		.first()
		.click();
	await expect(window).toBeVisible();
	expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
	await page.setViewportSize({ width: 1280, height: 900 });
	await expect(window).toHaveCount(0);
	await expect(page.getByRole("complementary", { name: "Comida con Ford" })).toBeVisible();
	await page.setViewportSize({ width: 390, height: 900 });
	await expect(window).toBeVisible();
	await page.keyboard.press("Escape");
	await expect(window).toHaveCount(0);
});
