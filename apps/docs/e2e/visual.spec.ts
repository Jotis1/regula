// Visual parity: the example of each component on the site against its approved screenshot (design D4). The 74 original
// ones were captured from the guide; those of a new component, or of one that changes its looks, are approved in its
// PR.
import { join } from "node:path";
import { COMPOSITIONS } from "../src/features/visual/compositions";
import { CARD_HEIGHTS, slugOf } from "../src/features/visual/registry";
import { catalogComponents } from "../src/lib/catalog";
import { expect, test } from "./fixtures";
import {
	compare,
	hasApproved,
	MAX_PIXELS,
	missingApproved,
	readApproved,
	VIEWPORT_WIDTH,
} from "./visual/compare";
import { captureRecipe, RECIPES } from "./visual/recipes";

// The catalog and the compositions (design D7)
const entries = [...catalogComponents(), ...COMPOSITIONS.map((c) => c.name)];
const results = join(import.meta.dirname, "../test-results/visual");
const themes = ["light", "dark"] as const;
const label = { light: "claro", dark: "oscuro" } as const;

test.describe("comparador visual (controles)", () => {
	test("hay captura aprobada en claro y en oscuro de cada componente del catálogo y cada composición", () => {
		expect(missingApproved([...entries, ...RECIPES])).toEqual([]);
	});

	test("si falta una captura, dice qué componente y qué tema", () => {
		const has = (name: string, theme: "light" | "dark") => !(name === "Button" && theme === "dark");
		expect(missingApproved(["Button", "Badge"], has)).toEqual(["Button (oscuro)"]);
	});

	test("detecta diferencias: claro frente a oscuro y tamaños distintos", () => {
		expect(
			compare(readApproved("Button", "light"), readApproved("Button", "dark")).pixels,
		).toBeGreaterThan(MAX_PIXELS);
		expect(compare(readApproved("Button", "light"), readApproved("Badge", "light")).sameSize).toBe(false);
	});
});

test.describe("paridad visual con las capturas aprobadas", () => {
	for (const name of entries) {
		for (const theme of themes) {
			test(`${name} (${label[theme]})`, async ({ page }) => {
				// biome-ignore lint/suspicious/noSkippedTests: conditional skip, only without an approved screenshot in that theme
				test.skip(!hasApproved(name, theme), `${name} no tiene captura aprobada en ${label[theme]}`);
				await page.setViewportSize({ width: VIEWPORT_WIDTH, height: CARD_HEIGHTS[name] ?? 300 });
				await page.emulateMedia({ reducedMotion: "reduce" });
				await page.goto(`/visual/${slugOf(name)}/${theme === "dark" ? "?theme=dark" : ""}`);
				await page.evaluate(() => document.fonts.ready);
				// The charts measure their width and set up their controls when they become active
				await page.waitForFunction(() =>
					window.islandReady(document.querySelector("astro-island > :not(template, script)")),
				);
				const shot = await page.screenshot({ animations: "disabled", caret: "hide", fullPage: true });
				const result = compare(shot, readApproved(name, theme), results, `${name}-${theme}`);
				expect(result.sameSize, "mismo tamaño que la captura aprobada").toBe(true);
				expect(result.pixels, `píxeles distintos (diff en ${result.diffPath})`).toBeLessThanOrEqual(
					MAX_PIXELS,
				);
			});
		}
	}

	for (const name of RECIPES)
		for (const theme of themes)
			test(`${name} (${label[theme]})`, async ({ browser, baseURL }) => {
				const shot = await captureRecipe(browser, baseURL ?? "", name, theme);
				const result = compare(shot, readApproved(name, theme), results, `${name}-${theme}`);
				expect(result.sameSize, "same size as the approved capture").toBe(true);
				expect(result.pixels, `different pixels (diff in ${result.diffPath})`).toBeLessThanOrEqual(
					MAX_PIXELS,
				);
			});
});
