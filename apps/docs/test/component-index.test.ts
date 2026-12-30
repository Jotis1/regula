// The search of the component index (src/lib/component-index.ts): what is searched in each card and when it matches.
// It is tested with the real cards and catalogue, which is where the page takes the text of each card from.
import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { COMPONENT_KEYWORDS, catalogComponents, labelOf, slugOf } from "../src/lib/catalog";
import { countText, matches, queryWords, searchText } from "../src/lib/component-index";
import { COMPONENT_KEYWORDS_EN, components as en } from "../src/lib/i18n/en/components";
import { components as es } from "../src/lib/i18n/es/components";

const dir = fileURLToPath(new URL("../src/content/components/", import.meta.url));
const descriptions = new Map(
	readdirSync(dir)
		.filter((f) => f.endsWith(".md"))
		.map((f) => {
			const source = readFileSync(`${dir}${f}`, "utf8");
			return [f.replace(/\.md$/, ""), source.match(/^description:\s*"?(.*?)"?\s*$/m)?.[1] ?? ""];
		}),
);

/** The components that the search leaves with what was typed, as on the page. */
const search = (query: string) =>
	catalogComponents().filter((name) => {
		const slug = slugOf(name);
		const text = searchText(labelOf(name), slug, descriptions.get(slug) ?? "", COMPONENT_KEYWORDS[slug]);
		return matches(text, queryWords(query));
	});

describe("buscador del índice de componentes", () => {
	it("«fecha» deja DatePicker y CalendarView, aunque su nombre no la contenga", () => {
		expect(search("fecha")).toEqual(["DatePicker", "CalendarView"]);
	});

	it("«botonn» no deja ninguno", () => {
		expect(search("botonn")).toEqual([]);
	});

	it("sin nada escrito, o solo espacios, quedan todos", () => {
		expect(search("")).toHaveLength(catalogComponents().length);
		expect(search("   ")).toHaveLength(catalogComponents().length);
	});

	it("encuentra por el nombre como se lee y como se escribe en el código, sin tildes ni mayúsculas", () => {
		expect(search("date picker")).toContain("DatePicker");
		expect(search("DatePicker")).toEqual(["DatePicker"]);
		expect(search("GRAFICA").length).toBeGreaterThan(0);
	});

	it("encuentra por palabra clave: «tabla» deja Table y «boton», Button", () => {
		expect(search("tabla")).toContain("Table");
		expect(search("boton")).toContain("Button");
	});

	it("con varias palabras tienen que estar todas, en cualquier orden", () => {
		expect(search("rango fecha")).toEqual(["DatePicker"]);
		expect(search("fecha botonn")).toEqual([]);
	});

	it("lo que propone el campo y el estado vacío encuentra algo", () => {
		for (const q of ["fecha", "aviso", "tabla"]) expect(search(q).length, q).toBeGreaterThan(0);
	});

	it("en inglés, lo que propone el campo y el estado vacío encuentra algo sin mirar las descripciones", () => {
		for (const q of ["date", "notice", "table"])
			expect(
				catalogComponents().some((name) => {
					const slug = slugOf(name);
					const text = searchText(labelOf(name), slug, "", COMPONENT_KEYWORDS_EN[slug]);
					return matches(text, queryWords(q));
				}),
				q,
			).toBe(true);
	});

	it("toda palabra clave del catálogo es de un componente que existe", () => {
		const slugs = new Set(catalogComponents().map(slugOf));
		const keys = [COMPONENT_KEYWORDS, COMPONENT_KEYWORDS_EN].flatMap(Object.keys);
		expect(keys.filter((k) => !slugs.has(k))).toEqual([]);
	});

	it("el recuento dice cuántos quedan del total, o que no hay resultados", () => {
		expect(countText(2, 126, es.count)).toBe("2 de 126 componentes");
		expect(countText(0, 126, es.count)).toBe("Sin resultados");
		expect(countText(2, 126, en.count)).toBe("2 of 126 components");
	});
});
