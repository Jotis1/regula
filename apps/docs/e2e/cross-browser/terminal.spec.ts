// A console that writes itself, in the home: letter by letter, one line after another, and nothing around it moves.
import { expect, hydrated, test } from "../fixtures";

test("Terminal writes in order and keeps its height on every frame", async ({ page }) => {
	await page.goto("/");
	const demo = page.locator("[data-mcp]");
	await demo.scrollIntoViewIfNeeded();
	await hydrated(page.locator("astro-island", { has: demo }));
	await demo.getByRole("tab", { name: "Una norma" }).click();

	const { heights, shown, halves } = await demo.evaluate(async (el) => {
		const heights = new Set<number>();
		const shown: number[] = [];
		let halves = 0;
		const end = performance.now() + 4000;
		while (performance.now() < end) {
			await new Promise(requestAnimationFrame);
			heights.add(Math.round(el.getBoundingClientRect().height));
			// What can be read: the lines on screen, less the letters still to come
			const lines = [...el.querySelectorAll<HTMLElement>("[data-kind]:not(.opacity-0)")];
			// Lines with some of their letters on screen and others still to come
			halves += lines.filter((line) => {
				const left = line.querySelector(".opacity-0")?.textContent?.length ?? 0;
				return left > 0 && left < (line.textContent?.length ?? 0);
			}).length;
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
		return { heights: [...heights], shown, halves };
	});
	expect(heights).toHaveLength(1);
	// It only grows, and by letters. How many steps are seen depends on the machine, a half-written line does not
	expect(shown.every((n, i) => i === 0 || n >= (shown[i - 1] ?? 0))).toBe(true);
	expect(new Set(shown).size).toBeGreaterThan(3);
	expect(halves).toBeGreaterThan(0);
	await expect(demo.getByText("Añade un botón para publicar")).toBeVisible();
});
