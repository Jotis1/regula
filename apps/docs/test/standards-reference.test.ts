// The reference of an area as text (spec mcp-server, «Referencia en JSON»): what `/standards.json` and the MCP give.
import { describe, expect, it } from "vitest";
import { read, references } from "./reference-fixture";

const titles = (id: string) => references.get(id)?.map((s) => s.title);
const text = (id: string, title: string) => references.get(id)?.find((s) => s.title === title)?.text ?? "";
/** The reference of one invented file of the color area. */
const only = (body: string) => read([{ id: "color", body, filePath: "color.mdx" }], ["color"]);

describe("referencia de un área", () => {
	it("la tienen las áreas con archivo y las que tienen tablas de tokens", () => {
		expect([...references.keys()]).toEqual([
			"color",
			"typography",
			"layout",
			"states",
			"brand",
			"print",
			"components",
		]);
		expect(titles("layout")).toEqual(["Escala de espaciado", "Radios", "Anchos"]);
		expect(text("layout", "Radios")).toContain("`search_tokens`, categoría `radius`");
	});

	it("cada sección lleva la URL de su ancla y ninguna se queda sin texto", () => {
		expect(references.get("print")?.[0]).toMatchObject({
			title: "Tamaños en puntos",
			url: "https://regula.jotis.me/standards/print/#tamaños-en-puntos",
		});
		for (const [id, sections] of references)
			for (const s of sections) expect(s.text, `${id}: ${s.title}`).not.toBe("");
	});

	it("incluye lo que dicen sus componentes, sus tablas y su código", () => {
		expect(text("color", "Contraste")).toMatch(
			/- `border-primary` \(\d,\d+:1 en claro, .+ en oscuro\): /,
		);
		expect(text("color", "Tokens")).toContain("`search_tokens`, categoría `color`");
		expect(text("brand", "Las apps de la suite")).toContain("| Ornatus | Or | `indigo` |");
		expect(text("print", "Desde el navegador")).toContain("```css\n@page {\n\tsize: A4;");
	});

	it("un componente sin clasificar la para y nombra el componente y el archivo", () => {
		expect(() => only("## Uno\n\n<Nuevo />\n")).toThrow(/color\.mdx: <Nuevo> is not classified/);
	});

	it("un texto antes del primer título la para: no iría a ninguna sección", () => {
		expect(() => only("Suelto.\n\n## Uno\n\nDos.\n")).toThrow(/before the first `##`/);
	});

	it("un archivo que no es de ningún área la para", () => {
		expect(() => read([{ id: "nada", body: "## Uno\n\nDos.\n" }], ["color"])).toThrow(/no area/);
	});
});
