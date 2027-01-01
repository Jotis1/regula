// The MCP tools (spec mcp-server): each scenario of the spec, run on the pure functions.
import { describe, expect, it } from "vitest";
import { areaIds, listStandardsDescription, TOOLS } from "../src/features/mcp/tools";
import { STANDARD_AREAS } from "../src/lib/catalog";
import { data, VERSION } from "./mcp-fixture";

function call(name: string, args: Record<string, unknown> = {}) {
	const tool = TOOLS.find((t) => t.name === name);
	if (!tool) throw new Error(`no tool ${name}`);
	const result = tool.run(data, args);
	return { ...result, json: result.isError ? undefined : JSON.parse(result.text) };
}

describe("estructura", () => {
	it("hay nueve herramientas con nombre en inglés y snake_case", () => {
		expect(TOOLS.map((t) => t.name)).toEqual([
			"list_standards",
			"get_standard",
			"list_components",
			"get_component",
			"search_tokens",
			"search_icons",
			"search",
			"list_changes",
			"get_guide",
		]);
		for (const t of TOOLS) expect(t.name).toMatch(/^[a-z]+(_[a-z]+)*$/);
	});
});

describe("normas", () => {
	it("list_standards trae las áreas con sus normas", () => {
		const { json } = call("list_standards");
		expect(json.areas.map((a: { id: string }) => a.id)).toEqual([
			"naming",
			"language",
			"stack",
			"structure",
			"code",
			"testing",
			"documentation",
			"versioning",
			"security",
			"composition",
			"content",
			"color",
			"typography",
			"layout",
			"states",
			"iconography",
			"backgrounds",
			"brand",
			"print",
			"components",
			"accessibility",
			"performance",
			"seo",
			"localization",
			"git",
			"ci",
			"process",
			"agents",
		]);
	});

	it("answers without indentation: an agent pays for each character", () => {
		expect(call("list_standards", { area: "git" }).text).not.toContain("\n");
	});

	// An agent reads this index whole before it chooses an area
	it("without an area, the index has every rule in one line and stays under 25,000 characters", () => {
		const { text, json } = call("list_standards");
		expect(text.length).toBeLessThan(25_000);
		expect(text).not.toContain("\n");
		expect(json.areas).toEqual(
			data.standards.areas.map((a) => ({
				id: a.id,
				title: a.title,
				url: a.url,
				rules: a.rules.map(
					(r) =>
						`${r.id}${{ must: "", should: " (recommendation)", may: " (optional)" }[r.level]} ${r.title}`,
				),
			})),
		);
		expect(json.note).toContain("mandatory unless (recommendation) or (optional)");
	});

	it("cada respuesta con normas dice qué es obligatorio y que de una recomendación uno se puede apartar", () => {
		for (const { json } of [
			call("list_standards"),
			call("list_standards", { area: "backgrounds", detail: true }),
			call("get_standard", { id: "BKG-001" }),
		])
			expect(json.levels).toContain(
				"`should` is a recommendation: you can depart from it if you have a reason",
			);
		// The values of the contract do not change
		expect(call("get_standard", { id: "BKG-001" }).json.level).toBe("should");
	});

	it("la descripción de list_standards nombra todas las áreas de la guía, en orden", () => {
		const description = TOOLS.find((t) => t.name === "list_standards")?.description ?? "";
		const ids = STANDARD_AREAS.map((a) => a.slug);
		expect(ids).toHaveLength(28);
		expect(description).toContain(`(${ids.join(", ")})`);
		expect(listStandardsDescription([...areaIds(), "inventada"])).toContain("agents, inventada)");
	});

	it("list_standards con detail trae el área entera: enunciados y referencia", () => {
		const { json } = call("list_standards", { area: "color", detail: true });
		const [area] = json.areas;
		expect(area.rules[0]).toMatchObject({ id: "COL-001", statement: expect.stringContaining("token") });
		const contrast = area.reference.find((s: { title: string }) => s.title === "Contraste");
		expect(contrast.text).toContain("`border-primary`");
	});

	it("list_standards con detail trae las excepciones: la cabecera de la web de un cliente lleva su nombre", () => {
		const [area] = call("list_standards", { area: "brand", detail: true }).json.areas;
		const [exception] = area.rules.find((r: { id: string }) => r.id === "BRA-001").exceptions;
		expect(exception.where).toContain("`COL-009`");
		expect(exception.why).toContain("el nombre o el logotipo del cliente");
		expect(call("get_standard", { id: "BRA-001" }).json.exceptions).toEqual([exception]);
	});

	it("list_standards sin detail no trae ni enunciados ni referencia", () => {
		const [area] = call("list_standards", { area: "color" }).json.areas;
		expect(area).not.toHaveProperty("reference");
		expect(area.rules[0]).not.toHaveProperty("statement");
	});

	it("list_standards con detail y sin área da un error que nombra las áreas", () => {
		const r = call("list_standards", { detail: true });
		expect(r.isError).toBe(true);
		expect(r.text).toContain("needs an `area`. Areas: naming, ");
	});

	it("list_standards filtra por área", () => {
		const { json } = call("list_standards", { area: "git" });
		expect(json.areas).toHaveLength(1);
		expect(json.areas[0].id).toBe("git");
	});

	it("list_standards filtra por el área de código y trae sus trece normas", () => {
		const { json } = call("list_standards", { area: "code" });
		expect(json.areas).toHaveLength(1);
		expect(json.areas[0].id).toBe("code");
		expect(json.areas[0].rules).toHaveLength(15);
	});

	it("get_standard devuelve las excepciones de COD-009: los archivos especiales de Next", () => {
		const { json } = call("get_standard", { id: "COD-009" });
		expect(json).toMatchObject({ id: "COD-009", level: "must", area: "code" });
		expect(json.verification).toEqual({ kind: "biome", check: "noDefaultExport" });
		expect(json.exceptions.map((e: { where: string }) => e.where).join(" ")).toContain("page,layout");
	});

	it("get_standard lee AGT-013: buscar en Regula antes de crear un componente", () => {
		const { json } = call("get_standard", { id: "agt-013" });
		expect(json).toMatchObject({ id: "AGT-013", level: "must", appliesTo: "all", area: "agents" });
		expect(json.statement).toContain("`list_components`");
		expect(json.verification.kind).toBe("review");
	});

	it("get_standard lee AGT-014: sin código hasta que se aprueba la propuesta", () => {
		const { json } = call("get_standard", { id: "AGT-014" });
		expect(json).toMatchObject({ id: "AGT-014", level: "must", appliesTo: "all", area: "agents" });
		expect(json.statement).toContain("`PRO-001`");
		expect(json.verification.kind).toBe("review");
	});

	it("el área de agentes trae quince normas, y la guía 234", () => {
		const { json } = call("list_standards");
		const agents = json.areas.find((a: { id: string }) => a.id === "agents");
		expect(agents.rules.at(-1)).toMatch(/^AGT-015 /);
		expect(agents.rules).toHaveLength(15);
		expect(json.areas.flatMap((a: { rules: unknown[] }) => a.rules)).toHaveLength(234);
	});

	it("get_standard lee VER-002: el changeset de toda PR que cambia lo publicado", () => {
		const { json } = call("get_standard", { id: "VER-002" });
		expect(json).toMatchObject({
			id: "VER-002",
			level: "must",
			appliesTo: "package",
			area: "versioning",
		});
		expect(json.verification).toEqual({ kind: "ci", check: "Changesets" });
		expect(json.url).toBe("https://regula.jotis.me/standards/versioning/#ver-002");
	});

	it("get_standard lee LNG-005: el ejemplo malo enseña el punto medio aunque el YAML lo escriba escapado", () => {
		const { json } = call("get_standard", { id: "LNG-005" });
		expect(json).toMatchObject({ id: "LNG-005", area: "language" });
		expect(json.verification).toEqual({ kind: "ci", check: "Normas de desarrollo" });
		expect(JSON.stringify(json.examples.bad)).toContain(String.fromCodePoint(0xb7));
	});

	it("list_standards filtra por el área de estructura y trae sus ocho normas", () => {
		const { json } = call("list_standards", { area: "structure" });
		expect(json.areas[0].id).toBe("structure");
		expect(json.areas[0].rules.map((r: { id: string }) => r.id)).toEqual([
			"STR-001",
			"STR-002",
			"STR-003",
			"STR-004",
			"STR-005",
			"STR-006",
			"STR-007",
			"STR-008",
		]);
	});

	it("list_standards con un área que no existe da error con las que hay", () => {
		const r = call("list_standards", { area: "marketing" });
		expect(r.isError).toBe(true);
		expect(r.text).toContain("naming");
	});

	it("get_standard lee git-001 sin distinguir mayúsculas, con todos sus campos", () => {
		const { json } = call("get_standard", { id: "git-001" });
		expect(json).toMatchObject({ id: "GIT-001", level: "must", area: "git" });
		for (const field of ["appliesTo", "statement", "rationale", "examples", "verification", "url"])
			expect(json, field).toHaveProperty(field);
	});

	it("get_standard lee INT-003, el job puerta del área de CI", () => {
		const { json } = call("get_standard", { id: "INT-003" });
		expect(json).toMatchObject({ id: "INT-003", level: "must", area: "ci" });
		expect(json.verification).toEqual({ kind: "ci", check: "Normas de CI" });
		expect(json.url).toBe("https://regula.jotis.me/standards/ci/#int-003");
	});

	it("get_standard trae la URL de su página con el ancla", () => {
		const { json } = call("get_standard", { id: "NAM-001" });
		expect(json.url).toBe("https://regula.jotis.me/standards/naming/#nam-001");
	});

	it("get_standard con una norma retirada da la que la sustituye y lo avisa", () => {
		const { json } = call("get_standard", { id: "icn-006" });
		expect(json).toMatchObject({ id: "ICN-002", area: "iconography", level: "should" });
		expect(json.retired).toMatchObject({ id: "ICN-006", replacedBy: "ICN-002" });
		expect(json.retired.note).toContain("ICN-006 was retired");
		expect(call("get_standard", { id: "ICN-002" }).json).not.toHaveProperty("retired");
	});

	it("get_standard con el ID antiguo NOM-001 dice que no existe (sin alias)", () => {
		const r = call("get_standard", { id: "NOM-001" });
		expect(r.isError).toBe(true);
	});

	it("get_standard devuelve las excepciones de LNG-002", () => {
		const { json } = call("get_standard", { id: "LNG-002" });
		expect(json.exceptions[0].where).toContain("Dependabot");
	});

	it("get_standard con NAM-999 dice que no existe y sugiere list_standards", () => {
		const r = call("get_standard", { id: "NAM-999" });
		expect(r.isError).toBe(true);
		expect(r.text).toContain("list_standards");
	});
});

