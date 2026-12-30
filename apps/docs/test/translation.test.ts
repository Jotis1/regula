import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { parse } from "yaml";
import { area } from "../src/lib/standards";
import { areaInEnglish, areaTexts } from "../src/lib/standards-en";
import { stored, translatedCaptions, translatedPieces } from "../src/lib/translated-files";
import { fingerprint, outdated, problemsOf } from "../src/lib/translation";

const wrong = (es: string, en: string) => problemsOf({ id: "x", es, en }).join("\n");

describe("contenido en inglés (docs-site, «El inglés sigue al español»)", () => {
	const pieces = translatedPieces();

	it("ninguna traducción es de un texto que ya ha cambiado: se corrige y se pasa `bun run translated`", () => {
		expect(pieces.length).toBeGreaterThan(0);
		expect(outdated(pieces, stored())).toEqual([]);
	});

	it("no guarda la huella de una pieza que ya no existe", () => {
		expect(Object.keys(stored()).filter((id) => !pieces.some((p) => p.id === id))).toEqual([]);
	});

	it("todas pasan el repaso automático", () => {
		expect(pieces.flatMap(problemsOf)).toEqual([]);
	});

	it("las fichas traen en inglés los pies de sus ejemplos", () => {
		expect(translatedCaptions()).toEqual([]);
	});
});

describe("repaso automático", () => {
	it("la huella cambia con el texto, y no con los espacios ni los saltos de línea", () => {
		expect(fingerprint("Una  sola\nfrase")).toBe(fingerprint("Una sola frase"));
		expect(fingerprint("Una sola frase")).not.toBe(fingerprint("Una sola frase."));
	});

	it("da por buena una traducción con el mismo código, enlaces, cifras y bloques", () => {
		const es =
			"## Uso\n\nPon `loading={guardando}` a los 1.284 ([norma](/standards/ci/)).\n\n- Uno\n- Dos";
		const en = "## Use\n\nSet `loading={saving}` at 1,284 ([standard](/standards/ci/)).\n\n- One\n- Two";
		expect(wrong(es, en)).toBe("");
	});

	it.each([
		["código", "Usa `gap`.", "Use `gaps`.", /code missing: `gap`/],
		["enlaces", "Ve [aquí](/a/).", "Go [here](/b/).", /links missing: \/a\//],
		["cifras", "Mide 24 px.", "It is 42 px.", /figures missing: 24/],
		["bloques", "- Uno\n- Dos", "- One", /blocks are list 1 and in Spanish list 2/],
		["español", "Se cierra solo.", "It closes cuando it can.", /"cuando" is still in Spanish/],
		["rayas", "Uno, dos.", "One \u2014 two.", /a dash or a middle dot/],
	])("avisa si cambian: %s", (_, es, en, message) => {
		expect(wrong(es, en)).toMatch(message);
	});

	it("un ejemplo entre comillas puede seguir en español", () => {
		expect(wrong("Di «Guardar los cambios».", 'Say "Guardar los cambios".')).toBe("");
	});
});

describe("normas en inglés", () => {
	const read = (path: string) =>
		parse(readFileSync(join(import.meta.dirname, "../src/content", path), "utf8"));
	const es = area.parse(read("standards/language.yaml"));
	const texts = areaTexts.parse(read("en/standards/language.yaml"));

	it("solo cambian los textos: el nivel, a quién se aplica y el código son los de la norma en español", () => {
		const en = areaInEnglish(es, texts);
		expect(area.parse(en)).toEqual(en);
		expect(en.rules.map((r) => [r.id, r.level, r.appliesTo])).toEqual(
			es.rules.map((r) => [r.id, r.level, r.appliesTo]),
		);
		expect(en.rules[0]?.title).toBe("Code is in English");
		expect(en.rules[4]?.verification).toEqual(es.rules[4]?.verification);
	});

	it("falla si falta una norma, si sobra o si no tiene los mismos ejemplos", () => {
		const { "LNG-001": first, ...rest } = texts.rules;
		if (!first) throw new Error("LNG-001");
		expect(() => areaInEnglish(es, { ...texts, rules: rest })).toThrow("LNG-001: not in English");
		const extra = { ...texts.rules, "LNG-099": first };
		expect(() => areaInEnglish(es, { ...texts, rules: extra })).toThrow(
			"LNG-099: in English, and not in",
		);
		const fewer = { ...texts.rules, "LNG-001": { ...first, good: [] } };
		expect(() => areaInEnglish(es, { ...texts, rules: fewer })).toThrow("LNG-001: 0 good examples");
	});
});
