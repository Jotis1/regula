// StreamScene: nothing sits on top of anything. The title once lost its line height and the badge and the subtitle ran
// into it, with the same HTML order and no test to tell.
import { expect, test } from "./fixtures";

test("at real size, the badge, the title and the subtitle do not overlap", async ({ page }) => {
	await page.setViewportSize({ width: 1920, height: 1080 });
	await page.goto("/components/stream-scene/full/");
	const title = page.getByRole("heading", { name: "Vuelvo enseguida" });
	const { size, gaps } = await title.evaluate((el) => {
		const box = el.getBoundingClientRect();
		const before = el.previousElementSibling?.getBoundingClientRect();
		const after = el.nextElementSibling?.getBoundingClientRect();
		return {
			size: [box.height, Number.parseFloat(getComputedStyle(el).fontSize)],
			gaps: [box.top - (before?.bottom ?? 0), (after?.top ?? 0) - box.bottom],
		};
	});
	expect(size[0]).toBeGreaterThanOrEqual(size[1] as number);
	for (const gap of gaps) expect(gap).toBeGreaterThan(16);
});
