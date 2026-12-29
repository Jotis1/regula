// The picture at the top of the README: the real components of the home around its headline, in light and in dark.
// It has no version and no figures, so it does not get old with each release.
// Usage: bun run capture:readme   (`bun run build` before; without a preview running, it starts one and stops it)
import { statSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { chromium } from "@playwright/test";
import sharp from "sharp";
import { BASE, startPreview } from "./preview.ts";

const OUT = resolve(import.meta.dirname, "../../../.github/readme");

/** Puts the cards of the home in two rows, with the headline between them. Runs in the page. */
function compose() {
	const box = (css: string, ...children: Element[]) => {
		const div = document.createElement("div");
		div.style.cssText = css;
		div.append(...children);
		return div;
	};
	const card = (id: string, css = "") => {
		const tile = document.querySelector<HTMLElement>(`[data-tile="${id}"]`);
		if (!tile) throw new Error(`The home has no card «${id}»`);
		tile.style.cssText = `position:static;filter:none;opacity:1;${css}`;
		return tile;
	};
	const title = document.querySelector("h1");
	if (!title) throw new Error("The home has no headline");
	const text = document.createElement("p");
	text.textContent = "El sistema de diseño de la suite jotis.me";
	text.className = "m-0 mt-6 text-xl text-tertiary";
	const column = (width: number, ...children: Element[]) =>
		box(
			`display:flex;flex-direction:column;justify-content:space-between;gap:20px;width:${width}px`,
			...children,
		);
	const row = "display:flex;justify-content:space-between";
	const picture = box(
		"width:1280px;padding:48px;display:flex;flex-direction:column;gap:64px",
		box(
			`${row};align-items:center`,
			card("toggle", "width:280px"),
			card("tabs", "width:360px"),
			card("alert"),
			card("check", "width:220px"),
		),
		box("text-align:center", title, text),
		box(
			row,
			column(280, card("slider"), card("badge")),
			column(
				310,
				card("chart", "height:100%;display:flex;flex-direction:column;justify-content:center"),
			),
			column(256, card("icons"), card("button")),
			column(240, card("number"), card("input")),
		),
	);
	picture.dataset.picture = "";
	picture.className = "bg-primary";
	document.body.replaceChildren(picture);
}

const stopPreview = await startPreview();
const browser = await chromium.launch();
try {
	for (const theme of ["light", "dark"] as const) {
		const page = await browser.newPage({
			viewport: { width: 1280, height: 900 },
			deviceScaleFactor: 2,
			colorScheme: theme,
			reducedMotion: "reduce",
		});
		await page.goto(BASE);
		await page.locator("astro-island:not([ssr]) [data-home-stage]").waitFor();
		await page.evaluate(compose);
		await page.evaluate(() => document.fonts.ready);
		const file = `${OUT}/regula-${theme}.webp`;
		writeFileSync(
			file,
			await sharp(await page.locator("[data-picture]").screenshot())
				.webp({ quality: 90 })
				.toBuffer(),
		);
		console.log(`${file}: ${Math.round(statSync(file).size / 1024)} kB`);
		await page.close();
	}
} finally {
	await browser.close();
	stopPreview();
}
