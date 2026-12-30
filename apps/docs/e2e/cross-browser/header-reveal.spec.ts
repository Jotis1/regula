// The header of the site leaves when the page goes down and comes back when it goes up a little: the wide one, which is only
// HTML, and the narrow one, which is React.
import type { Page } from "@playwright/test";
import { expect, hydrated, islandOf, siteHeader, test } from "../fixtures";

const WIDE = { width: 1440, height: 800 };
const NARROW = { width: 390, height: 800 };

const header = siteHeader;
const top = (page: Page) => header(page).evaluate((el) => Math.round(el.getBoundingClientRect().top));
const bottom = (page: Page) => header(page).evaluate((el) => Math.round(el.getBoundingClientRect().bottom));
/** Moves the page as a person does, in steps, and waits for it to stop. */
const move = async (page: Page, by: number) => {
	const to = await page.evaluate((d) => Math.max(0, Math.round(scrollY) + d), by);
	// Whole steps: WebKit drops the half pixel of each one
	const step = Math.trunc(by / 4);
	for (const d of [step, step, step, by - step * 3]) await page.mouse.wheel(0, d);
	await expect.poll(() => page.evaluate(() => Math.round(scrollY))).toBe(to);
};
const open = async (page: Page, size: { width: number; height: number }, path = "/components/input/") => {
	await page.setViewportSize(size);
	await page.goto(path);
	if (size === NARROW) await hydrated(islandOf(header(page)));
	// Over the text: over the interactive example, the wheel moves its own canvas
	await page.mouse.move(size === NARROW ? 8 : 700, 400);
};

for (const [name, size] of [
	["wide", WIDE],
	["narrow", NARROW],
] as const) {
	test(`${name}: it leaves going down and comes back going up a little, without moving the page`, async ({
		page,
	}) => {
		await open(page, size);
		expect(await top(page)).toBe(0);
		await move(page, 2000);
		await expect.poll(() => bottom(page)).toBeLessThanOrEqual(0);
		const text = page.locator("#contenido h1");
		const before = await text.evaluate((el) => el.getBoundingClientRect().top + scrollY);
		await move(page, -40);
		await expect.poll(() => top(page)).toBe(0);
		expect(await text.evaluate((el) => el.getBoundingClientRect().top + scrollY)).toBeCloseTo(before, 0);
		await move(page, 40);
		await expect.poll(() => bottom(page)).toBeLessThanOrEqual(0);
	});
}

test("a finger that trembles does not bring it", async ({ page }) => {
	await open(page, WIDE);
	await move(page, 1200);
	await move(page, -4);
	await move(page, 4);
	await move(page, -4);
	expect(await bottom(page)).toBeLessThanOrEqual(0);
});

test("the keyboard brings it, and it stays while it has the focus", async ({ page }) => {
	await open(page, WIDE);
	await move(page, 1200);
	// From the first thing after the header, one step back
	await page.getByRole("textbox", { name: "Filtrar navegación" }).focus();
	const focused = header(page).locator(":focus-visible");
	await expect(async () => {
		// Firefox also stops at the side navigation, which scrolls
		await page.keyboard.press("Shift+Tab");
		await expect(focused).toHaveCount(1, { timeout: 200 });
	}).toPass({ timeout: 5000 });
	await expect.poll(() => top(page)).toBe(0);
	await page.mouse.move(700, 400);
	await move(page, 200);
	expect(await top(page)).toBe(0);
});

test("the menu of a phone opens where it came back, and the header stays", async ({ page }) => {
	await open(page, NARROW);
	await move(page, 1500);
	await move(page, -40);
	await expect.poll(() => top(page)).toBe(0);
	await header(page).getByRole("button", { name: "Abrir menú" }).click();
	const menu = page.getByRole("dialog");
	const close = menu.getByRole("button", { name: "Cerrar menú" });
	await expect(close).toBeInViewport();
	await expect(menu.getByRole("navigation")).toBeInViewport();
	await page.keyboard.press("Escape");
	await expect(menu).toBeHidden();
	expect(await top(page)).toBe(0);
});

test("what sticks to the top makes room for it", async ({ page }) => {
	await open(page, WIDE);
	await move(page, 1500);
	const side = page.locator("aside").first();
	const toc = page.locator("[data-toc]");
	const y = (el: typeof side) => el.evaluate((e) => Math.round(e.getBoundingClientRect().top));
	expect(await y(side)).toBe(0);
	await move(page, -40);
	await expect.poll(() => top(page)).toBe(0);
	const height = await bottom(page);
	await expect.poll(() => y(side)).toBe(height);
	await expect.poll(() => y(toc)).toBe(height + 24);
	expect(await side.evaluate((e) => e.getBoundingClientRect().bottom <= innerHeight)).toBe(true);
});

test("on a phone, the preview of the example goes under it", async ({ page }) => {
	await open(page, NARROW);
	const canvas = page.getByRole("region", { name: "Vista previa" });
	const y = () => canvas.evaluate((e) => Math.round(e.getBoundingClientRect().top));
	const start = await canvas.evaluate((e) => Math.round(e.getBoundingClientRect().top + scrollY));
	await move(page, start + 300);
	await expect.poll(y).toBe(0);
	await move(page, -40);
	await expect.poll(() => top(page)).toBe(0);
	await expect.poll(y).toBe(await bottom(page));
});

test("a link to a section above leaves its title in sight", async ({ page }) => {
	await open(page, WIDE);
	await move(page, 2500);
	await move(page, -40);
	await expect.poll(() => top(page)).toBe(0);
	const link = page.locator('[data-toc] a[href^="#"]').first();
	const id = (await link.getAttribute("href")) as string;
	const from = await page.evaluate(() => scrollY);
	await link.click();
	await expect.poll(() => page.evaluate(() => scrollY)).toBeLessThan(from);
	await expect.poll(() => bottom(page)).toBeLessThanOrEqual(0);
	const title = await page.locator(id).evaluate((e) => e.getBoundingClientRect().top);
	expect(title).toBeGreaterThanOrEqual(0);
	// And from there it works as always, once the jump has ended: until then, the wheel is still part of it
	await page.mouse.move(700, 400);
	await expect(async () => {
		await move(page, 200);
		await move(page, -40);
		await expect.poll(() => top(page), { timeout: 1000 }).toBe(0);
	}).toPass();
});

test("going back with the keyboard, what has the focus is never under it", async ({ page, browserName }) => {
	// Safari skips the links with Tab, unless the person asks for it: Alt+Tab goes through all
	const back = browserName === "webkit" ? "Alt+Shift+Tab" : "Shift+Tab";
	await open(page, WIDE);
	await move(page, 2500);
	await move(page, -40);
	await expect.poll(() => top(page)).toBe(0);
	await page.locator("#contenido a[href]:visible").last().focus();
	for (let i = 0; i < 12; i++) {
		await page.keyboard.press(back);
		await expect
			.poll(async () => {
				const focus = await page.evaluate(() => {
					const box = (document.activeElement ?? document.body).getBoundingClientRect();
					// Of a table taller than the screen, what counts is that some of it shows
					return box.height > innerHeight / 2 ? box.bottom : box.top;
				});
				return focus - (await bottom(page));
			})
			.toBeGreaterThanOrEqual(0);
	}
});

test("with less motion it comes at once", async ({ page }) => {
	await page.emulateMedia({ reducedMotion: "reduce" });
	await open(page, WIDE);
	await move(page, 1200);
	await move(page, -40);
	await expect.poll(() => top(page)).toBe(0);
	await expect(header(page)).toHaveCSS("transition-duration", "0s");
});
