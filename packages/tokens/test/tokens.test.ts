import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { type TokensFile, tokensCss, unshippedFonts } from "../scripts/generate.ts";

const tokens: TokensFile = JSON.parse(readFileSync(join(import.meta.dirname, "../src/tokens.json"), "utf8"));
const css = tokensCss(tokens);

function block(selector: string): Map<string, string> {
	const start = css.indexOf(`${selector} {`);
	const body = css.slice(start, css.indexOf("\n}", start));
	return new Map([...body.matchAll(/--([\w-]+): ([^;]+);/g)].map((m) => [m[1] as string, m[2] as string]));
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

	it("tiene un token por cada token de tokens.json, ni más ni menos", () => {
		const expected = [
			...tokens.color.tokens,
			...tokens.shadow.tokens,
			...tokens.spacing.tokens,
			...tokens.radius.tokens,
			...tokens.width.tokens,
			...tokens.blur.tokens,
		].map((t) => t.name);
		expect([...block(":root").keys()].sort()).toEqual([...expected].sort());
	});

	it("usa el valor claro por defecto y el oscuro dentro de .dark-mode", () => {
		const light = block(":root");
		const dark = block(".dark-mode");
		expect(light.get("text-primary")).toBe("#171717");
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
		expect(back.get("text-primary")).toBe("#171717");
		expect(back.get("bg-primary")).toBe("#ffffff");
	});

	it("deja el hueco del anillo de foco en #0A0A0A en oscuro", () => {
		expect(block(".dark-mode").get("focus-ring-shadow")).toBe("0 0 0 2px #0a0a0a, 0 0 0 4px #615fff");
	});
});
