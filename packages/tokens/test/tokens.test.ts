import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { baseColors, type TokensFile, tokensCss, unshippedFonts } from "../scripts/generate.ts";

const tokens: TokensFile = JSON.parse(readFileSync(join(import.meta.dirname, "../src/tokens.json"), "utf8"));
const css = tokensCss(tokens);
const base = new Map(baseColors(tokens).map((t) => [t.name, t.value]));

function block(selector: string): Map<string, string> {
	const start = css.indexOf(`${selector} {`);
	const body = css.slice(start, css.indexOf("\n}", start));
	return new Map(
		[...body.matchAll(/--([\w-]+): ([^;]+);/g)].map((m) => [
			m[1] as string,
			// As the browser works it out
			(m[2] as string).replace(/var\(--([\w-]+)\)/g, (_, name: string) => base.get(name) ?? "missing"),
		]),
	);
}

describe("type.fonts", () => {
	it("da los ficheros que tokens.json nombra y el paquete no publica", () => {
		const font = { family: "Geist", weight: "100 900", style: "normal" };
		const named = {
			type: {
				fonts: [
					{ ...font, file: "fonts/a.woff2" },
					{ ...font, file: "fonts/b.woff2" },
				],
			},
		};
		expect(unshippedFonts(named as TokensFile, [{ ...font, file: "a.woff2" }])).toEqual([
			"fonts/b.woff2",
		]);
	});
});

describe("tokens.css", () => {
	it("coincide con el snapshot", () => {
		expect(css).toMatchSnapshot();
	});

	it("tiene las dos escalas de base y un token por cada token de tokens.json, ni más ni menos", () => {
		const expected = [
			...baseColors(tokens),
			...tokens.color.tokens,
			...tokens.shadow.tokens,
			...tokens.spacing.tokens,
			...tokens.radius.tokens,
			...tokens.width.tokens,
			...tokens.blur.tokens,
		].map((t) => t.name);
		expect([...block(":root").keys()].sort()).toEqual([...expected].sort());
	});

	it("takes every tone of the brand and of the gray from its variable, except the indigo of a label", () => {
		for (const [name, value] of base) {
			const written = [...css.matchAll(/--([\w-]+): ([^;]+);/g)].filter(
				(m) => m[2]?.includes(value) && !/[\da-f]/.test(m[2].split(value)[1]?.[0] ?? ""),
			);
			expect(
				written.map((m) => m[1]).filter((n) => n !== name && !n?.startsWith("utility-indigo-")),
			).toEqual([]);
		}
		expect(css).toContain("--bg-brand-solid: var(--brand-600);");
		expect(css).toContain("--utility-indigo-600: #4f39f6;");
	});

	it("usa el valor claro por defecto y el oscuro dentro de .dark-mode", () => {
		const light = block(":root");
		const dark = block(".dark-mode");
		expect(light.get("text-primary")).toBe("#18181b");
		expect(dark.get("text-primary")).toBe("#fafafa");
		expect(light.get("bg-primary")).toBe("#ffffff");
		for (const t of tokens.color.tokens) {
			expect(light.get(t.name)).toBe(t.value.light);
			expect(dark.get(t.name) ?? t.value.light).toBe(t.value.dark);
		}
	});

	it("devuelve a su valor claro, dentro de .light-mode, cada token que cambia entre temas", () => {
		const light = block(":root");
		const dark = block(".dark-mode");
		const back = block(".light-mode");
		expect(css).toContain(".light-mode {\n\tcolor-scheme: light;");
		expect(css.indexOf(".light-mode {")).toBeGreaterThan(css.indexOf(".dark-mode {"));
		expect([...back.keys()].sort()).toEqual([...dark.keys()].sort());
		for (const [name, value] of back) expect(value).toBe(light.get(name));
		expect(back.get("text-primary")).toBe("#18181b");
		expect(back.get("bg-primary")).toBe("#ffffff");
	});

	it("deja el hueco del anillo de foco en #09090B en oscuro", () => {
		expect(block(".dark-mode").get("focus-ring-shadow")).toBe("0 0 0 2px #09090b, 0 0 0 4px #615fff");
	});
});
