// What the three trial apps found when they put the pieces together, in the three browsers.
import type { Locator, Page } from "@playwright/test";
import { expect, hydrated, settled, test } from "../fixtures";

const open = async (page: Page, width: number) => {
	await page.setViewportSize({ width, height: 900 });
	await page.goto("/visual/together-test/");
	await hydrated(page.locator("astro-island"));
	await page.evaluate(() => document.fonts.ready);
	return (id: string) => page.locator(`[data-case=${id}]`);
};
const box = async (what: Locator) => {
	const found = await what.boundingBox();
	if (!found) throw new Error("not in the page");
	return found;
};

test("Escape with the focus in a closed MultiSelect closes the modal, and an open list goes first", async ({
	page,
}) => {
	await open(page, 1040);
	await page.getByRole("button", { name: "Abrir" }).click();
	const modal = page.getByRole("dialog", { name: "Filtros" });
	await settled(modal);
	const field = modal.getByRole("button", { name: /Categorías/ });
	await field.click();
	await expect(page.getByRole("listbox")).toBeVisible();
	await page.keyboard.press("Escape");
	await expect(page.getByRole("listbox")).toHaveCount(0);
	await expect(modal).toBeVisible();
	await expect(field).toBeFocused();
	await page.keyboard.press("Escape");
	await expect(modal).toHaveCount(0);
});

test("nothing makes the page wider at 320 px, and NumberInput fits in 280", async ({ page }) => {
	const at = await open(page, 320);
	expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
	const field = at("number").getByRole("group");
	expect((await box(field)).width).toBeLessThanOrEqual(280);
	await expect(at("number").getByRole("textbox")).toHaveValue(/2\.?000/);
});

test("each piece has its own width: the bar fills the card, and the buttons do not stretch", async ({
	page,
}) => {
	const at = await open(page, 800);
	expect((await box(at("metric").getByRole("progressbar"))).width).toBeGreaterThan(200);
	const group = await box(at("column").getByRole("group", { name: "Vista" }));
	expect(group.width).toBeLessThan(200);
	expect((await box(at("column").getByRole("status").locator(".."))).width).toBeLessThan(250);
	expect((await box(at("tree").getByRole("treegrid"))).width).toBeGreaterThan(700);
});

test("the views, the search and the button of FilterBar have the same height", async ({ page }) => {
	const at = await open(page, 1040);
	const button = (await box(at("filters").getByRole("button", { name: "Filtros" }))).height;
	expect((await box(at("filters").getByRole("group"))).height).toBe(button);
	const input = at("filters").getByRole("textbox").or(at("filters").getByRole("searchbox"));
	expect((await box(input.locator(".."))).height).toBe(button);
});

for (const width of [320, 390])
	test(`at ${width} px a very long name leaves no gap over it`, async ({ page }) => {
		const at = await open(page, width);
		const gaps = await at("chat")
			.getByRole("button")
			.evaluateAll((rows) =>
				rows.map((row) => {
					const name = row.querySelector("bdi")?.getBoundingClientRect();
					return (name?.top ?? 0) - row.getBoundingClientRect().top;
				}),
			);
		expect(gaps).toHaveLength(2);
		expect(Math.abs((gaps[0] ?? 0) - (gaps[1] ?? 99))).toBeLessThan(2);
	});

test("a narrow table says the same in fewer columns, without scrolling", async ({ page }) => {
	const at = await open(page, 390);
	const region = at("table").getByRole("region");
	expect(await region.evaluate((r) => r.scrollWidth - r.clientWidth)).toBe(0);
	await expect(at("table").getByRole("columnheader", { name: "Categoría" })).toBeHidden();
	const row = at("table").getByRole("row", { name: /Alquiler/ });
	await expect(row.getByText("1 dic").first()).toBeVisible();
	await page.setViewportSize({ width: 1040, height: 900 });
	await expect(at("table").getByRole("columnheader", { name: "Categoría" })).toBeVisible();
	await expect(row.getByText("1 dic").first()).toBeHidden();
});

test("the search opened from the menu of a phone takes the focus, and its choice closes the menu", async ({
	page,
}) => {
	const at = await open(page, 390);
	await at("menu").getByRole("button", { name: "Abrir menú" }).click();
	const menu = page.getByRole("dialog").filter({ hasText: "Proyectos" });
	await settled(menu);
	await menu.getByRole("button", { name: "Buscar tareas" }).click();
	await expect(page.getByRole("combobox")).toBeFocused();
	await page.keyboard.type("pin");
	await page.keyboard.press("Enter");
	await expect(page.getByRole("dialog")).toHaveCount(0);
});
