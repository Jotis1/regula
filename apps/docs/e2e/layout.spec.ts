// Width of the site: the side navigation is outside the container of the guide (container-max-width-desktop, 1280) and
// the content and the footer measure 1280 at most, centered; the header takes the whole window.
import { expect, test } from "./fixtures";

const CONTAINER = 1280;

test.describe("ancho del contenedor", () => {
	test("a 1920 px, la barra lateral va al borde y el resto mide como mucho 1280", async ({ page }) => {
		await page.setViewportSize({ width: 1920, height: 1000 });
		await page.goto("/components/button/");
		const aside = await page.locator("aside").first().boundingBox();
		expect(aside?.x).toBe(0);
		const rect = (el: Element) => {
			const r = el.getBoundingClientRect();
			return { width: r.width, left: r.left, right: r.right };
		};
		// The header is the `fullWidth` HeaderNav of the package: it takes the whole window, with the brand aligned
		// with the sidebar
		const header = await page.locator("body > header").evaluate(rect);
		expect(header.width).toBe(1920);
		// The footer is the Footer of the package: its content also goes in a 1280 container
		const footerBox = await page.locator("body > footer div.mx-auto").first().evaluate(rect);
		const contentBox = await page.locator("[data-container]").first().evaluate(rect);
		const boxes = [contentBox, footerBox];
		for (const b of boxes) expect(b.width).toBeLessThanOrEqual(CONTAINER);
		// The content, centered in what the sidebar leaves; the footer, in the window
		const [content, footer] = boxes as [(typeof boxes)[0], (typeof boxes)[0]];
		expect(footer.width).toBe(CONTAINER);
		expect(content.left).toBeGreaterThanOrEqual(344); // to the right of the sidebar (344 px)
	});

	test("a 1280 px no hay desplazamiento horizontal", async ({ page }) => {
		await page.setViewportSize({ width: 1280, height: 900 });
		for (const url of ["/components/button/", "/components/", "/standards/color/"]) {
			await page.goto(url);
			const overflow = await page.evaluate(
				() => document.documentElement.scrollWidth - document.documentElement.clientWidth,
			);
			expect(overflow, url).toBeLessThanOrEqual(0);
		}
	});
});
