import { describe, expect, it } from "vitest";
import {
	byMajor,
	changeBlocks,
	changeHtml,
	isBreaking,
	lastWithNews,
	mergeChangelogs,
	npmUrl,
	parseChangelog,
	withoutMark,
} from "../src/lib/changelog";
import { changesJson } from "../src/lib/changes-json";

describe("one page per major version", () => {
	const pages = (...list: string[]) =>
		byMajor(list.map((version) => ({ version, pkgs: [], entries: [] }))).map((m) => [
			m.path,
			m.versions.map((v) => v.version),
		]);

	it("with a single major version, everything stays in /changelog/", () => {
		expect(pages("0.21.0", "0.20.0")).toEqual([["/changelog/", ["0.21.0", "0.20.0"]]]);
	});

	it("a beta goes with its major version, and the older ones move to their own page", () => {
		expect(pages("1.0.0-beta.1", "0.30.0", "0.4.0")).toEqual([
			["/changelog/", ["1.0.0-beta.1"]],
			["/changelog/0.x/", ["0.30.0", "0.4.0"]],
		]);
	});

	it("the JSON sends each version to its page", () => {
		const versions = ["1.0.0", "0.30.0"].map((version) => ({ version, pkgs: [], entries: [] }));
		expect(changesJson(versions, "1.0.0", "https://regula.test").versions.map((v) => v.url)).toEqual([
			"https://regula.test/changelog/#v1.0.0",
			"https://regula.test/changelog/0.x/#v0.30.0",
		]);
	});
});

describe("the date of a version and the one the home announces", () => {
	const changelog = (dated: boolean) => `# @jotis-me/react

## 0.22.1
${dated ? "\n2027-01-07\n" : ""}
### Patch Changes

- abc1234: A fix.

## 0.22.0
${dated ? "\n2027-01-05\n" : ""}
### Minor Changes

- def5678: Something new.
`;

	it("the date is read apart from the entries, which stay the same", () => {
		const [dated, plain] = [true, false].map((d) => mergeChangelogs([changelog(d)]));
		expect(dated?.map((v) => v.date)).toEqual(["2027-01-07", "2027-01-05"]);
		expect(plain?.map((v) => v.date)).toEqual([undefined, undefined]);
		expect(dated?.map((v) => v.entries)).toEqual(plain?.map((v) => v.entries));
	});

	it("the same note in two packages is one, with its highest level", () => {
		const of = (pkg: string, level: string) =>
			`# ${pkg}\n\n## 1.0.0-beta.1\n\n### ${level} Changes\n\n- 1a2b3c4: **Cambio que rompe:** otro.\n`;
		const [version] = mergeChangelogs([of("react", "Minor"), of("tokens", "Major")]);
		expect(version?.entries).toEqual([
			{ pkgs: ["react", "tokens"], kind: "major", text: "**Cambio que rompe:** otro." },
		]);
	});

	it("a later version with only fixes does not take the place of the one with news", () => {
		expect(lastWithNews(mergeChangelogs([changelog(true)]))?.version).toBe("0.22.0");
	});
});

// Sample CHANGELOG in the Changesets format
const react = `# @jotis-me/react

## 0.2.0

### Minor Changes

- 1a2b3c4: Añade \`AppIcon\` de Regula.

  Segundo párrafo de la entrada.

### Patch Changes

- 9f8e7d6: Arregla el foco de \`Checkbox\`.
- Updated dependencies [1a2b3c4]
  - @jotis-me/tokens@0.2.0

## 0.1.0

### Minor Changes

- 0a0a0a0: Primera versión pública.
`;
const tokens = `# @jotis-me/tokens

## 0.2.0

### Minor Changes

- 1a2b3c4: Añade \`AppIcon\` de Regula.

  Segundo párrafo de la entrada.

## 0.1.0

### Minor Changes

- 0a0a0a0: Primera versión pública.
`;

