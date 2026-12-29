// Every component is seen in its interactive example: its box has the width of the canvas, and nothing is cut.
import { readdirSync } from "node:fs";
import { EXCEPTIONS, hydrations, lookAt, openPanels, type Problem, unexpected, visit } from "./battery";
import { expect, test } from "./fixtures";

const SLUGS = readdirSync("src/content/components").map((f) => f.replace(/\.mdx?$/, ""));
const PARTS = 6;

test.describe.configure({ mode: "parallel" });
for (let part = 0; part < PARTS; part++)
	test(`the examples have width and fit in the canvas (${part + 1}/${PARTS})`, {
		tag: "@chromium",
	}, async ({ page }) => {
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
			if (problem) bad.push(`${slug}: ${problem}`);
		}
		expect(bad).toEqual([]);
	});

// The battery: every component, with its examples, and every test page, with its difficult cases.
/** `og` is a picture, and `motion` has widths of its own to move from one to another. */
const PAGES = [
	...SLUGS,
	...readdirSync("src/pages/visual")
		.map((f) => f.replace(".astro", ""))
		.filter((f) => !/^(\[name\]|og|motion)$/.test(f)),
];
const GROUPS = 4;
const inGroups = (each: (names: string[], label: string) => void) => {
	for (let g = 0; g < GROUPS; g++)
		each(
			PAGES.filter((_, i) => i % GROUPS === g),
			`${g + 1}/${GROUPS}`,
		);
};

for (const width of [320, 390, 768, 1280])
	inGroups((names, label) =>
		test(`at ${width} px nothing goes out of its box, is covered or loses its shape (${label})`, async ({
			page,
		}) => {
			test.slow();
			const bad: string[] = [];
			for (const name of names) {
				await visit(page, name, width);
				bad.push(...unexpected(name, width, await lookAt(page)));
			}
			expect(bad).toEqual([]);
		}),
	);

for (const [width, height] of [
	[320, 568],
	[1040, 600],
] as const)
	inGroups((names, label) =>
		test(`at ${width} x ${height} px every panel fits and gives the focus back (${label})`, async ({
			page,
		}) => {
			test.slow();
			await page.emulateMedia({ reducedMotion: "reduce" });
			const bad: string[] = [];
			for (const name of names)
				bad.push(...unexpected(name, width, await openPanels(page, name, width, height)));
			expect(bad).toEqual([]);
		}),
	);

for (const width of [390, 1280])
	inGroups((names, label) =>
		test(`at ${width} px nothing jumps on hydrating or on choosing (${label})`, {
			tag: "@chromium",
		}, async ({ page }) => {
			test.slow();
			await page.emulateMedia({ reducedMotion: "reduce" });
			const found = await hydrations(page, names, width);
			expect(found.flatMap((h) => unexpected(h.name, width, h.problems))).toEqual([]);
		}),
	);

test("every exception is still needed", { tag: "@chromium" }, async ({ page }) => {
	test.slow();
	await page.emulateMedia({ reducedMotion: "reduce" });
	const spare: string[] = [];
	for (const e of EXCEPTIONS) {
		let found: Problem[];
		if (e.kind === "jump") found = (await hydrations(page, [e.page], e.width)).flatMap((h) => h.problems);
		else if (e.kind === "panel" || e.kind === "focus")
			found = await openPanels(page, e.page, e.width, e.width < 640 ? 568 : 600);
		else {
			await visit(page, e.page, e.width);
			found = await lookAt(page);
		}
		if (!found.some((p) => p.kind === e.kind && e.what.test(p.what)))
			spare.push(`${e.page} at ${e.width} px, ${e.kind} ${e.what}: take it out of EXCEPTIONS`);
	}
	expect(spare).toEqual([]);
});
