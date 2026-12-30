// Container (change add-app-building-components): 16px at the sides on a phone and, on a wide desktop, 1280px centered
// with 32px on each side. It is measured in the browser because jsdom does not apply the tokens or the media queries.
import { expect, test } from "./fixtures";

const box = async (page: import("@playwright/test").Page) =>
	page
		.locator(".mx-auto.max-w-\\(--container-max-width-desktop\\)")
		.first()
		.evaluate((el) => {
			const r = el.getBoundingClientRect();
			const s = getComputedStyle(el);
			return {
				width: r.width,
				left: r.left,
				right: innerWidth - r.right,
				padding: [s.paddingLeft, s.paddingRight],
			};
		});

test("en un móvil de 360px el contenido empieza a 16px del borde del contenedor", async ({ page }) => {
	await page.setViewportSize({ width: 360, height: 640 });
	await page.goto("/visual/container/");
	expect((await box(page)).padding).toEqual(["16px", "16px"]);
});

test("en un escritorio de 1600px mide 1280px, va centrado y lleva 32px a cada lado", async ({ page }) => {
	await page.setViewportSize({ width: 1600, height: 900 });
	await page.goto("/visual/container/");
	const b = await box(page);
	expect(b.width).toBe(1280);
	expect(Math.abs(b.left - b.right)).toBeLessThanOrEqual(1);
	expect(b.padding).toEqual(["32px", "32px"]);
});
