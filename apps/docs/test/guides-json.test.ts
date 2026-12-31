// The guides as Markdown (spec mcp-server, «Herramienta de guías»): what `/guides.json` and `get_guide` give.
import { describe, expect, it } from "vitest";
import { API_VERSION } from "../src/features/mcp/contract";
import { TOOLS } from "../src/features/mcp/tools";
import { guidesJson } from "../src/lib/guides-json";
import { recipes } from "../src/nav";
import { data, VERSION } from "./mcp-fixture";

const SITE = "https://regula.jotis.me/";
const run = (name: string, args: Record<string, unknown>) =>
	TOOLS.find((t) => t.name === name)?.run(data, { limit: 5, ...args }) ?? { text: "" };
const guide = (name: string) => run("get_guide", { name }).text;
/** One invented guide. */
const only = (body: string) =>
	guidesJson(
		{ "./start/nueva.mdx": `---\ntitle: Nueva\ndescription: Una.\n---\n\n${body}\n` },
		VERSION,
		SITE,
	).guides[0]?.text;

describe("get_guide", () => {
	it("without a name, lists the guides with their title, description and URL, and not their text", () => {
		const { guides } = JSON.parse(run("get_guide", {}).text);
		const names = (kind: string) =>
			guides.filter((g: { kind: string }) => g.kind === kind).map((g: { name: string }) => g.name);
		expect(names("guide")).toEqual(["brand", "install", "mcp", "typography", "update"]);
		expect(
			names("recipe")
				.map((n: string) => `/recipes/${n}/`)
				.sort(),
		).toEqual(recipes.items.map((r) => r.href).sort());
		expect(guides.find((g: { name: string }) => g.name === "install")).toEqual({
			name: "install",
			kind: "guide",
			title: "Instalación con Tailwind v4",
			description: "Cómo usar los paquetes en una app de Next.js o de Astro.",
			url: `${SITE}start/install/`,
		});
	});

	it("install has the steps of Next.js and Astro, with the layout and the style sheet", () => {
		const text = guide("install");
		expect(text).toMatch(/^# Instalación con Tailwind v4\n/);
		expect(text).toContain("```sh\nbun add @jotis-me/react tailwindcss @tailwindcss/postcss\n```");
		expect(text).toContain("```sh\nbunx astro add react tailwind\nbun add @jotis-me/react\n```");
		expect(text).toContain('```css\n@import "tailwindcss";\n@import "@jotis-me/react/styles.css";\n```');
		// The code keeps its tabs
		expect(text).toContain('\t\t\t\t<ThemeScript storageKey="mi-app-theme" />');
		expect(text).toContain('```astro\n---\nimport "../styles/global.css";');
	});

	it("the ones with data of the site have it: the version, the tools and the scale", () => {
		expect(guide("mcp")).toContain(`ahora es la **${API_VERSION}**`);
		for (const tool of TOOLS) expect(guide("mcp")).toContain(`- **${tool.name}**: `);
		expect(guide("typography")).toMatch(/^- `text-display-2xl` \(\d+ \/ \d+ px\): /m);
		expect(guide("typography")).toContain("## Cómo cerramos octubre");
	});

	it("no guide has JSX, imports or comments of its page outside the code", () => {
		for (const { name, text } of data.guides.guides) {
			const prose = text.replace(/^(`{3,})[^\n]*\n[\s\S]*?\n\1$/gm, "").replace(/`[^`\n]*`/g, "");
			expect(prose, name).not.toMatch(/^(import|export) |<\/?[A-Za-z]|\{|\}|```/m);
		}
	});

	it("no recipe gives the order of the page as a list: an agent copies it as it is", () => {
		const recipes = data.guides.guides.filter((g) => g.kind === "recipe");
		expect(
			recipes.filter((g) => /orden de partida|Cambia el orden/i.test(g.text)).map((g) => g.name),
		).toEqual([]);
	});

	it("a recipe brings the composition standards, from their data, and a guide does not", () => {
		const area = data.standards.areas.find((a) => a.id === "composition");
		expect(area?.rules.length).toBeGreaterThan(0);
		for (const { name, kind } of data.guides.guides)
			for (const rule of area?.rules ?? [])
				expect(guide(name).includes(`**${rule.id}. ${rule.title}.** ${rule.statement}`), name).toBe(
					kind === "recipe",
				);
	});

	it("a name that does not exist is an error with the ones there are", () => {
		const result = run("get_guide", { name: "nada" });
		expect(result).toMatchObject({ isError: true });
		expect(result.text).toMatch(
			/^No guide "nada"\. Guides: .*product-home.*brand, install, mcp, typography, update\.$/,
		);
	});
});

it("search finds the guides and says where their detail is", () => {
	const { guides } = JSON.parse(run("search", { query: "instalar Next.js" }).text);
	expect(guides[0]).toMatchObject({ name: "install", detail: "get_guide", url: `${SITE}start/install/` });
	expect(guides[0]).not.toHaveProperty("text");
});

it.each([
	["portada", "product-home"],
	["restaurante", "local-business"],
])("search finds the recipe for «%s»", (query, name) => {
	const { guides } = JSON.parse(run("search", { query }).text);
	expect(guides).toContainEqual(expect.objectContaining({ name, kind: "recipe", detail: "get_guide" }));
});

describe("a new guide", () => {
	it("needs nothing but its file: constants, literals and demos", () => {
		expect(
			only(
				'import Code from "x";\n\nexport const A = `a\n\tb`;\n\n{/* no */}\n\nHola, **tú**.\n\n<Code code={A} language="ts" />\n\n<Terms items={[{ term: "Uno", text: "`1`" }]} />\n\n<div data-demo>\n\t<Button />\n</div>',
			),
		).toBe(
			"Hola, **tú**.\n\n```ts\na\n\tb\n```\n\n- **Uno**: `1`\n\nSe ve en https://regula.jotis.me/start/nueva/",
		);
	});

	it("stops the build, with its path, if something would be lost", () => {
		expect(() => only("<Nuevo />")).toThrow(/nueva\.mdx: <Nuevo> is not classified/);
		expect(() => only("Hay {cuantas()}.")).toThrow(/`cuantas\(\)` is not a literal/);
		expect(() => only('<Code code={"a"} />')).toThrow(/needs its `language`/);
	});
});
