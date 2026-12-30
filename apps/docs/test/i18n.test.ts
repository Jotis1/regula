import { describe, expect, it } from "vitest";
import { hrefIn, inEveryLang, langOf, pathOf } from "../src/i18n";

describe("direcciones en dos idiomas (docs-site, «La web en español y en inglés»)", () => {
	it("el idioma sale de la dirección, y solo de un `/en` entero", () => {
		expect(["/", "/components/", "/envio/", "/en-us/"].map(langOf)).toEqual(["es", "es", "es", "es"]);
		expect(["/en", "/en/", "/en/components/button/"].map(langOf)).toEqual(["en", "en", "en"]);
	});

	it("la misma página se llama igual en los dos idiomas", () => {
		expect(["/en", "/en/", "/en/icons/", "/icons/", "/envio/"].map(pathOf)).toEqual([
			"/",
			"/",
			"/icons/",
			"/icons/",
			"/envio/",
		]);
	});

	it("un enlace va a su idioma, y se quedan como están los de fuera, los archivos y las partes de la página", () => {
		expect(hrefIn("es", "/icons/")).toBe("/icons/");
		expect(hrefIn("en", "/")).toBe("/en/");
		expect(hrefIn("en", "/standards/states/#sta-003")).toBe("/en/standards/states/#sta-003");
		for (const href of ["#props", "https://iter.jotis.me/", "//cdn.dev/", "/tokens.json", "/en/icons/"])
			expect(hrefIn("en", href)).toBe(href);
	});

	it("cada página sale una vez por idioma, con sus datos", () => {
		expect(inEveryLang([{ params: { slug: "button" }, props: { n: 1 } }])).toEqual([
			{ params: { slug: "button", lang: undefined }, props: { n: 1 } },
			{ params: { slug: "button", lang: "en" }, props: { n: 1 } },
		]);
		expect(inEveryLang()).toHaveLength(2);
	});
});
