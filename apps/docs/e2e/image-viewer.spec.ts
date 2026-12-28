// ImageViewer in a real browser: zoom, dragging and swiping need real sizes.
import { expect, test } from "./fixtures";

const show = async (page: import("@playwright/test").Page) => {
	await page.goto("/visual/image-viewer/");
	const button = page.getByRole("button", { name: "Abrir a pantalla completa" });
	await page.waitForFunction((el) => window.islandReady(el), await button.elementHandle());
	await button.click();
	// Not the one the preview keeps open in its box
	const viewer = page.locator("[role=dialog]:not(astro-island [role=dialog])");
	const image = viewer.getByRole("img", { name: "El puerto al amanecer" });
	await expect(image).toBeVisible();
	return { button, viewer, image };
};
const width = async (image: import("@playwright/test").Locator) => (await image.boundingBox())?.width ?? 0;

test("a click enlarges to the real size, dragging moves it and another click fits it again", async ({
	page,
}) => {
	const { image } = await show(page);
	const fitted = await width(image);
	await image.click();
	await expect.poll(() => width(image)).toBeCloseTo(1536, 0);
	const before = await image.boundingBox();
	await page.mouse.move(600, 350);
	await page.mouse.down();
	await page.mouse.move(500, 320, { steps: 5 });
	await page.mouse.up();
	await expect
		.poll(async () => Math.round(((await image.boundingBox())?.x ?? 0) - (before?.x ?? 0)))
		.toBe(-100);
	expect(await width(image)).toBeCloseTo(1536, 0);
	await image.click({ position: { x: 800, y: 500 } });
	await expect.poll(() => width(image)).toBeCloseTo(fitted, 0);
});

test("the keyboard goes through the images, closes and gives the focus back", async ({ page }) => {
	const { button, viewer } = await show(page);
	await page.keyboard.press("ArrowRight");
	await expect(viewer.getByRole("img", { name: "La sierra por la tarde" })).toBeVisible();
	await expect(viewer.getByText("2 de 3")).toBeVisible();
	await page.keyboard.press("Escape");
	await expect(viewer).toHaveCount(0);
	await expect(button).toBeFocused();
});

test("with reduced motion the zoom is immediate", async ({ page }) => {
	await page.emulateMedia({ reducedMotion: "reduce" });
	const { image } = await show(page);
	await image.click();
	expect(await width(image)).toBeCloseTo(1536, 0);
});

test.describe("with a finger", () => {
	test.use({ hasTouch: true, viewport: { width: 390, height: 844 } });

	test("a swipe goes to the next one and a pinch enlarges", async ({ page }) => {
		const { viewer } = await show(page);
		// The touches go by position: the layer has to be on top already
		await expect
			.poll(() => page.evaluate(() => !!document.elementFromPoint(300, 420)?.closest("[role=dialog]")))
			.toBe(true);
		const cdp = await page.context().newCDPSession(page);
		const touch = (type: string, ...points: [number, number][]) =>
			cdp.send("Input.dispatchTouchEvent", {
				type: type as "touchStart",
				touchPoints: points.map(([x, y], id) => ({ x, y, id })),
			});
		await touch("touchStart", [300, 420]);
		for (const x of [250, 180, 100]) await touch("touchMove", [x, 420]);
		await touch("touchEnd");
		const second = viewer.getByRole("img", { name: "La sierra por la tarde" });
		await expect(second).toBeVisible();
		const fitted = await width(second);
		await touch("touchStart", [175, 420], [215, 420]);
		for (const d of [40, 60, 80]) await touch("touchMove", [195 - d, 420], [195 + d, 420]);
		await touch("touchEnd");
		await expect.poll(() => width(second)).toBeGreaterThan(fitted * 1.5);
	});
});
