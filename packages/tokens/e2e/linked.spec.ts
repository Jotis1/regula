import { readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, type Page, test } from "@playwright/test";
import { compile } from "@tailwindcss/node";
import { type TokensFile, themeCss, tokensCss } from "../scripts/generate.ts";

const tokens: TokensFile = JSON.parse(readFileSync(join(import.meta.dirname, "../src/tokens.json"), "utf8"));
const CLASSES =
	"rounded-lg text-sm font-body shadow-lg backdrop-blur-lg max-w-paragraph p-4 bg-brand-solid text-primary";

/** What the piece ends up with, in an app whose own style sheet has `own` after Regula. */
async function painted(page: Page, own: string, theme = "") {
	const input = `@import "tailwindcss";\n${tokensCss(tokens)}\n${themeCss(tokens)}\n${own}`;
	const compiler = await compile(input, { base: import.meta.dirname, onDependency: () => {} });
	// The variables of a radius and of a shadow are also read by name, as the components do
	const css = compiler.build([
		...CLASSES.split(" "),
		"rounded-[var(--radius-lg)]",
		"shadow-[var(--shadow-lg)]",
	]);
	await page.setContent(
		`<!doctype html><html class="${theme}"><head><style>${css}</style></head><body><div id="x" class="${CLASSES}">a</div><div id="named" class="rounded-[var(--radius-lg)] shadow-[var(--shadow-lg)]">a</div></body></html>`,
	);
	return page.evaluate(() => {
		const x = getComputedStyle(document.querySelector("#x") as Element);
		const named = getComputedStyle(document.querySelector("#named") as Element);
		// The color as sRGB, whichever way it is written
		const srgb = (color: string) => {
			const canvas = document.createElement("canvas").getContext("2d") as CanvasRenderingContext2D;
			canvas.fillStyle = color;
			canvas.fillRect(0, 0, 1, 1);
			return [...canvas.getImageData(0, 0, 1, 1).data.slice(0, 3)];
		};
		return {
			radius: [x.borderRadius, named.borderRadius],
			size: x.fontSize,
			line: x.lineHeight,
			family: x.fontFamily.split(",")[0]?.replace(/"/g, ""),
			shadow: [x.boxShadow, named.boxShadow].map((v) =>
				v.split(/, (?=rgb)/).filter((s) => !s.startsWith("rgba(0, 0, 0, 0)")),
			),
			blur: x.backdropFilter,
			width: x.maxWidth,
			padding: x.padding,
			brand: srgb(x.backgroundColor),
			text: srgb(x.color),
		};
	});
}

test("with nothing changed, each class has the value of tokens.json", async ({ page }) => {
	const now = await painted(page, "");
	expect(now).toMatchObject({
		radius: ["10px", "10px"],
		size: "14px",
		line: "20px",
		family: "Geist",
		blur: "blur(16px)",
		width: "720px",
		padding: "16px",
		brand: [79, 57, 246],
		text: [24, 24, 27],
	});
	expect(now.shadow[0]).toHaveLength(3);
	expect(now.shadow[1]).toEqual(now.shadow[0]);
});

test("one variable in the app's `:root` changes every class that uses it", async ({ page }) => {
	const own = `:root { --radius-lg: 3px; --text-sm: 20px; --text-sm--line-height: 30px; --font-body: "Own"; --shadow-lg: 0 0 9px #f00;
		--blur-lg: 2px; --paragraph-max-width: 500px; --spacing: 0.2rem; --brand-600: var(--color-blue-600); --gray-900: #123456; }`;
	expect(await painted(page, own)).toEqual({
		radius: ["3px", "3px"],
		size: "20px",
		line: "30px",
		family: "Own",
		shadow: [["rgb(255, 0, 0) 0px 0px 9px 0px"], ["rgb(255, 0, 0) 0px 0px 9px 0px"]],
		blur: "blur(2px)",
		width: "500px",
		padding: "12.8px",
		brand: [21, 93, 252],
		text: [18, 52, 86],
	});
});

test("the two scales also reach the dark theme, and only one part of the page if it has its theme class", async ({
	page,
}) => {
	const own = ":root { --gray-50: #abcdef } #part { --brand-600: #010203 }";
	expect((await painted(page, own, "dark-mode")).text).toEqual([171, 205, 239]);
	await page.evaluate(() => {
		document.body.innerHTML =
			'<p class="bg-brand-solid">a</p><div id="part" class="dark-mode"><p class="bg-brand-solid">a</p></div>';
	});
	const backs = page.locator("p").evaluateAll((all) => all.map((p) => getComputedStyle(p).backgroundColor));
	expect(await backs).toEqual(["rgb(79, 57, 246)", "rgb(1, 2, 3)"]);
});
