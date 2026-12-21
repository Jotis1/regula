// `/start/mcp/` lists the tools from the server's own registry (spec docs-site, «Página del MCP»): the Spanish text of
// each tool lives in src/features/mcp/guide.ts, and neither side can drift from the other.
import { describe, expect, it } from "vitest";
import { listStandardsGuide, TOOL_GUIDE, toolTerms } from "../src/features/mcp/guide";
import { areaIds, TOOLS } from "../src/features/mcp/tools";
import { STANDARD_AREAS } from "../src/lib/catalog";

describe("guía del MCP", () => {
	it("cada herramienta tiene su texto, en el orden de tools/list", () => {
		expect(toolTerms().map((t) => t.term)).toEqual(TOOLS.map((t) => t.name));
	});

	it("no sobra el texto de una herramienta que ya no existe", () => {
		expect(Object.keys(TOOL_GUIDE).sort()).toEqual(TOOLS.map((t) => t.name).sort());
	});

	it("el texto de list_standards nombra todas las áreas de la guía, en orden", () => {
		const text = TOOL_GUIDE.list_standards ?? "";
		const named = [...text.matchAll(/`([a-z]+)`/g)].map((m) => m[1]);
		expect(named).toEqual(STANDARD_AREAS.map((a) => a.slug));
		expect(named).toHaveLength(17);
		expect(text).toContain("`process` o `agents`");
	});

	it("un área nueva sale en el texto sin tocarlo", () => {
		expect(listStandardsGuide([...areaIds(), "inventada"])).toContain("`agents` o `inventada`");
	});
});
