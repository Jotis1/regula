// Data components with long and missing data, in the three browsers.
import type { Page } from "@playwright/test";
import { expect, hydrated, settled, test } from "../fixtures";

const open = async (page: Page, width: number) => {
	await page.setViewportSize({ width, height: 800 });
	await page.goto("/visual/data-test/");
	await hydrated(page.locator("astro-island"));
	await page.evaluate(() => document.fonts.ready);
};

for (const width of [320, 1040])
	test(`at ${width} px nothing goes out of its box`, async ({ page }) => {
		await open(page, width);
		const out = await page.locator("[data-case]").evaluateAll((cases) =>
			cases.flatMap((el) => {
				const right = el.getBoundingClientRect().right + 1;
				const name = (el as HTMLElement).dataset.case;
				// A table wider than the phone scrolls inside its card
				const scrolls = (e: Element) => e.closest(".overflow-x-auto") !== null;
				const boxes = [...el.querySelectorAll("*")].filter(
					(e) => !scrolls(e) && !e.closest(".sr-only") && e.getBoundingClientRect().right > right,
				);
				// The lines of text too: they can go out of a box that does not
				const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
				const texts: string[] = [];
				for (let n = walker.nextNode(); n; n = walker.nextNode()) {
					const at = n.parentElement as Element;
					if (scrolls(at) || at.closest(".sr-only, .truncate")) continue;
					const range = document.createRange();
					range.selectNodeContents(n);
					if ([...range.getClientRects()].some((r) => r.right > right))
						texts.push(n.textContent ?? "");
				}
				return [...boxes.map((e) => e.tagName), ...texts].map(
					(what) => `${name}: ${what.slice(0, 30)}`,
				);
			}),
		);
		expect(out).toEqual([]);
		expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
	});

test("on a phone, touching a day lists its events below, by hour", async ({ page }) => {
	await open(page, 320);
	const month = page.locator("[data-case=month]");
	const list = month.getByRole("listitem");
	await expect(list).toHaveCount(5);
	await expect(list.first()).toContainText("13:30");
	await expect(list.last()).toContainText("23:00");
	const eve = month.getByRole("button", { name: "jueves, 24 de diciembre, 1 evento" });
	const box = await eve.boundingBox();
	expect(box?.width).toBeGreaterThanOrEqual(36);
	expect(box?.height).toBeGreaterThanOrEqual(44);
	await eve.click();
	await expect(list).toHaveText(["20:30 Cena de Nochebuena"]);
	await month.getByRole("button", { name: /viernes, 25 de diciembre/ }).click();
	await expect(month.getByText("Sin eventos")).toBeVisible();
});

test("on a phone, the week changes day by touching any part of its box", async ({ page }) => {
	await open(page, 390);
	const week = page.locator("[data-case=month]");
	await week.getByRole("button", { name: /Vista mensual/ }).click();
	await page.getByRole("menuitemradio", { name: "Vista semanal" }).click();
	// The hour of now replaces the one of the clock at the side, and its line is at its height
	await expect(week.getByText("12:00", { exact: true }).filter({ visible: true })).toHaveCount(1);
	// The name of the day, outside the number
	await week.getByText("Mié", { exact: true }).click({ force: true });
	await expect(week.getByRole("list", { name: "miércoles, 30 de diciembre" })).toBeVisible();
	await expect(week.getByRole("list", { name: "lunes, 28 de diciembre" })).toBeHidden();
	await expect(week.getByRole("button", { name: "miércoles, 30 de diciembre, 1 evento" })).toHaveAttribute(
		"aria-pressed",
		"true",
	);
});

test("without a panel, the conditions are edited in the bar", async ({ page }) => {
	await open(page, 320);
	const bar = page.locator("[data-case=filter-bar]");
	const value = bar.getByRole("textbox").first();
	await value.fill("Pendiente");
	await expect(value).toHaveValue("Pendiente");
	// Whatever the width, the X of a condition is at the side of its value
	for (const width of [320, 360, 390, 412, 480, 560, 640, 768]) {
		await page.setViewportSize({ width, height: 800 });
		for (const n of [1, 2]) {
			const field = await bar.getByRole("textbox", { name: `Valor del filtro ${n}` }).boundingBox();
			const x = await bar.getByRole("button", { name: `Quitar el filtro ${n}` }).boundingBox();
			const middle = (b: typeof x) => (b?.y ?? 0) + (b?.height ?? 0) / 2;
			expect(Math.abs(middle(field) - middle(x)), `${width} px, filter ${n}`).toBeLessThanOrEqual(1);
		}
	}
});

test("wide, «2 más…» opens the whole day and gives the focus back", async ({ page }) => {
	await open(page, 1040);
	const month = page.locator("[data-case=month]");
	await expect(month.getByRole("listitem")).toHaveCount(0);
	const more = month.getByRole("button", { name: "2 más…" });
	await more.click();
	const day = page.getByRole("dialog", { name: "Lunes, 28 de diciembre" });
	await expect(day.getByRole("listitem")).toHaveCount(5);
	await settled(day);
	await page.keyboard.press("Escape");
	await expect(day).toBeHidden();
	await expect(more).toBeFocused();
});

test("on a phone, the value of a filter takes its own line", async ({ page }) => {
	await open(page, 320);
	await page.locator("[data-case=filter-menu]").getByRole("button").click();
	const menu = page.getByRole("dialog", { name: "Filtros" });
	await settled(menu);
	const value = await menu.getByRole("textbox", { name: "Valor del filtro 2" }).boundingBox();
	const field = await menu.getByRole("button", { name: /Campo del filtro 2/ }).boundingBox();
	expect(value?.width).toBeGreaterThanOrEqual(150);
	expect(value?.y).toBeGreaterThan((field?.y ?? 0) + (field?.height ?? 0));
	const box = await menu.boundingBox();
	expect(box?.x).toBeGreaterThanOrEqual(0);
	expect((box?.x ?? 0) + (box?.width ?? 0)).toBeLessThanOrEqual(320);
});

test("a table sorts by the name in the cell, and the rows without one go last", async ({ page }) => {
	await open(page, 1040);
	const table = page.locator("[data-case=table]");
	const first = () => table.locator("tbody tr td:first-child");
	const header = table.getByRole("button", { name: "Cliente" });
	expect((await header.boundingBox())?.height).toBeGreaterThanOrEqual(24);
	await header.click();
	await expect(first()).toHaveText([/Ada/, /Hipatia/, /Zoe/, ""]);
	await header.click();
	await expect(first()).toHaveText([/Zoe/, /Hipatia/, /Ada/, ""]);
});
