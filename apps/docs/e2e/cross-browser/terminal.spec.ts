// A console that writes itself, in the home: letter by letter, one line after another, and nothing around it moves.
import { expect, hydrated, test } from "../fixtures";

test("Terminal writes in order and keeps its height on every frame", async ({ page }) => {
	await page.goto("/");
	const demo = page.locator("[data-mcp]");
	await demo.scrollIntoViewIfNeeded();
	await hydrated(page.locator("astro-island", { has: demo }));
	await demo.getByRole("tab", { name: "Una norma" }).click();

	const { heights, shown } = await demo.evaluate(async (el) => {
		const heights = new Set<number>();
		const shown: number[] = [];
		const end = performance.now() + 4000;
		while (performance.now() < end) {
			await new Promise(requestAnimationFrame);
			heights.add(Math.round(el.getBoundingClientRect().height));
			// What can be read: the lines on screen, less the letters still to come
			const lines = [...el.querySelectorAll<HTMLElement>("[data-kind]:not(.opacity-0)")];
			shown.push(
				lines.reduce(
					(n, line) =>
						n +
						(line.textContent?.length ?? 0) -
						(line.querySelector(".opacity-0")?.textContent?.length ?? 0),
					0,
				),
			);
		}
		return { heights: [...heights], shown };
	});
	expect(heights).toHaveLength(1);
	// It only grows, and by letters: many steps, not one
	expect(shown.every((n, i) => i === 0 || n >= (shown[i - 1] ?? 0))).toBe(true);
	expect(new Set(shown).size).toBeGreaterThan(20);
	await expect(demo.getByText("Añade un botón para publicar")).toBeVisible();
});
