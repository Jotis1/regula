// Charts with gaps, long names and more slices than colours, in the three browsers.
import type { Locator, Page } from "@playwright/test";
import { expect, hydrated, settled, test } from "../fixtures";

const open = async (page: Page, width: number) => {
	await page.setViewportSize({ width, height: 800 });
	await page.goto("/visual/charts-test/");
	await hydrated(page.locator("astro-island"));
	await page.evaluate(() => document.fonts.ready);
};
const boxOf = async (l: Locator) => {
	const b = await l.boundingBox();
	if (!b) throw new Error("it is not seen");
	return b;
};

for (const width of [320, 1040])
	test(`at ${width} px no chart goes out of its box, nor its text on the ring`, async ({ page }) => {
		await open(page, width);
		const out = await page.locator("[data-case]").evaluateAll((cases) =>
			cases.flatMap((el) => {
				const { left, right } = el.getBoundingClientRect();
				// The words themselves: the rows of a legend reach a little further, for the finger
				const words = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
				const seen: string[] = [];
				while (words.nextNode()) {
					const node = words.currentNode;
					if (node.parentElement?.closest(".sr-only")) continue;
					const range = document.createRange();
					range.selectNodeContents(node);
					const r = range.getBoundingClientRect();
					if (r.width > 0 && (r.right > right + 1 || r.left < left - 1))
						seen.push(
							`${(el as HTMLElement).dataset.case}: ${node.textContent} ${r.left - left} ${r.right - right}`,
						);
				}
				return seen;
			}),
		);
		expect(out).toEqual([]);
		expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
		// The hole of the big one is 60 % of its side
		const big = page.locator("[data-case=big]");
		const text = await boxOf(big.getByText("1.234.567.890 €"));
		const ring = await boxOf(big.locator("svg").first());
		expect(text.width).toBeLessThanOrEqual(ring.width * 0.6);
		expect(ring.width).toBe(Math.min(400, width - 32));
	});

test("labels of the axes do not touch each other on a phone", async ({ page }) => {
	await open(page, 320);
	for (const name of ["rows", "names", "year", "legend"]) {
		const boxes = await page
			.locator(`[data-case=${name}] [data-label]`)
			.evaluateAll((all) => all.map((t) => t.getBoundingClientRect().toJSON() as DOMRect));
		expect(boxes.length, name).toBeGreaterThan(2);
		for (const [i, a] of boxes.entries())
			for (const b of boxes.slice(i + 1))
				expect(
					a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top,
					name,
				).toBe(true);
	}
});

test("the legend on the right goes below when there is no room", async ({ page }) => {
	await open(page, 1040);
	const plot = page.getByRole("application", { name: "Dos zonas por mes" });
	const legend = page.locator("[data-case=legend]").getByRole("list");
	expect((await boxOf(legend)).x).toBeGreaterThan((await boxOf(plot)).x + 320);
	await page.setViewportSize({ width: 320, height: 800 });
	await expect.poll(async () => (await boxOf(plot)).width).toBe(288);
	expect((await boxOf(legend)).y).toBeGreaterThan((await boxOf(plot)).y + 200);
});

test("a horizontal bar is chosen by its row, and the others fade little by little", async ({ page }) => {
	await page.emulateMedia({ reducedMotion: "no-preference" });
	await open(page, 320);
	const plot = page.getByRole("application", { name: "Reservas por zona", exact: true });
	await plot.scrollIntoViewIfNeeded();
	const { x, y } = await boxOf(plot);
	await page.evaluate(() => {
		const bar = document.querySelector("[data-case=rows] [data-bar='0'] path[fill]") as Element;
		const seen: number[] = [];
		(window as unknown as { seen: number[] }).seen = seen;
		const look = () => {
			seen.push(Number(getComputedStyle(bar).opacity));
			if (seen[seen.length - 1] !== 0.3) requestAnimationFrame(look);
		};
		requestAnimationFrame(look);
	});
	// The third row, far from its bar
	await page.mouse.click(x + 270, y + 4 + 44 * 2.5);
	await expect(page.locator("[data-case=rows]")).toContainText("Barra: 90");
	const bubble = plot.locator("[data-chart-tip]");
	await expect(bubble).toContainText("Barra");
	const row = y + 4 + 44 * 3;
	expect((await boxOf(bubble)).y).toBeGreaterThanOrEqual(row - 1);
	await expect(page.locator("[data-case=rows] [data-bar='0'] path[fill]")).toHaveCSS("opacity", "0.3");
	const between = await page.evaluate(() =>
		(window as unknown as { seen: number[] }).seen.filter((v) => v > 0.31 && v < 0.99),
	);
	// One step in between is enough to tell it from a jump: a slow machine paints few
	expect(between.length).toBeGreaterThan(0);
});

