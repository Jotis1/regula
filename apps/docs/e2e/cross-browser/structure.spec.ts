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

for (const width of [320, 390, 480, 600, 1040])
	test(`at ${width} px nothing goes out of its box nor over the title`, async ({ page }) => {
		await open(page, width);
		const wrong = await page.locator("[data-case]").evaluateAll((cases) =>
			cases.flatMap((el) => {
				const name = (el as HTMLElement).dataset.case;
				const right = el.getBoundingClientRect().right + 1;
				// The lines of text too: they can go out of a box that does not
				const out = [...el.querySelectorAll("*")]
					.filter((e) => !e.closest(".sr-only"))
					.flatMap((e) => [e, ...e.childNodes])
					.some((n) => {
						const range = document.createRange();
						range.selectNode(n);
						const rects = n instanceof Element ? n.getClientRects() : range.getClientRects();
						return [...rects].some((r) => r.right > right);
					});
				const title = el.querySelector("h1, h2, h3");
				if (!title) return out ? [`${name}: out`] : [];
				const words = document.createRange();
				words.selectNodeContents(title);
				const over = [...el.querySelectorAll("button, input")].some((b) => {
					const a = b.getBoundingClientRect();
					return [...words.getClientRects()].some(
						(t) =>
							t.right > a.left + 1 &&
							a.right > t.left + 1 &&
							t.bottom > a.top + 1 &&
							a.bottom > t.top + 1,
					);
				});
				return [out && `${name}: out`, over && `${name}: over the title`].filter(Boolean);
			}),
		);
		expect(wrong).toEqual([]);
		expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
	});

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
