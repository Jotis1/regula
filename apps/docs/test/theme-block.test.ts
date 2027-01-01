// The block the install guide gives: pasting it as it is changes nothing.
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { describe, expect, it } from "vitest";
import { contrast } from "../src/lib/contrast";
import { colorBlock, themeBlock } from "../src/lib/theme-block";

const require = createRequire(import.meta.url);
const read = (id: string) => readFileSync(require.resolve(id), "utf8");
const vars = (css: string) =>
	new Map([...css.matchAll(/^\s*--([\w-]+): ([^;]+);/gm)].map((m) => [m[1] as string, m[2] as string]));

const block = vars(themeBlock());
const palette = vars(read("tailwindcss/theme.css"));
const own = new Map([
	...vars(read("@jotis-me/tokens/theme.css").split("\n@theme {")[1] ?? ""),
	...vars(read("@jotis-me/tokens/tokens.css").split("\n.dark-mode {")[0] ?? ""),
]);

/** `oklch(51.1% 0.262 276.966)` in hex (https://bottosson.github.io/posts/oklab/). */
function hexOf(color: string): string {
	const [l = 0, c = 0, h = 0] = (color.match(/[\d.]+/g) ?? []).map(Number);
	const [L, H] = [l / 100, (h * Math.PI) / 180];
	const [a, b] = [c * Math.cos(H), c * Math.sin(H)];
	const x = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
	const y = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
	const z = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
	return `#${[
		4.0767416621 * x - 3.3077115913 * y + 0.2309699292 * z,
		-1.2684380046 * x + 2.6097574011 * y - 0.3413193965 * z,
		-0.0041960863 * x - 0.7034186147 * y + 1.707614701 * z,
	]
		.map((v) => Math.min(1, Math.max(0, v)))
		.map((v) => Math.round(255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055)))
		.map((v) => v.toString(16).padStart(2, "0"))
		.join("")}`;
}
const tone = (family: string, step: number) => hexOf(palette.get(`color-${family}-${step}`) ?? "");
const channels = (hex: string) => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));

describe("the theme block", () => {
	it("has every base value, with the one the package has", () => {
		// None is missing: what the theme declares on its own, both scales, the radii, the shadows, the space and the widths
		const base = [...own.keys()].filter(
			(name) =>
				/^(brand-|gray-|radius-|shadow-|font-|blur-)/.test(name) ||
				/^text-(xs|sm|md|lg|xl|display|code)(-|$)/.test(name) ||
				["container-max-width-desktop", "paragraph-max-width"].includes(name),
		);
		expect([...block.keys()].sort()).toEqual(
			[...base.filter((name) => name !== "font-sans"), "spacing"].sort(),
		);
		for (const [name, value] of block) {
			const color = /^var\(--(color-[\w-]+)\)$/.exec(value)?.[1];
			if (name === "spacing") expect(value).toBe(palette.get("spacing"));
			else if (!color) expect(value, name).toBe(own.get(name));
			else {
				const [mine, theirs] = [own.get(name), hexOf(palette.get(color) ?? "")].map((v) =>
					channels(v ?? ""),
				);
				// The package has them rounded to hex: one step of 255 apart is the same color
				for (const i of [0, 1, 2])
					expect(
						Math.abs((mine?.[i] ?? 999) - (theirs?.[i] ?? 0)),
						`${name}: ${color}`,
					).toBeLessThanOrEqual(1);
			}
		}
	});

	it("says the same in both languages, and the colors are the same as in the brand guide", () => {
		expect([...vars(themeBlock("en"))]).toEqual([...block]);
		expect([...vars(colorBlock())]).toEqual([...block].slice(0, 22));
	});
});

describe("the colors of Tailwind as a brand", () => {
	const READS = ["red", "blue", "indigo", "violet", "purple", "fuchsia", "pink", "rose"];
	const LIGHT = ["orange", "amber", "yellow", "lime", "green", "emerald", "teal", "cyan", "sky"];

	it.each(READS)("white text can be read on %s-600", (family) => {
		expect(contrast(tone(family, 600), "#ffffff")).toBeGreaterThanOrEqual(4.5);
	});

	it.each(LIGHT)(
		"%s goes one step up: white cannot be read on its 600, and it can on its 700",
		(family) => {
			expect(contrast(tone(family, 600), "#ffffff")).toBeLessThan(4.5);
			expect(contrast(tone(family, 700), "#ffffff")).toBeGreaterThanOrEqual(4.5);
		},
	);
});
