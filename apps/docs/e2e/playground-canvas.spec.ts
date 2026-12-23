// Every component is seen in its interactive example: its box has the width of the canvas, and nothing is cut.
import { readdirSync } from "node:fs";
import { expect, test } from "./fixtures";

const SLUGS = readdirSync("src/content/components").map((f) => f.replace(/\.mdx?$/, ""));
/** They scroll inside the canvas on purpose. */
const SCROLLS: Record<string, string> = {
	"channel-banner": "it is drawn at the fixed size of the image that Twitch asks for",
};
const PARTS = 6;

test.describe.configure({ mode: "parallel" });
for (let part = 0; part < PARTS; part++)
	test(`the examples have width and fit in the canvas (${part + 1}/${PARTS})`, async ({ page }) => {
		test.slow();
		await page.setViewportSize({ width: 1440, height: 1000 });
		const bad: string[] = [];
		for (const slug of SLUGS.filter((_, i) => i % PARTS === part)) {
			await page.goto(`/components/${slug}/`);
			const canvas = page.locator("[data-playground-preview]").first();
			if (!(await canvas.count())) continue;
			await canvas.scrollIntoViewIfNeeded();
			await expect.poll(() => canvas.evaluate((e) => window.islandReady(e))).toBe(true);
			const problem = await canvas.evaluate((e) => {
				const box = e.firstElementChild as HTMLElement;
				const css = getComputedStyle(e);
				const room =
					e.clientWidth - Number.parseFloat(css.paddingLeft) - Number.parseFloat(css.paddingRight);
				if (box.offsetWidth < room - 1) return `its box is ${box.offsetWidth} px wide, of ${room}`;
				const seen = [...box.children].some((c) => {
					const r = c.getBoundingClientRect();
					return r.width > 4 && r.height > 4;
				});
				if (!seen) return "it has no size";
				return e.scrollWidth > e.clientWidth
					? `it is ${e.scrollWidth - e.clientWidth} px too wide`
					: "";
			});
			if (problem && !(slug in SCROLLS)) bad.push(`${slug}: ${problem}`);
		}
		expect(bad).toEqual([]);
	});
