// Headers and cards with long texts and many buttons, in the three browsers.
import type { Locator, Page } from "@playwright/test";
import { expect, hydrated, test } from "../fixtures";

const open = async (page: Page, width: number) => {
	await page.setViewportSize({ width, height: 800 });
	await page.goto("/visual/structure-test/");
	await hydrated(page.locator("astro-island"));
	await page.evaluate(() => document.fonts.ready);
};

const box = async (el: Locator) => {
	const b = await el.boundingBox();
	if (!b) throw new Error("not visible");
	return { ...b, right: b.x + b.width, bottom: b.y + b.height };
};

test("the buttons go down where they do not fit, and the menu stays with the title", async ({ page }) => {
	for (const name of ["card", "card-avatar", "section"]) {
		const el = page.locator(`[data-case=${name}]`);
		const title = el.getByRole("heading");
		const button = el.getByRole("button", { name: "Exportar" });
		await open(page, 320);
		const [t, b] = [await box(title), await box(button)];
		expect(b.y, name).toBeGreaterThan(t.bottom);
		expect(b.x, name).toBeCloseTo(t.x, 0);
		if (name !== "section") {
			const m = await box(el.getByRole("button", { name: "Más opciones" }));
			expect(m.y, name).toBeLessThan(t.bottom);
			expect(m.x, name).toBeGreaterThan(t.x);
		}
		await open(page, 1024);
		expect((await box(button)).y, name).toBeLessThan((await box(title)).bottom);
	}
});

test("InlineCTA: the image goes above on a phone, and to the left with room", async ({ page }) => {
	const cta = page.locator("[data-case=cta]");
	const image = cta.locator(".bg-brand-solid").first();
	await open(page, 320);
	const above = await box(image);
	expect(above.width).toBeCloseTo(320, 0);
	expect(above.bottom).toBeLessThanOrEqual((await box(cta.getByRole("heading"))).y);
	await open(page, 1024);
	const left = await box(image);
	expect(left.width).toBeCloseTo(240, 0);
	expect(left.right).toBeLessThanOrEqual((await box(cta.getByRole("heading"))).x);
});

test("a word is split only if it does not fit in a line by itself", async ({ page }) => {
	await open(page, 320);
	const lines = (name: string) =>
		page
			.locator(`[data-case=${name}]`)
			.getByRole("heading")
			.evaluate((el) => {
				const range = document.createRange();
				range.selectNodeContents(el.firstChild as Node);
				return range.getClientRects().length;
			});
	expect(await lines("card")).toBe(1);
	expect(await lines("page")).toBeGreaterThan(1);
});

test("ContentDivider: the line is seen at both sides, and the band is as high as the text", async ({
	page,
}) => {
	await open(page, 320);
	for (const name of ["single", "dual", "fill"]) {
		const lines = page.locator(`[data-case=${name}] [aria-hidden=true]`);
		await expect(lines).toHaveCount(2);
		for (const i of [0, 1]) expect((await box(lines.nth(i))).width, name).toBeGreaterThanOrEqual(24);
	}
	const fill = page.locator("[data-case=fill]");
	const text = await box(fill.locator("span:not([aria-hidden])"));
	expect(text.height).toBeGreaterThan(40);
	expect((await box(fill.locator("[aria-hidden=true]").first())).height).toBeCloseTo(text.height, 0);
});

test("Card: its parts line up in both sizes, and the image follows its corners", async ({ page }) => {
	for (const width of [320, 1024]) {
		await open(page, width);
		for (const [name, pad] of [
			["parts-sm", 16],
			["parts-md", 24],
			["parts-plain", 24],
			["parts-word", 16],
		] as const) {
			const card = page.locator(`[data-case=${name}] > div`);
			const outer = await box(card);
			for (const part of [card.getByRole("heading"), card.locator("p"), card.getByText("Hoy")])
				expect((await box(part)).x - outer.x, name).toBeCloseTo(pad + 1, 0);
			const image = await box(card.getByRole("img"));
			expect(image.width, name).toBeCloseTo(outer.width - 2, 0);
			expect(image.width / image.height, name).toBeCloseTo(16 / 9, 1);
			expect(await card.evaluate((e) => e.scrollWidth - e.clientWidth), name).toBe(0);
			const [inner, corner] = await card.evaluate((e) => [
				Number.parseFloat(getComputedStyle(e.querySelector("img") as Element).borderTopLeftRadius),
				Number.parseFloat(getComputedStyle(e).borderTopLeftRadius),
			]);
			expect(inner, name).toBe((corner as number) - 1);
		}
	}
});

test("Card: in a row, the footers stay at the same height", async ({ page }) => {
	await open(page, 1024);
	const buttons = page.locator("[data-case=parts-row]").getByRole("button", { name: "Reservar" });
	expect((await box(buttons.first())).y).toBeCloseTo((await box(buttons.last())).y, 0);
});

test("Card: the menu opens whole over the card", async ({ page }) => {
	await open(page, 1024);
	const card = page.locator("[data-case=parts-sm]");
	await card.getByRole("button", { name: "Opciones" }).click();
	await expect(page.getByRole("menuitem", { name: "Ocultar" })).toBeInViewport({ ratio: 1 });
});