describe("historial de cambios desde los CHANGELOG de los paquetes", () => {
	it("lee la versión, el tipo y el texto de cada entrada, sin el hash", () => {
		const { pkg, versions } = parseChangelog(react);
		expect(pkg).toBe("@jotis-me/react");
		expect(versions.map((v) => v.version)).toEqual(["0.2.0", "0.1.0"]);
		expect(versions[0]?.entries).toEqual([
			{
				pkgs: ["@jotis-me/react"],
				kind: "minor",
				text: "Añade `AppIcon` de Regula.\n\nSegundo párrafo de la entrada.",
			},
			{ pkgs: ["@jotis-me/react"], kind: "patch", text: "Arregla el foco de `Checkbox`." },
		]);
	});

	it("muestra cada versión una vez, la más nueva primero, con las entradas de los tres paquetes", () => {
		const merged = mergeChangelogs([tokens, react]);
		expect(merged.map((v) => v.version)).toEqual(["0.2.0", "0.1.0"]);
		expect(merged[0]?.entries).toHaveLength(2);
		const shared = merged[0]?.entries[0];
		expect(shared?.pkgs).toEqual(["@jotis-me/tokens", "@jotis-me/react"]);
	});

	it("ordena las versiones por número, no por texto", () => {
		const md = (v: string) => `# p\n\n## ${v}\n\n### Patch Changes\n\n- abcdef0: cambio ${v}\n`;
		expect(
			mergeChangelogs(
				["0.9.0", "0.10.0", "1.0.0-beta.2", "1.0.0-beta.10", "1.0.0-beta.1", "1.0.0"].map(md),
			).map((v) => v.version),
		).toEqual(["1.0.0", "1.0.0-beta.10", "1.0.0-beta.2", "1.0.0-beta.1", "0.10.0", "0.9.0"]);
	});

	it("rompe una versión mayor o una entrada con su marca, no una que solo usa la palabra", () => {
		const entry = { pkgs: ["@jotis-me/react"], kind: "minor" as const };
		expect(isBreaking({ ...entry, text: "**Cambio que rompe:** `Select` cambia." })).toBe(true);
		expect(isBreaking({ ...entry, text: "Resumen.\n\n**Cambio que rompe: `Select`.** Cambia." })).toBe(
			true,
		);
		expect(isBreaking({ ...entry, kind: "major", text: "Todo nuevo." })).toBe(true);
		expect(isBreaking({ ...entry, text: "`BarChart` ya no rompe la escala." })).toBe(false);
	});

	it("sin CHANGELOG no hay versiones", () => {
		expect(mergeChangelogs([])).toEqual([]);
		expect(mergeChangelogs(["# @jotis-me/react\n"])).toEqual([]);
	});
});

// The 0.4.0 entry: a paragraph with its list right after it, a paragraph between the two and another list
const v040 = [
	"# @jotis-me/react",
	"",
	"## 0.4.0",
	"",
	"### Minor Changes",
	"",
	"- ebf83b3: Formularios del Figma, fase 1. Cuatro componentes nuevos:",
	"  - `NumberInput`: campo numérico.",
	"  - `TagInput`: convierte lo escrito",
	"    en etiquetas.",
	"",
	"  Y variantes nuevas, sin cambiar lo que ya había:",
	"  - `Input`: `prefix` y desplegables.",
	'  - `Toggle`: `variant="slim"`.',
	"",
].join("\n");

describe("bloques de una entrada: párrafos y listas", () => {
	it("la entrada de la 0.4.0 sale como párrafo, lista, párrafo y lista, sin guiones sueltos", () => {
		const text = parseChangelog(v040).versions[0]?.entries[0]?.text ?? "";
		expect(changeBlocks(text)).toEqual([
			{ type: "p", text: "Formularios del Figma, fase 1. Cuatro componentes nuevos:" },
			{
				type: "ul",
				items: [
					{ text: "`NumberInput`: campo numérico." },
					{ text: "`TagInput`: convierte lo escrito en etiquetas." },
				],
			},
			{ type: "p", text: "Y variantes nuevas, sin cambiar lo que ya había:" },
			{
				type: "ul",
				items: [
					{ text: "`Input`: `prefix` y desplegables." },
					{ text: '`Toggle`: `variant="slim"`.' },
				],
			},
		]);
	});

	it("la entrada de la 0.9.0: lista que empieza en la primera línea, con sublistas y sin guiones sueltos", () => {
		const v090 = [
			"# @jotis-me/react",
			"",
			"## 0.9.0",
			"",
			"### Minor Changes",
			"",
			"- 29991d8: - Cuatro piezas de Stream:",
			"  - `StreamPoll`: encuesta.",
			"  - `ChatBox`:",
			"    - `onSelect` y `selectedId`.",
			"    - Los enlaces se ven",
			"      subrayados.",
			"  - **Arreglo:** el resto.",
			"",
		].join("\n");
		const text = parseChangelog(v090).versions[0]?.entries[0]?.text ?? "";
		expect(changeBlocks(text)).toEqual([
			{
				type: "ul",
				items: [
					{ text: "Cuatro piezas de Stream:" },
					{ text: "`StreamPoll`: encuesta." },
					{
						text: "`ChatBox`:",
						items: [
							{ text: "`onSelect` y `selectedId`." },
							{ text: "Los enlaces se ven subrayados." },
						],
					},
					{ text: "**Arreglo:** el resto." },
				],
			},
		]);
	});

	it("tres niveles y vuelta al primero", () => {
		expect(changeBlocks("- a\n  - b\n    - c\n- d")).toEqual([
			{
				type: "ul",
				items: [{ text: "a", items: [{ text: "b", items: [{ text: "c" }] }] }, { text: "d" }],
			},
		]);
	});

	it("un texto sin listas son sus párrafos, separados por líneas en blanco", () => {
		expect(changeBlocks("Uno.\n\nDos,\ncontinúa.")).toEqual([
			{ type: "p", text: "Uno." },
			{ type: "p", text: "Dos, continúa." },
		]);
	});
});

