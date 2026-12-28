// Footer and the marketing cards with long texts, in the three browsers.
import type { Page } from "@playwright/test";
import { expect, hydrated, test } from "../fixtures";

const open = async (page: Page, width: number) => {
	await page.setViewportSize({ width, height: 800 });
	await page.route("**/marketing-test/photo.svg", (r) =>
		r.fulfill({
			contentType: "image/svg+xml",
			body: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"><rect width="20" height="20"/></svg>`,
		}),
	);
	await page.goto("/visual/marketing-test/");
	await hydrated(page.locator("astro-island"));
	await page.evaluate(() => document.fonts.ready);
};

for (const width of [320, 390, 768, 1024, 1280])
	test(`at ${width} px no text goes out of its piece nor over another one`, async ({ page }) => {
		await open(page, width);
		const wrong = await page.locator("[data-case]").evaluateAll((cases) =>
			cases.flatMap((el) => {
				const name = (el as HTMLElement).dataset.case;
				const { left, right } = el.getBoundingClientRect();
				const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
				const texts: { text: string; rects: DOMRect[] }[] = [];
				while (walker.nextNode()) {
					const node = walker.currentNode;
					if (!node.textContent?.trim() || node.parentElement?.closest(".sr-only")) continue;
					const range = document.createRange();
					range.selectNodeContents(node);
					texts.push({ text: node.textContent, rects: [...range.getClientRects()] });
				}
				const out = texts.filter((t) =>
					t.rects.some((r) => r.right > right + 1 || r.left < left - 1),
				);
				const over = texts.filter((a, i) =>
					texts.some(
						(b, j) =>
							j > i &&
							a.rects.some((r) =>
								b.rects.some(
									(s) =>
										r.right > s.left + 1 &&
										s.right > r.left + 1 &&
										// The boxes of two lines touch: only a clear overlap counts
										r.bottom > s.top + 6 &&
										s.bottom > r.top + 6,
								),
							),
					),
				);
				return [
					...out.map((t) => `${name}: out ${t.text}`),
					...over.map((t) => `${name}: over ${t.text}`),
				];
			}),
		);
		expect(wrong).toEqual([]);
	});

test("the buttons of a row of plans are level, and a callout is not over what is above", async ({ page }) => {
	await open(page, 1280);
	const rows = await page.locator("[data-plans]").evaluateAll((all) =>
		all.map((row) => ({
			type: (row as HTMLElement).dataset.plans,
			tops: [...row.querySelectorAll("button")].map((b) => Math.round(b.getBoundingClientRect().top)),
		})),
	);
	for (const { type, tops } of rows) expect(new Set(tops).size, `${type}: ${tops}`).toBe(1);
	const above = await page.locator("[data-plans='call-out']").evaluate((row) => {
		const callout = [...row.querySelectorAll("span")].find((s) => s.textContent === "¡El más elegido!");
		return (callout?.getBoundingClientRect().top ?? 0) - row.getBoundingClientRect().top;
	});
	expect(above).toBeGreaterThanOrEqual(0);
});

test("a glass card grows with its text, and image-left puts the photo beside it", async ({ page }) => {
	await open(page, 1200);
	const cut = await page.locator("[data-person=narrow] article").evaluateAll((cards) =>
		cards.map((card) => {
			const name = card.querySelector("h3")?.getBoundingClientRect();
			return Math.round((name?.top ?? 0) - card.getBoundingClientRect().top);
		}),
	);
	for (const top of cut) expect(top).toBeGreaterThan(0);
	const left = page.locator("[data-person=left] article");
	const at = await left.evaluate((card) => ({
		photo: card.querySelector(".aspect-square")?.getBoundingClientRect().right ?? 0,
		name: card.querySelector("h3")?.getBoundingClientRect().left ?? 0,
	}));
	expect(at.name).toBeGreaterThan(at.photo);
	await page.setViewportSize({ width: 390, height: 800 });
	await expect
		.poll(() =>
			left.evaluate(
				(card) =>
					(card.querySelector("h3")?.getBoundingClientRect().top ?? 0) -
					(card.querySelector(".aspect-square")?.getBoundingClientRect().bottom ?? 0),
			),
		)
		.toBeGreaterThan(0);
});

test("a picture of Astro fills its frame", async ({ page }) => {
	await open(page, 768);
	for (const name of ["blog-picture", "testimonial-picture"]) {
		const [img, frame] = await page.locator(`[data-case=${name}] picture`).evaluate((p) => {
			const size = (e: Element | null) => e?.getBoundingClientRect().width ?? 0;
			return [size(p.querySelector("img")), size(p.parentElement)];
		});
		expect(img, name).toBe(frame);
	}
});

test("the focus of a card shows whole around it", async ({ page }) => {
	await open(page, 768);
	const link = page.locator("[data-case=blog-picture] a");
	await link.focus();
	const { ring, cut } = await link.evaluate((a) => ({
		ring: getComputedStyle(a, "::after").boxShadow,
		cut: getComputedStyle(a.closest("article") as Element).overflowX,
	}));
	expect(ring).not.toBe("none");
	expect(cut).toBe("visible");
});
