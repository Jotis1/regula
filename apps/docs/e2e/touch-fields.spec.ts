// ACC-009 and the component-library spec, «Texto de los campos en pantallas táctiles»: with a touch pointer, every
// field that is typed in measures at least 16 px, or iOS zooms in when it gets the focus. The height is the same as
// with a mouse.
import { readdirSync } from "node:fs";
import { join } from "node:path";
import type { Browser, Page } from "@playwright/test";
import { expect, test } from "./fixtures";

const FIELDS =
	'input:not([type="checkbox"], [type="radio"], [type="range"], [type="file"], [type="hidden"]), textarea, select, [contenteditable="true"]';

const names = (dir: string) =>
	readdirSync(join(import.meta.dirname, dir)).map((f) => f.replace(/\.(mdx?|astro)$/, ""));
const components = names("../src/content/components");

/** What is seen and can get the focus: the hidden `<select>` of `Select` does not zoom. */
const measure = (page: Page) =>
	page.locator(FIELDS).evaluateAll((els) =>
		els
			.filter(
				(el) =>
					el.getAttribute("tabindex") !== "-1" &&
					el.checkVisibility() &&
					el.getBoundingClientRect().width > 1,
			)
			.map((el) => ({
				size: Number.parseFloat(getComputedStyle(el).fontSize),
				height: Math.round((el.parentElement ?? el).getBoundingClientRect().height),
				html: el.outerHTML.slice(0, 160),
			})),
	);

const open = async (browser: Browser, touch: boolean) =>
	(
		await browser.newContext({ hasTouch: touch, isMobile: touch, viewport: { width: 360, height: 740 } })
	).newPage();

/** The height of each field without the touch class: the one it would have with a mouse on that same screen. */
const withoutTouchClass = (page: Page) =>
	page.evaluate(() => {
		for (const el of document.querySelectorAll('[class*="pointer-coarse:text-md"]'))
			el.classList.remove("pointer-coarse:text-md/5");
	});

test("con puntero táctil ningún campo baja de 16 px ni cambia de altura", async ({ browser, baseURL }) => {
	test.setTimeout(10 * 60_000);
	const page = await open(browser, true);
	const small: string[] = [];
	const taller: string[] = [];
	let fields = 0;
	for (const path of components.flatMap((c) => [`/components/${c}/`, `/visual/${c}/`])) {
		if (!(await page.goto(`${baseURL}${path}`))?.ok()) continue;
		const after = await measure(page);
		await withoutTouchClass(page);
		const before = await measure(page);
		fields += after.length;
		for (const [i, f] of after.entries()) {
			if (f.size < 16) small.push(`${path} ${f.size}px ${f.html}`);
			if (f.height !== before[i]?.height)
				taller.push(`${path} ${before[i]?.height}->${f.height} ${f.html}`);
		}
	}
	expect(fields).toBeGreaterThan(50);
	expect(small).toEqual([]);
	expect(taller).toEqual([]);
});

test("Input sm: 16 px con el dedo, 14 px con ratón", async ({ browser, baseURL }) => {
	for (const [isTouch, size] of [
		[true, 16],
		[false, 14],
	] as const) {
		const page = await open(browser, isTouch);
		await page.goto(`${baseURL}/visual/input/`);
		const field = page.getByPlaceholder("sm", { exact: true }).first();
		await expect(field).toHaveCSS("font-size", `${size}px`);
	}
});