describe("normas de las APIs públicas", () => {
	it("el área de versiones trae trece normas, con VER-012 para las apps", () => {
		const { json } = call("list_standards", { area: "versioning" });
		expect(json.areas[0].rules).toHaveLength(13);
		const rule = call("get_standard", { id: "VER-012" }).json;
		expect(rule).toMatchObject({ level: "must", appliesTo: "app" });
		expect(rule.verification.kind).toBe("review");
	});
});

describe("componentes", () => {
	it("list_components agrupa y describe", () => {
		const { json } = call("list_components", { group: "acciones" });
		expect(json.groups).toHaveLength(1);
		expect(json.groups[0].components.map((c: { name: string }) => c.name)).toContain("Button");
	});

	it("list_components con un grupo que no existe da error", () => {
		expect(call("list_components", { group: "nada" }).isError).toBe(true);
	});

	it("get_component button trae hierarchy y los dos fragmentos", () => {
		const { json } = call("get_component", { name: "button" });
		expect(json.name).toBe("Button");
		expect(json.props.find((p: { name: string }) => p.name === "hierarchy").type).toContain(
			'"link-gray"',
		);
		expect(json.snippets.next).toContain("@jotis-me/react");
		expect(json.snippets.astro).toContain("---");
		expect(json.url).toBe("https://regula.jotis.me/components/button/");
	});

	it("get_component button trae los atributos nativos de button y a", () => {
		const { json } = call("get_component", { name: "button" });
		expect(json.native.map((t: { element: string }) => t.element)).toEqual(["button", "a"]);
		expect(json.native[0].attributes).toContain("type");
		expect(json.native[1].attributes).toContain("target");
	});

	it("get_component con Botón da error con los nombres más parecidos", () => {
		const r = call("get_component", { name: "Botón" });
		expect(r.isError).toBe(true);
		expect(r.text).toMatch(/Closest names: Button/);
	});
});

