// Captures the Open Graph image of the site (SEO-007) from its page, /visual/og/, into src/assets/og.png, at
// 1200x630. Run it after changing that page: `bun run build`, then `bun run scripts/capture-og.ts`. Starts
// `astro preview` on 4321 when none is running, and stops it at the end.
import { resolve } from "node:path";
import { chromium } from "@playwright/test";
import { BASE, startPreview } from "./preview.ts";

const OUT = resolve(import.meta.dirname, "../src/assets/og.png");

const stopPreview = await startPreview();

const browser = await chromium.launch();
try {
	const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
	await page.goto(`${BASE}/visual/og/`);
	await page.evaluate(() => document.fonts.ready);
	await page.screenshot({ path: OUT, clip: { x: 0, y: 0, width: 1200, height: 630 } });
	console.log(`Saved ${OUT}`);
} finally {
	await browser.close();
	stopPreview();
}
