// The language of the visitor: the notice and the redirect of the home have to agree on who reads Spanish.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { LANG_COOKIE, preferredLang } from "../src/lib/chosen-lang";

interface Condition {
	type: string;
	key: string;
	value?: string;
}
const { redirects } = JSON.parse(readFileSync(join(import.meta.dirname, "../vercel.json"), "utf8")) as {
	redirects: { source: string; has?: Condition[]; missing?: Condition[]; permanent: boolean }[];
};
const home = redirects.filter((r) => r.source === "/");
const goesToEnglish = (sent: Record<string, string>) => {
	const matches = ({ key, value }: Condition) =>
		sent[key] !== undefined && new RegExp(`^(?:${value ?? ".*"})$`).test(sent[key]);
	return home.some((r) => (r.has ?? []).every(matches) && !(r.missing ?? []).some(matches));
};

describe("el idioma al entrar por la portada", () => {
	const visit = (language: string, more = {}) =>
		goesToEnglish({ "sec-fetch-site": "none", "accept-language": language, ...more });

	it("el aviso y la redirección mandan a cada navegador al mismo idioma", () => {
		for (const language of [
			"es",
			"es-ES,es;q=0.9,en;q=0.8",
			"ca",
			"gl-ES",
			"eu",
			"en-GB,en;q=0.9",
			"fr,es;q=0.5",
			"est",
		])
			expect(visit(language), language).toBe(preferredLang(language.split(/[,;]/)[0] ?? "") === "en");
	});

	it("manda el idioma elegido", () => {
		expect(visit("en", { [LANG_COOKIE]: "es" })).toBe(false);
		expect(visit("es", { [LANG_COOKIE]: "en" })).toBe(true);
	});

	it("no redirige a quien no dice su idioma, ni al moverse por la web", () => {
		expect(goesToEnglish({ "sec-fetch-site": "none" })).toBe(false);
		expect(visit("*")).toBe(false);
		expect(goesToEnglish({ "accept-language": "en" })).toBe(false);
		expect(visit("en", { "sec-fetch-site": "same-origin" })).toBe(false);
		expect(visit("es", { "sec-fetch-site": "same-origin", [LANG_COOKIE]: "en" })).toBe(false);
	});

	it("la redirección es temporal", () => {
		expect(home.map((r) => r.permanent)).toEqual([false, false]);
	});
});
