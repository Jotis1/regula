import { describe, expect, it } from "vitest";
import { fill, hrefIn, inEveryLang, langOf, pathOf } from "../src/lib/i18n";
import { textsOf } from "../src/lib/i18n/texts";
import { menuItems, nav } from "../src/nav";
import { sidebarTree } from "../src/side-nav";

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

describe("navegación en los dos idiomas", () => {
	const linksOf = (items: readonly { href?: string; label?: unknown; children?: unknown }[]): string[] =>
		items.flatMap((i) => [
			`${i.href ?? ""} ${i.label}`,
			...linksOf((i.children as { href?: string; label?: unknown }[]) ?? []),
		]);

	it("en inglés, cada enlace del lateral lleva a /en/, y no queda ningún nombre en español", () => {
		const spanish = new Set(
			linksOf(["/", "/components/", "/icons/", "/standards/"].flatMap((p) => sidebarTree(p).items)),
		);
		for (const path of ["/", "/components/", "/icons/", "/standards/"]) {
			const links = linksOf(sidebarTree(path, "en").items);
			for (const link of links) expect(link).toMatch(/^( |\/en\/)/);
			for (const link of links.filter((l) => l.startsWith(" ")))
				expect(link === " Stream" || !spanish.has(link), link).toBe(true);
		}
	});

	it("cada página con nombre propio está en el catálogo, y al revés", () => {
		const pages = [...nav.flatMap((s) => s.items.map((i) => i.href)), "/components/"];
		expect(pages.sort()).toEqual(Object.keys(textsOf("es").nav.pages).sort());
	});

	it("el menú del móvil marca la misma página en los dos idiomas", () => {
		const current = (lang: "es" | "en") =>
			linksOf(menuItems("/icons/flags/", lang, textsOf(lang).nav)).filter((l) => l.includes("flags"));
		expect(current("es")).toEqual(["/icons/flags/ Banderas"]);
		expect(current("en")).toEqual(["/en/icons/flags/ Flags"]);
	});
});

describe("fill", () => {
	it("rellena los huecos y deja a la vista el que no tiene valor", () => {
		expect(fill("{n} de {total}", { n: 0, total: 3 })).toBe("0 de 3");
		expect(fill("{n} de {total}", { n: 1 })).toBe("1 de {total}");
	});
});
