// What each language paints (`media-that-works`): K a key word, N a name, C a comment and S a string.
import { describe, expect, it } from "vitest";
import { colorCode } from "../src/internal/code-colors.js";

const KIND: Record<string, string> = {
	"text-utility-pink-600": "K",
	"text-utility-blue-600": "N",
	"text-utility-green-700": "C",
	"text-primary": "S",
};
const read = (code: string, language?: string) =>
	colorCode(code, language)
		.filter((p) => p.cls)
		.map((p) => `${KIND[p.cls as string]} ${p.text}`);

describe("colorCode", () => {
	it.each<[string, string, string[]]>([
		["tsx", "const a = f(1); // hola", ["K const", "N f", "C // hola"]],
		["tsx", "<p>It's</p>\nconst b = 'x';", ["N p", "S 's</p>", "K const", "S 'x'"]],
		["tsx", '<Button size="sm">Guardar</Button>', ["N Button", "N size", 'S "sm"', "N Button"]],
		["ts", 'fetch("https://a.b") // fin', ["N fetch", 'S "https://a.b"', "C // fin"]],
		["bash", "cd app && bun add x --dev # nota", ["N cd", "N bun", "C # nota"]],
		["bash", 'export A="1"\necho $A', ["K export", "N A", 'S "1"', "N echo", "N $A"]],
		["bash", "curl https://a.b/#c", ["N curl"]],
		["json", '{ "a": "b", "c": true }', ['N "a"', 'S "b"', 'N "c"', "K true"]],
		["css", ".btn { color: #fff; } /* x */", ["N btn", "N color", "C /* x */"]],
		["css", '@import "a";', ["K @import", 'S "a"']],
		["html", '<a href="/x">It\'s</a><!-- c -->', ["K a", "N href", 'S "/x"', "K a", "C <!-- c -->"]],
		["python", "def f(x): # n\n  return None", ["K def", "N f", "C # n", "K return", "K None"]],
		[
			"rust",
			"fn f<'a>(x: &'a str) -> char { println!(\"h\"); 'x' }",
			["K fn", "N f", "N 'a", "N 'a", "N println", 'S "h"', "S 'x'"],
		],
		["go", "func main() { fmt.Println(`a`) }", ["K func", "N main", "N Println", "S `a`"]],
		["sql", "SELECT id FROM t -- nota", ["K SELECT", "K FROM", "C -- nota"]],
		[
			"yaml",
			"name: build # n\non: true\nurl: https://a.b",
			["N name", "C # n", "N on", "K true", "N url"],
		],
	])("%s: %s", (language, code, painted) => {
		expect(read(code, language)).toEqual(painted);
	});

	it("a language it does not know has no colours", () => {
		expect(colorCode("const a", "cobol")).toEqual([{ text: "const a" }]);
		expect(colorCode("const a", "constructor")).toEqual([{ text: "const a" }]);
	});

	const LANGUAGES = [
		undefined,
		...["tsx", "bash", "json", "css", "html", "python", "rust", "go", "sql", "yaml"],
	];
	it.each(LANGUAGES)("%s: it loses no text, and what does not close does not block it", (language) => {
		for (const piece of [
			"/* ",
			"'\"`\\\n",
			"'\\",
			"<!-- ",
			'="',
			'"""',
			"a ",
			"a.",
			"  ",
			"$ {",
			"-",
			"a:",
		]) {
			const code = piece.repeat(100_000 / piece.length);
			const start = performance.now();
			const out = colorCode(code, language);
			expect(performance.now() - start, piece).toBeLessThan(2_000);
			expect(out.map((p) => p.text).join("") === code, piece).toBe(true);
		}
	});
});