test("the background and the bubble slide from row to row, and come in at their place", async ({ page }) => {
	await page.emulateMedia({ reducedMotion: "no-preference" });
	await open(page, 320);
	const plot = page.getByRole("application", { name: "Reservas por zona", exact: true });
	await plot.scrollIntoViewIfNeeded();
	const { x, y } = await boxOf(plot);
	/** Where both are in each frame, from now until they stop. */
	const watch = () =>
		plot.evaluate(async (el) => {
			const seen: { band: number; tip: number; opacity: number }[] = [];
			const end = performance.now() + 700;
			while (performance.now() < end) {
				await new Promise(requestAnimationFrame);
				const band = el.querySelector("[data-guide]");
				const tip = el.querySelector("[data-chart-tip]");
				if (band && tip)
					seen.push({
						band: Math.round(band.getBoundingClientRect().top),
						tip: Math.round(tip.getBoundingClientRect().top),
						opacity: Number(getComputedStyle(band).opacity),
					});
			}
			return seen;
		});
	const row = (i: number) => page.mouse.move(x + 270, y + 4 + 44 * (i + 0.5));
	const [first] = await Promise.all([watch(), row(0)]);
	expect(new Set(first.map((s) => s.band)).size).toBe(1);
	expect(new Set(first.map((s) => s.tip)).size).toBe(1);
	expect(first[first.length - 1]?.opacity).toBe(1);
	const [slide] = await Promise.all([watch(), row(2)]);
	expect(new Set(slide.map((s) => s.band)).size).toBeGreaterThan(3);
	expect(new Set(slide.map((s) => s.tip)).size).toBeGreaterThan(3);
	const last = slide[slide.length - 1];
	expect(last?.band).toBe(Math.round(y + 4 + 88));
	for (const [i, s] of slide.entries())
		if (i) expect(s.band).toBeGreaterThanOrEqual(slide[i - 1]?.band ?? 0);
	await page.emulateMedia({ reducedMotion: "reduce" });
	const [still] = await Promise.all([watch(), row(0)]);
	expect(new Set(still.map((s) => s.band)).size).toBeLessThanOrEqual(2);
	expect(new Set(still.map((s) => s.tip)).size).toBeLessThanOrEqual(2);
});

test("on the last row, the bubble goes above and stays inside", async ({ page }) => {
	await open(page, 320);
	const plot = page.getByRole("application", { name: "Reservas por zona y estado" });
	await plot.scrollIntoViewIfNeeded();
	const { x, y, height } = await boxOf(plot);
	await page.mouse.move(x + 200, y + 4 + 44 * 4.5);
	const bubble = await boxOf(plot.locator("[data-chart-tip]"));
	expect(bubble.y).toBeGreaterThanOrEqual(y - 1);
	expect(bubble.y + bubble.height).toBeLessThanOrEqual(y + height + 1);
	expect(bubble.y + bubble.height).toBeLessThanOrEqual(y + 4 + 44 * 4 + 1);
});

test("«Otros» opens and closes without moving the page", async ({ page }) => {
	await page.emulateMedia({ reducedMotion: "no-preference" });
	await open(page, 320);
	const scope = page.locator("[data-case=others]");
	const slices = scope.locator("figure > div svg path");
	await expect(slices).toHaveCount(6);
	const before = await boxOf(scope);
	const list = scope.getByRole("list");
	// Six rows of 28 px
	expect((await boxOf(list)).height).toBe(168);
	await scope.getByRole("button", { name: /^Otros/ }).click();
	const back = scope.getByRole("button", { name: "Volver" });
	await expect(back).toBeFocused();
	await expect(slices).toHaveCount(4);
	expect((await boxOf(scope)).height).toBe(before.height);
	await scope.getByRole("button", { name: /^Empresas/ }).click();
	await expect(scope.getByRole("button", { name: /^Empresas/ })).toHaveAttribute("aria-pressed", "true");
	await settled(back);
	await back.click();
	await expect(slices).toHaveCount(6);
	await page.mouse.move(0, 0);
	// What is fixed inside goes on being marked from outside
	await expect(scope.locator("figure > div").first()).toContainText("Otros");
});

test("«Otros» changes little by little, without a jump at the end", async ({ page }) => {
	await page.emulateMedia({ reducedMotion: "no-preference" });
	await open(page, 1040);
	const ends = await page.locator("[data-case=others]").evaluate(async (scope) => {
		const group = [...scope.querySelectorAll("button")].find((b) => b.textContent?.startsWith("Otros"));
		// Where the first slice ends, as an angle from the top
		const angle = () => {
			const path = scope.querySelector("figure > div svg path") as SVGPathElement;
			const [, x = "0", y = "0"] =
				/A\S+ \S+ 0 \d 1 (\S+) (\S+?)L/.exec(path.getAttribute("d") ?? "") ?? [];
			return Math.atan2(Number(x) - 100, 100 - Number(y));
		};
		const seen = [angle()];
		group?.click();
		const until = performance.now() + 500;
		while (performance.now() < until) {
			await new Promise(requestAnimationFrame);
			const own = scope.querySelectorAll("figure > div svg path").length;
			// Once the first five have gone, the first one is another
			if (own < 5) break;
			seen.push(angle());
		}
		return seen;
	});
	expect(new Set(ends).size).toBeGreaterThan(4);
	for (const [i, v] of ends.entries()) if (i) expect(v).toBeLessThanOrEqual((ends[i - 1] ?? 0) + 0.001);
	expect(ends[ends.length - 1]).toBeLessThan(0.25);
});

test.describe("with a finger", () => {
	test.use({ hasTouch: true, viewport: { width: 390, height: 844 } });

	test("without a list, touching the grey opens it and touching outside goes back", async ({ page }) => {
		await page.goto("/visual/charts-test/");
		await hydrated(page.locator("astro-island"));
		const plot = page.getByRole("application", { name: "Reservas por zona, sin lista" });
		await plot.scrollIntoViewIfNeeded();
		const { x, y, width } = await boxOf(plot);
		const slices = plot.locator("svg path");
		await expect(slices).toHaveCount(6);
		await page.touchscreen.tap(x + width / 2 - width * 0.2, y + width / 2 - width * 0.345);
		await expect(plot).toContainText("Volver");
		// Back in the centre, and also from outside
		await page.touchscreen.tap(x + width / 2, y + width / 2);
		await expect(plot).toContainText("196");
	});
});
