// The search of the MCP over the names and descriptions of the real catalogue: `mcp-fixture.ts` has only three cards.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";
import { parse } from "yaml";
import { rank } from "../src/features/mcp/rank";

const dir = join(import.meta.dirname, "../src/content/components");
const entries = readdirSync(dir)
	.map((file) => file.replace(/\.md$/, ""))
	.sort()
	.map((id) => {
		const { name, description } = parse(
			readFileSync(join(dir, `${id}.md`), "utf8").split(/^---\s*$/m)[1] as string,
		);
		return { item: name as string, names: [name as string, id], text: description as string };
	});
const found = (query: string) => rank(entries, query).slice(0, 5);

it("a phrase that nothing holds whole finds what has the most of its words", () => {
	expect(found("elegir una fecha")).toContain("DatePicker");
	expect(found("tabla con filtros")[0]).toBe("FilterBar");
	expect(found("zzzz qqqq")).toEqual([]);
	// Only short words: nothing to go by
	expect(found("una con xyz")).toEqual([]);
});

it("what starts with the query goes first: «botón» is Button", () => {
	expect(found("botón")[0]).toBe("Button");
});
