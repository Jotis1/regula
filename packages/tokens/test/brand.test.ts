import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { brandCss } from "../dist/brand.js";
import { type ColorName, colors } from "../dist/index.js";

const REGULA = "#4f39f6";

/** The tokens of one block of the CSS. */
function block(css: string, selector: string): Map<string, string> {
	const body = css.slice(css.indexOf(`${selector} {`)).split("\n}")[0] ?? "";
	return new Map([...body.matchAll(/--([\w-]+): ([^;]+);/g)].map((m) => [m[1] as string, m[2] as string]));
}
const sheet = readFileSync(new URL("../dist/tokens.css", import.meta.url), "utf8");
/** The tokens of each theme that come from the brand, worked out with the variables `brandCss` gives. */
const themes = (css: string) => {
	const scale = block(css, ":root:root");
	const worked = (selector: string) =>
		new Map(
			[...block(sheet, selector)]
				.filter(([, value]) => value.includes("var(--brand-"))
				.map(([name, value]) => [
					name,
					value.replace(/var\(--(brand-\d+)\)/g, (_, step: string) => scale.get(step) ?? "missing"),
				]),
		);
	return { light: worked("\n:root"), dark: worked("\n.dark-mode") };
};

function luminance(hex: string): number {
	const [r, g, b] = [1, 3, 5]
		.map((i) => Number.parseInt(hex.slice(i, i + 2), 16) / 255)
		.map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)) as [number, number, number];
	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a: string, b: string): number {
	const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p) as [number, number];
	return (x + 0.05) / (y + 0.05);
}

const PAIRS: [front: ColorName, back: ColorName, theme: "light" | "dark", min: number][] = [
	["text-white", "bg-brand-solid", "light", 4.5],
	["text-white", "bg-brand-solid_hover", "light", 4.5],
	["text-brand-secondary", "bg-primary", "light", 4.5],
	["text-brand-tertiary", "bg-primary", "light", 4.5],
	["text-secondary_on-brand", "bg-brand-section", "light", 4.5],
	["text-tertiary_on-brand", "bg-brand-section", "light", 4.5],
	["utility-brand-700", "utility-brand-50", "light", 4.5],
	["focus-ring", "bg-primary", "light", 3],
	["utility-brand-700", "utility-brand-50", "dark", 4.5],
	["focus-ring", "bg-primary", "dark", 3],
	["border-brand", "bg-primary", "dark", 3],
	["fg-brand-primary", "bg-primary", "dark", 3],
];

describe("brandCss", () => {
	it.each([
		"#0057b8",
		"#e30613",
		"#009640",
		"#f7b500",
		"#ff6600",
		"#00b3e6",
		"#001f5b",
		"#7a7a7a",
		"#000000",
		"#ffffff",
	])("con %s se lee el texto y se ve el foco, en claro y en oscuro", (color) => {
		const css = themes(brandCss(color));
		const low = PAIRS.map(([front, back, theme, min]) => {
			const value = (name: ColorName) => css[theme].get(name) ?? colors[name][theme];
			return { pair: `${front} / ${back} (${theme})`, ratio: contrast(value(front), value(back)), min };
		}).filter(({ ratio, min }) => ratio < min);
		expect(low).toEqual([]);
	});

	it("deja el color del cliente en los botones, también escrito corto, y no toca el índigo", () => {
		const { light } = themes(brandCss("#0057B8"));
		expect(light.get("bg-brand-solid")).toBe("#0057b8");
		expect(themes(brandCss("#05b")).light.get("bg-brand-solid")).toBe("#0055bb");
		expect(light.get("focus-ring-shadow")).toMatch(/^0 0 0 2px #ffffff, 0 0 0 4px #(?!615fff)/);
		expect([...light.keys()].filter((name) => name.includes("indigo"))).toEqual([]);
	});

	it("con el índigo de Regula sale la escala de Regula", () => {
		const { light } = themes(brandCss(REGULA));
		for (const [name, value] of light) {
			if (name.endsWith("-shadow")) continue;
			expect(contrast(value, colors[name as ColorName].light), name).toBeLessThan(1.03);
		}
	});

	it("gives the eleven variables and nothing else", () => {
		const css = brandCss("#0057b8");
		expect([...block(css, ":root:root").keys()]).toEqual(
			[50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map((step) => `brand-${step}`),
		);
		expect(css.match(/\{/g)).toHaveLength(1);
	});

	it("no admite nada que no sea un color hexadecimal", () => {
		for (const bad of ["red; } body { display: none", "#12345", "#0057b8;", "</style>", ""])
			expect(() => brandCss(bad)).toThrow("#rrggbb");
	});
});