describe("inline en el historial", () => {
	it("una negrita con código dentro se pinta como negrita, y los asteriscos del código no cuentan", async () => {
		const { inline } = await import("../src/lib/inline");
		const html = inline("**Cambio que rompe: `Select`.** Y `a**b**c` sigue igual.");
		expect(html).toMatch(/^<strong[^>]*>Cambio que rompe: <code[^>]*>Select<\/code>\.<\/strong>/);
		expect(html).toContain(">a**b**c</code>");
	});
});

describe("links in the cards", () => {
	it("a link of the text is a link, and only to the site or to https", async () => {
		const { inline } = await import("../src/lib/inline");
		expect(inline("La norma es la [CMP-001](/standards/components/#cmp-001).")).toMatch(
			/^La norma es la <a href="\/standards\/components\/#cmp-001" [^>]*>CMP-001<\/a>\.$/,
		);
		expect(inline("[`Card`](/components/card/)")).toMatch(/<a [^>]*><code[^>]*>Card<\/code><\/a>/);
		for (const text of ["[x](javascript:alert(1))", "[x](//evil.test)", "`[x](/y/)`"])
			expect(inline(text)).not.toContain("<a ");
	});
});

describe("subidas de dependencias", () => {
	it("una línea que solo nombra un paquete con su versión no es una entrada", () => {
		const md = "# @jotis-me/react\n\n## 0.9.0\n\n### Patch Changes\n\n- @jotis-me/tokens@0.9.0\n";
		expect(parseChangelog(md).versions[0]?.entries).toEqual([]);
		expect(mergeChangelogs([md])).toEqual([]);
	});

	it("tampoco una que nombra varios, uno por línea", () => {
		const md = [
			"# @jotis-me/react",
			"",
			"## 0.4.0",
			"",
			"### Patch Changes",
			"",
			"- cee0e19: Un arreglo de verdad.",
			"- @jotis-me/icons@0.4.0",
			"  - @jotis-me/tokens@0.4.0",
			"",
		].join("\n");
		expect(parseChangelog(md).versions[0]?.entries.map((e) => e.text)).toEqual(["Un arreglo de verdad."]);
	});
});

describe("tablas en una entrada", () => {
	it("la cabecera, sin la fila de guiones, y cada fila con sus celdas", () => {
		const text =
			"**Cómo migrar**\n\n| Antes (`0.7`) | Ahora |\n| --- | :-: |\n| `a` | `b` |\n| c | d |\n\nDespués.";
		expect(changeBlocks(text)).toEqual([
			{ type: "p", text: "**Cómo migrar**" },
			{
				type: "table",
				head: ["Antes (`0.7`)", "Ahora"],
				rows: [
					["`a`", "`b`"],
					["c", "d"],
				],
			},
			{ type: "p", text: "Después." },
		]);
	});

	it("links the components of the catalogue, and only them", () => {
		expect(changeHtml("`Select`: algo")).toContain('<a href="/components/select/"');
		expect(changeHtml('`Select type="tags"`')).toContain('<a href="/components/select/"');
		for (const code of ['formData.getAll("x")', "NaN", "Inventado", "<Modal />", "Modal.Footer"])
			expect(changeHtml(`\`${code}\``), code).not.toContain("<a ");
	});

	it("in English, its links stay in English", () => {
		const html = changeHtml("`Select`, [iconos](/icons/) y [npm](https://www.npmjs.com/)", "en");
		expect(html).toContain('href="/en/components/select/"');
		expect(html).toContain('href="/en/icons/"');
		expect(html).toContain('href="https://www.npmjs.com/"');
	});

	it("each version says its packages, and `assets` was `icons` until 0.7.0", () => {
		expect(mergeChangelogs([tokens, react])[0]?.pkgs).toEqual(["@jotis-me/tokens", "@jotis-me/react"]);
		expect(npmUrl("@jotis-me/react", "0.19.0")).toBe(
			"https://www.npmjs.com/package/@jotis-me/react/v/0.19.0",
		);
		expect(npmUrl("@jotis-me/assets", "0.8.0")).toContain("/@jotis-me/assets/v/0.8.0");
		expect(npmUrl("@jotis-me/assets", "0.7.0")).toContain("/@jotis-me/icons/v/0.7.0");
	});
});

it("under «Cambios que rompen», an entry does not start by saying it again", () => {
	expect(withoutMark("**Cambio que rompe:** ninguno respecto a la 0.31.0.")).toBe(
		"Ninguno respecto a la 0.31.0.",
	);
	expect(withoutMark("**Breaking change:** none.\n\nMore.")).toBe("None.\n\nMore.");
	expect(withoutMark("**Cambio que rompe:** `Select` cambia.")).toBe("`Select` cambia.");
	// Further on, the mark tells one paragraph from the others
	expect(withoutMark("Resumen.\n\n**Cambio que rompe:** algo.")).toContain("**Cambio que rompe:**");
});
