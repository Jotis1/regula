import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

// All the built pages of the site (without the ones for visual comparison or for the captures of the cards, which
// cannot be navigated to)
const dist = join(import.meta.dirname, "../dist");
function pages(dir: string): string[] {
	return readdirSync(dir).flatMap((f) => {
		const p = join(dir, f);
		if (statSync(p).isDirectory())
			return f === "visual" || f === "showcase" || f === "_astro" ? [] : pages(p);
		// Redirect stubs (the old Spanish routes) are not pages: the browser leaves them while axe runs
		if (f === "index.html" && readFileSync(p, "utf8").includes('http-equiv="refresh"')) return [];
		return f === "index.html" ? [`/${relative(dist, dir).split(sep).join("/")}/`.replace("//", "/")] : [];
	});
}

// Contrast exceptions that the guide documents (GUIA.md, «Contraste»): `text-success-primary` (3.2:1) and
// `text-warning-primary` (2.9:1) on white are valid next to an icon. They are only forgiven if the text has its icon.
const ICON_EXCEPTIONS = [".text-success-primary", ".text-warning-primary"];
// The home paints a button in the color that the visitor picks, to show when its text cannot be read and which color
// Regula uses instead. Only that sample, hidden from screen readers, may fail.
const CONTRAST_SAMPLE = "[data-contrast-sample][aria-hidden=true]";
async function documentedContrastException(page: Page, rule: string, target: string): Promise<boolean> {
	if (rule !== "color-contrast") return false;
	return page
		.locator(target)
		.evaluate(
			(el, [sample, ...classes]) =>
				el.matches(sample as string) ||
				(classes.some((c) => el.matches(c)) && !!el.querySelector("svg")),
			[CONTRAST_SAMPLE, ...ICON_EXCEPTIONS],
		);
}

// SEC-012: the browser reports everything that the CSP blocks with `securitypolicyviolation`. It is recorded from
// before the page loads, to also see what it blocks while painting it.
type CspWindow = { __cspViolations?: string[] };
test.beforeEach(async ({ page }) => {
	await page.addInitScript(() => {
		const w = window as unknown as CspWindow;
		w.__cspViolations = [];
		document.addEventListener("securitypolicyviolation", (e) =>
			w.__cspViolations?.push(`${e.effectiveDirective} ${e.blockedURI || "(inline)"}`),
		);
	});
});
const cspViolations = (page: Page) =>
	page.evaluate(() => (window as unknown as CspWindow).__cspViolations ?? []);

/** The islands in view hydrate as soon as the page loads: if axe runs at the same time, it sees the DOM half changed
 * (React Aria ids and labels that are not there yet). The ones out of view keep their server HTML. */
const islandsReady = (page: Page) =>
	page.waitForFunction(() =>
		// `astro-island` is `display: contents` (its box measures 0): the box of its children is checked
		[...document.querySelectorAll("astro-island[ssr]")].every((island) =>
			[...island.children].every((child) => {
				const r = child.getBoundingClientRect();
				return r.height === 0 || r.top > innerHeight || r.bottom < 0;
			}),
		),
	);

for (const path of pages(dist)) {
	for (const dark of [false, true]) {
		test(`${path} sin fallos de accesibilidad serios (${dark ? "oscuro" : "claro"})`, async ({
			page,
		}) => {
			await page.emulateMedia({ colorScheme: dark ? "dark" : "light" });
			await page.goto(path);
			await expect(page.locator("html")).toHaveClass(dark ? /dark-mode/ : /^(?!.*dark-mode)/);
			await islandsReady(page);
			const result = await new AxeBuilder({ page }).analyze();
			for (const v of result.violations) {
				const keep = [];
				for (const n of v.nodes)
					if (!(await documentedContrastException(page, v.id, n.target.join(" ")))) keep.push(n);
				v.nodes = keep;
			}
			const serious = result.violations
				.filter((v) => v.nodes.length && (v.impact === "serious" || v.impact === "critical"))
				.map(
					(v) =>
						`${v.id}: ${v.nodes
							.slice(0, 3)
							.map((n) => n.target.join(" "))
							.join(", ")}`,
				);
			expect(serious).toEqual([]);
			// SEC-012: the Astro CSP goes in a <meta> of each page, and it does not block anything that the page uses
			await expect(page.locator('meta[http-equiv="content-security-policy" i]')).toHaveCount(1);
			expect(await cspViolations(page)).toEqual([]);
			if (dark) return;
			// At 390px there are boxes that scroll horizontally (tables, wide examples) that fit on desktop: each one
			// has to be focusable so that the keyboard can scroll it. Only this rule, which is the one that depends on
			// the width, and without loading the page again.
			await page.setViewportSize({ width: 390, height: 844 });
			await islandsReady(page);
			const narrow = await new AxeBuilder({ page })
				.withRules(["scrollable-region-focusable"])
				.analyze();
			expect(
				narrow.violations.flatMap((v) => v.nodes.map((n) => n.target.join(" "))),
				"a 390px, lo que se desplaza se puede enfocar",
			).toEqual([]);
		});
	}
}
