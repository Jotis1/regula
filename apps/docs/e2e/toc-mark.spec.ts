// Links as Tabs in static pages: a script moves `aria-current`, and the mark goes with it.
import { expect, test } from "./fixtures";

for (const [path, nav] of [
	["/standards/states/", "[data-toc]"],
	["/standards/color/", "[data-tokens-families]"],
] as const)
	test(`${path}: the mark is only on the current link, also after moving it`, async ({ page }) => {
		await page.addInitScript(() => {
			const { animate } = Element.prototype;
			Element.prototype.animate = function (...args) {
				document.documentElement.dataset.slides = JSON.stringify(args[0]);
				return animate.apply(this, args);
			};
		});
		await page.goto(path);
		const links = page.locator(`${nav}:visible a`);
		await links.nth(2).click();
		await expect(links.nth(2)).toHaveAttribute("aria-current", "location");
		await expect(links.locator("> span[aria-hidden]:visible")).toHaveCount(1);
		await expect(links.nth(2).locator("> span[aria-hidden]")).toBeVisible();
		// It slides there, as when React moves it
		await expect(page.locator("html")).toHaveAttribute("data-slides", /translate/);
	});
