// Captures the Open Graph images (SEO-007) at 1200x630: the one of the site, from /visual/og/, into src/assets/og.png,
// and the one of the latest version with a name, from /visual/update/, into src/assets/og-<version>.png. Run it after
// changing those pages: `bun run build`, then `bun run scripts/capture-og.ts`. Starts
// `astro preview` on 4321 when none is running, and stops it at the end.
import { resolve } from "node:path";
import { chromium } from "@playwright/test";
import { BASE, startPreview } from "./preview.ts";

const ASSETS = resolve(import.meta.dirname, "../src/assets");

const stopPreview = await startPreview();

const browser = await chromium.launch();
try {
	const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
	for (const name of ["og", "update"]) {
		await page.goto(`${BASE}/visual/${name}/`);
		await page.evaluate(() => document.fonts.ready);
		const version = await page.locator("main").getAttribute("data-version");
		const path = resolve(ASSETS, version ? `og-${version}.png` : "og.png");
		await page.screenshot({ path, clip: { x: 0, y: 0, width: 1200, height: 630 } });
		console.log(`Saved ${path}`);
	}
} finally {
	await browser.close();
	stopPreview();
}
