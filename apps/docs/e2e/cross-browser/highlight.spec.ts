// Highlight, frame by frame: the last handle travels with the edge of the selection and the text does not move.
import type { Page } from "@playwright/test";
import { expect, hydrated, test } from "../fixtures";

const open = async (page: Page) => {
	await page.goto("/visual/motion/");
	await hydrated(page.locator("astro-island").first());
	await page.evaluate(() => document.fonts.ready);
};

test("the selection goes from the first letter to the last, with its handle at the edge", async ({
	page,
}) => {
	await open(page);
	const box = page.locator("[data-highlight]");
	const recording = box.evaluate(async (el) => {
		const [one, several] = [...el.querySelectorAll("mark")] as [HTMLElement, HTMLElement];
		const size = (mark: HTMLElement) => Number.parseFloat(getComputedStyle(mark).backgroundSize);
		const text = () =>
			[...el.querySelectorAll("p")].map((p) => p.getBoundingClientRect().height).join() +
			one.getBoundingClientRect().width;
		const seen: { size: number; gap: number; several: number; text: string }[] = [];
		const end = performance.now() + 1500;
		while (performance.now() < end) {
			await new Promise(requestAnimationFrame);
			const { left, width } = one.getBoundingClientRect();
			const bar = one.lastElementChild?.firstElementChild?.getBoundingClientRect();
			seen.push({
				size: size(one),
				gap: Math.abs((bar?.right ?? 0) - (left + (width * size(one)) / 100)),
				several: size(several),
				text: text(),
			});
		}
		return { seen, lines: several.getClientRects().length };
	});
	await page.getByRole("button", { name: "Marcar" }).click();
	const { seen, lines } = await recording;
	expect(lines).toBeGreaterThan(2);
	const moving = seen.filter((s) => s.size > 0 && s.size < 100);
	// One step in between is enough to tell it from a jump: a slow machine paints few
	expect(moving.length).toBeGreaterThan(0);
	expect(Math.max(...moving.map((s) => s.gap))).toBeLessThan(2);
	expect(seen.every((s, i) => i === 0 || s.several >= (seen[i - 1]?.several ?? 0))).toBe(true);
	expect(seen.at(-1)).toMatchObject({ size: 100, several: 100 });
	expect(new Set(seen.map((s) => s.text)).size).toBe(1);
});

test("on the way back the handles fade, and are not cut off", async ({ page }) => {
	await open(page);
	const button = page.getByRole("button", { name: "Marcar" });
	await button.click();
	await expect
		.poll(() =>
			page.locator("[data-highlight]").evaluate((el) => el.getAnimations({ subtree: true }).length),
		)
		.toBe(0);
	const recording = page
		.locator("[data-highlight] mark")
		.first()
		.evaluate(async (mark) => {
			const bars = [mark.firstElementChild, mark.lastElementChild].map(
				(e) => e?.firstElementChild as Element,
			);
			const seen: number[][] = [];
			const end = performance.now() + 1200;
			while (performance.now() < end) {
				await new Promise(requestAnimationFrame);
				seen.push(bars.map((bar) => Number(getComputedStyle(bar).opacity)));
			}
			return seen;
		});
	await button.click();
	const seen = await recording;
	for (const bar of [0, 1]) {
		const opacity = seen.map((s) => s[bar] ?? 0);
		expect(opacity.at(-1)).toBe(0);
		expect(opacity.filter((o) => o > 0 && o < 1).length).toBeGreaterThan(0);
		expect(opacity.every((o, i) => i === 0 || o <= (opacity[i - 1] ?? 1))).toBe(true);
	}
});

test("the handles stay with their words, and are not copied", async ({ page, browserName }) => {
	await open(page);
	await page.getByRole("button", { name: "Marcar" }).click();
	for (const width of [320, 250, 200, 170, 140]) {
		const apart = await page.locator("[data-highlight]").evaluate((el, w) => {
			(el as HTMLElement).style.width = `${w}px`;
			return [...el.querySelectorAll("mark")].filter((mark) => {
				const words = document.createRange();
				words.selectNodeContents(mark.childNodes[1] as Node);
				const lines = [...words.getClientRects()].filter((r) => r.width > 0);
				const top = (side: Element | null) =>
					side?.firstElementChild?.getBoundingClientRect().top ?? 0;
				return (
					Math.abs(top(mark.firstElementChild) - (lines[0]?.top ?? 0)) > 4 ||
					Math.abs(top(mark.lastElementChild) - (lines.at(-1)?.top ?? 0)) > 4
				);
			}).length;
		}, width);
		expect(apart, `${width} px, ${browserName}`).toBe(0);
	}
	const copied = await page
		.locator("[data-highlight] p")
		.first()
		.evaluate((p) => {
			getSelection()?.selectAllChildren(p);
			return getSelection()?.toString().trim();
		});
	expect(copied).toBe("Puedes cancelar cuando quieras.");
});

test("with reduced motion it is marked at once", async ({ page }) => {
	await page.emulateMedia({ reducedMotion: "reduce" });
	await open(page);
	await page.getByRole("button", { name: "Marcar" }).click();
	expect(
		await page
			.locator("[data-highlight] mark")
			.evaluateAll((all) => all.map((mark) => mark.getAnimations({ subtree: true }).length)),
	).toEqual([0, 0]);
	await expect(page.locator("[data-highlight] mark").first()).toHaveCSS("background-size", "100% 100%");
});

test("selected text and Highlight take the brand of the app", async ({ page }) => {
	await open(page);
	const colors = () =>
		page.evaluate(() => {
			const p = document.querySelector("[data-highlight] p") as HTMLElement;
			return [
				getComputedStyle(p, "::selection").backgroundColor,
				getComputedStyle(p.querySelector("mark") as HTMLElement).backgroundImage,
			];
		});
	const before = await colors();
	expect(before[1]).toContain(before[0]);
	await page.evaluate(() =>
		document.documentElement.style.setProperty("--utility-brand-200", "rgb(1, 200, 3)"),
	);
	expect(await colors()).toEqual(["rgb(1, 200, 3)", "linear-gradient(rgb(1, 200, 3), rgb(1, 200, 3))"]);
});