describe("tokens", () => {
	it("search_tokens text-secondary pone ese token primero, con claro y oscuro", () => {
		const { json } = call("search_tokens", { query: "text-secondary" });
		expect(json.results[0].name).toBe("text-secondary");
		expect(json.results[0].value).toMatchObject({ light: expect.any(String), dark: expect.any(String) });
	});

	it("filtra por categoría", () => {
		const { json } = call("search_tokens", { query: "none", category: "spacing" });
		expect(json.results.length).toBeGreaterThan(0);
		for (const t of json.results) expect(t.category).toBe("spacing");
	});

	it("respeta el límite", () => {
		const { json } = call("search_tokens", { query: "text", limit: 3 });
		expect(json.shown).toBe(3);
		expect(json.total).toBeGreaterThan(3);
	});
});

describe("iconos", () => {
	it("search-lg encuentra SearchLg con su import", () => {
		const { json } = call("search_icons", { query: "search-lg" });
		expect(json.results[0]).toMatchObject({
			gallery: "icons",
			name: "SearchLg",
			import: 'import { SearchLg } from "@untitledui/icons";',
		});
	});

	it("españa en la galería flags encuentra la bandera es", () => {
		const { json } = call("search_icons", { query: "españa", gallery: "flags" });
		expect(json.results.map((r: { name: string }) => r.name)).toContain("es");
	});
});

