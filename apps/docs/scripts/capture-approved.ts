// Captures the example on the site of one or more components, in light and in dark, as the approved screenshot of the
// visual parity (design D4). It is run on Windows, like the browser job of the CI, over the site already built.
// Usage: bun run scripts/capture-approved.ts <Name…> [--out <folder>]   (or --all for the whole catalog)
// Without --out it writes to e2e/visual/approved/: that is what gets approved in the PR by reviewing the PNG in the
// diff.
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { chromium } from "@playwright/test";
import { APPROVED_DIR, approvedPath, VIEWPORT_WIDTH } from "../e2e/visual/compare.ts";
import { captureRecipe, RECIPES } from "../e2e/visual/recipes.ts";
import { COMPOSITIONS } from "../src/features/visual/compositions.ts";
import { CARD_HEIGHTS, slugOf } from "../src/features/visual/registry.ts";
import { catalogComponents } from "../src/lib/catalog.ts";
import { BASE, startPreview } from "./preview.ts";

const args = process.argv.slice(2);
const outIndex = args.indexOf("--out");
const outDir = outIndex >= 0 ? resolve(args[outIndex + 1] ?? "") : APPROVED_DIR;
const rest = args.filter((a, i) => a !== "--all" && (outIndex < 0 || (i !== outIndex && i !== outIndex + 1)));
// The catalog and the compositions (design D7): both have a /visual/ page and an approved screenshot
const catalog = [...catalogComponents(), ...COMPOSITIONS.map((c) => c.name), ...RECIPES];
const names = args.includes("--all") ? catalog : rest;

if (outIndex >= 0 && !args[outIndex + 1]) throw new Error("--out necesita una carpeta");
if (!names.length)
	throw new Error("Uso: bun run scripts/capture-approved.ts <Nombre…> [--out <carpeta>] | --all");
const unknown = names.filter((n) => !catalog.includes(n));
if (unknown.length) throw new Error(`No están en el catálogo: ${unknown.join(", ")}`);

const stopPreview = await startPreview();

mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch();
try {
	for (const name of names) {
		for (const theme of ["light", "dark"] as const) {
			if (RECIPES.includes(name)) {
				writeFileSync(
					approvedPath(name, theme, outDir),
					await captureRecipe(browser, BASE, name, theme),
				);
				continue;
			}
			const page = await browser.newPage({
				viewport: { width: VIEWPORT_WIDTH, height: CARD_HEIGHTS[name] ?? 300 },
				reducedMotion: "reduce",
			});
			await page.goto(`${BASE}/visual/${slugOf(name)}/${theme === "dark" ? "?theme=dark" : ""}`);
			await page.evaluate(() => document.fonts.ready);
			// The charts measure their width and set up their controls when they become active
			await page.waitForFunction(() => !document.querySelector("astro-island[ssr]"));
			await page.waitForTimeout(300);
			writeFileSync(
				approvedPath(name, theme, outDir),
				await page.screenshot({ animations: "disabled", caret: "hide", fullPage: true }),
			);
			await page.close();
		}
		console.log(`${name}: claro y oscuro`);
	}
} finally {
	await browser.close();
	stopPreview();
}
console.log(`${names.length} componentes → ${outDir}`);
