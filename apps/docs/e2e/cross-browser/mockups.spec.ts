// The mockups in the three browsers: what goes inside shrinks with them, and nothing sticks out of a narrow screen.
import { expect, test } from "../fixtures";

for (const width of [320, 390, 1280])
	test(`at ${width} px, what a mockup has inside takes its whole width, and nothing sticks out`, async ({
		page,
	}) => {
		await page.setViewportSize({ width, height: 900 });
		await page.goto("/visual/mockups-test/");
		const fits = page.locator("[data-fits]");
		await expect(fits).toHaveCount(2);
		for (const mockup of await fits.all()) {
			const [content, screen] = await mockup.locator("[data-content]").evaluate((el) => {
				const gap = el.parentElement?.parentElement;
				return [el, gap].map((e) => e?.getBoundingClientRect().width ?? 0);
			});
			expect(screen).toBeGreaterThan(150);
			expect(Math.abs((content ?? 0) - (screen ?? 0))).toBeLessThan(0.5);
		}
		// Without a height of its own, `contentHeight` gives it: 1200 × 800 shrunk
		const ratio = await page.locator("[data-ratio] > div").boundingBox();
		expect(ratio?.height).toBeCloseTo((Math.min(ratio?.width ?? 0, 1200) * 800) / 1200, 0);
		expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
	});

test("the focus on something out of sight does not scroll the inside of a mockup", async ({ page }) => {
	await page.goto("/visual/mockups-test/");
	for (const mockup of await page.locator("[data-focus]").all()) {
		await mockup.getByRole("link").focus();
		await expect(mockup.getByRole("link")).toBeFocused();
		expect(
			await mockup.evaluate((el) =>
				[...el.querySelectorAll("*")].map((e) => e.scrollTop).filter(Boolean),
			),
		).toEqual([]);
	}
});

test("each theme shows its picture, and only one is read", async ({ page }) => {
	await page.goto("/visual/mockups-test/");
	const picture = page.getByRole("img", { name: "Panel de cuentas" });
	await expect(picture).toHaveCount(1);
	await expect(picture).toHaveClass(/dark:hidden/);
	await page.evaluate(() => document.documentElement.classList.add("dark-mode"));
	await expect(picture).toHaveCount(1);
	await expect(picture).toHaveClass(/dark:block/);
});

test("a screenshot in a browser takes the whole width with its proportions, and follows the theme", async ({
	page,
}) => {
	await page.goto("/visual/mockups-test/");
	const shown = (which: string) =>
		page.locator(`[data-screenshot="${which}"]`).evaluate((el) => {
			const image = [...el.querySelectorAll("img")].filter((i) => i.checkVisibility());
			const area = el.querySelector("section")?.getBoundingClientRect();
			const box = image[0]?.getBoundingClientRect();
			return {
				images: image.length,
				dark: image[0]?.src.includes("black"),
				fills: box?.width === area?.width,
				top: box?.top === area?.top,
				ratio: Math.round(((box?.width ?? 0) / (box?.height ?? 1)) * 100) / 100,
				height: Math.round(area?.height ?? 0),
				whole: Math.abs((area?.height ?? 0) - (box?.height ?? 0)) < 1,
			};
		});
	const same = { images: 1, fills: true, top: true, ratio: 1.6 };
	await expect.poll(() => shown("")).toMatchObject({ ...same, dark: false, whole: true });
	expect(await shown("120")).toMatchObject({ ...same, dark: false, height: 120, whole: false });
	expect(await shown("dark")).toMatchObject({ ...same, dark: true });
	await page.evaluate(() => document.documentElement.classList.add("dark-mode"));
	expect(await shown("")).toMatchObject({ ...same, dark: true });
});

test("in a narrow gap: the card in one line, the whole address and a caption that wraps", async ({
	page,
}) => {
	await page.goto("/visual/mockups-test/");
	const number = await page.getByText("•• 1234").boundingBox();
	const network = await page.getByText("Mastercard").boundingBox();
	expect(number?.height).toBeLessThan(30);
	expect((number?.x ?? 0) + (number?.width ?? 0)).toBeLessThanOrEqual(network?.x ?? 0);
	for (const text of ["jotis.me", /^contabilidad/]) {
		const cut = await page.getByText(text).evaluate((el) => el.scrollWidth - el.clientWidth);
		expect(cut).toBeLessThanOrEqual(0);
	}
});

test("on a 2560 px screen the pattern reaches the four edges", async ({ page }) => {
	await page.setViewportSize({ width: 2560, height: 900 });
	await page.goto("/visual/mockups-test/");
	const section = await page.locator("[data-pattern]").boundingBox();
	const drawing = await page.locator("[data-pattern] svg > rect").boundingBox();
	if (!section || !drawing) throw new Error("no pattern");
	expect(drawing.x).toBeLessThanOrEqual(section.x);
	expect(drawing.y).toBeLessThanOrEqual(section.y);
	expect(drawing.x + drawing.width).toBeGreaterThanOrEqual(section.x + section.width);
	expect(drawing.y + drawing.height).toBeGreaterThanOrEqual(section.y + section.height);
});