describe("búsqueda global", () => {
	it("«dominio inverso» trae NAM-001 y dice que su detalle sale de get_standard", () => {
		const { json } = call("search", { query: "dominio inverso" });
		expect(json.standards[0]).toMatchObject({ id: "NAM-001", detail: "get_standard" });
	});

	it("«semánticos» trae COL-001 y dice que su detalle sale de get_standard", () => {
		const { json } = call("search", { query: "semánticos" });
		expect(json.standards[0]).toMatchObject({ id: "COL-001", detail: "get_standard" });
	});

	it("agrupa por tipo y limita cada grupo", () => {
		const { json } = call("search", { query: "button", limit: 2 });
		for (const kind of ["standards", "components", "tokens", "icons"])
			expect(json[kind].length).toBeLessThanOrEqual(2);
		expect(json.components[0]).toMatchObject({ name: "Button", detail: "get_component" });
	});
});

describe("cambios entre versiones", () => {
	type Version = { version: string; changes: { text: string; breaking: boolean }[] };
	const versions = (json: { versions: Version[] }) => json.versions.map((v) => v.version);

	it("trae las versiones posteriores, de la más nueva a la más antigua, y las que rompen", () => {
		const { json } = call("list_changes", { from: "0.16.2" });
		expect(json).toMatchObject({ from: "0.16.2", latest: VERSION });
		expect(versions(json).slice(-4)).toEqual(["0.19.0", "0.18.1", "0.18.0", "0.17.0"]);
		expect(json.breaking).toContain("0.19.0");
		expect(json.breaking).toContain("0.17.0");
		expect(json.breaking).not.toContain("0.18.1");
	});

	it("desde la 0.7.0 no falta ninguna versión y lo que rompe va primero", () => {
		const { json } = call("list_changes", { from: "0.7.0" });
		const all = data.changes.versions.map((v) => v.version);
		expect(versions(json)).toEqual(all.slice(0, all.indexOf("0.7.0")));
		const v080 = json.versions.at(-1) as Version;
		expect(v080.version).toBe("0.8.0");
		expect(v080.changes[0]).toMatchObject({ breaking: true });
		expect(v080.changes.at(-1)).toMatchObject({ breaking: false });
	});

	it.each(["^0.16.2", "~0.16.2", "v0.16.2"])("%s responde lo mismo que 0.16.2", (from) => {
		expect(call("list_changes", { from }).text).toBe(call("list_changes", { from: "0.16.2" }).text);
	});

	it("una versión que no se publicó también vale: cuenta desde donde caería", () => {
		expect(versions(call("list_changes", { from: "0.16.9" }).json).at(-1)).toBe("0.17.0");
	});

	it("en la última no hay cambios, y no es un error", () => {
		expect(call("list_changes", { from: VERSION }).json).toEqual({
			from: VERSION,
			latest: VERSION,
			breaking: [],
			versions: [],
		});
	});

	it("con un componente deja sus entradas, cuenta las demás y no esconde lo que rompe", () => {
		const { json } = call("list_changes", { from: "0.18.0", component: "MultiSelect" });
		const v019 = json.versions.find((v: Version) => v.version === "0.19.0") as Version;
		expect(v019.changes.length).toBeGreaterThan(0);
		for (const c of v019.changes) expect(c.text).toContain("MultiSelect");
		expect(json.skipped).toBeGreaterThan(0);
		expect(json.breaking).toEqual(call("list_changes", { from: "0.18.0" }).json.breaking);
	});

	it("el componente no distingue mayúsculas y va como palabra entera", () => {
		const { json } = call("list_changes", { from: "0.1.0", component: "button" });
		expect(json.component).toBe("Button");
		for (const v of json.versions as Version[])
			for (const c of v.changes) expect(c.text).toMatch(/\bButton\b/);
	});

	it("un componente que no existe ni se nombra trae los nombres más parecidos", () => {
		const { json } = call("list_changes", { from: "0.1.0", component: "Buton" });
		expect(json.versions).toEqual([]);
		expect(json.closest[0]).toBe("Button");
	});

	it.each(["latest", "99.0.0", "1".repeat(200)])("%s es un error que dice la última versión", (from) => {
		const result = call("list_changes", { from });
		expect(result.isError).toBe(true);
		expect(result.text).toContain(VERSION);
	});
});
