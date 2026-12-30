// Each recipe opens with the screen it talks about: a drawing with a name, which adds no tab stops.
import { recipes } from "../src/nav";
import { expect, test } from "./fixtures";

for (const { label, href } of recipes.items)
	test(`the recipe «${label}» shows its screen before the text`, async ({ page }) => {
		await page.setViewportSize({ width: 390, height: 844 });
		await page.goto(href);
		const screen = page
			.locator("main")
			.getByRole("img", { name: /\S/ })
			.and(page.locator("[data-recipe-screen]"));
		await expect(screen).toBeVisible();
		const [top, text] = await Promise.all([
			screen.boundingBox(),
			page.locator("main article.prose").boundingBox(),
		]);
		expect((top?.y ?? 0) + (top?.height ?? 0)).toBeLessThanOrEqual(text?.y ?? 0);
		// What does not fit is cut inside the drawing, never the page
		expect(
			await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
		).toBeLessThanOrEqual(0);
		// `focus()` does nothing on what is inert
		const reached = await screen.evaluate(
			(el) =>
				[...el.querySelectorAll<HTMLElement>("a, button, input, textarea, [tabindex]")].filter(
					(c) => {
						c.focus();
						return document.activeElement === c;
					},
				).length,
		);
		expect(reached).toBe(0);
	});
