// The types that the props use (`explain-prop-types`), read from the source of the package.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { parse } from "yaml";
import { propsOf } from "../src/lib/props";
import { OBJECT } from "../src/lib/type-names";
import { typesOf } from "../src/lib/types";

const root = join(import.meta.dirname, "../../..");
const dir = join(import.meta.dirname, "../src/content/components");
const cards = readdirSync(dir)
	.filter((f) => f.endsWith(".md"))
	.map((f) => parse(readFileSync(join(dir, f), "utf8").split(/^---\s*$/m)[1] ?? "") as Card);
interface Card {
	name: string;
	source?: string;
}
const propsIn = ({ name, source }: Card) =>
	propsOf(join(root, source ?? `packages/react/src/components/${name}.tsx`), name);
const typesIn = (card: Card) => typesOf(propsIn(card));
const of = (name: string) => typesIn(cards.find((c) => c.name === name) as Card);
const typeOf = (component: string, name: string) => of(component).find((t) => t.name === name);

it("every prop of the catalog says what it is for: its table is the only place that explains it", () => {
	const silent = cards.flatMap((c) =>
		propsIn(c).flatMap((p) => (p.description ? [] : `${c.name}.${p.name}`)),
	);
	expect(silent).toEqual([]);
}, 60_000);

describe("typesOf", () => {
	it("a union says what it can be, and each part has its fields", () => {
		expect(of("Terminal").map((t) => t.name)).toEqual(
			expect.arrayContaining([
				"TerminalItem",
				"TerminalLine",
				"TerminalQuestion",
				"TerminalContent",
				"TerminalOutput",
				"TerminalTask",
				"TerminalDiff",
				"TerminalPart",
			]),
		);
		expect(typeOf("Terminal", "TerminalItem")?.accepts).toContain("TerminalTask");
		const line = typeOf("Terminal", "TerminalLine")?.fields ?? [];
		expect(line.map((f) => f.name)).toContain("command");
		expect(line.every((f) => !f.required && f.description)).toBe(true);
		const task = typeOf("Terminal", "TerminalTask");
		expect(task?.accepts).toEqual([OBJECT]);
		expect(task?.fields.map((f) => [f.name, f.type, f.required])).toEqual([
			["task", "string", true],
			["state", '"running" - "done" - "failed"', true],
			["time", "string", false],
		]);
	});

	it("a type that contains itself comes once", () => {
		expect(of("TreeView").filter((t) => t.name === "TreeItem")).toHaveLength(1);
	});

	it("the objects of a union are one table: a field that only some have is optional", () => {
		const fields = typeOf("ButtonGroup", "ButtonGroupItem")?.fields ?? [];
		expect(fields.find((f) => f.name === "value")?.required).toBe(true);
		expect(fields.find((f) => f.name === "iconOnly")?.required).toBe(false);
	});

	it("the card of Table says the data of each type of cell", () => {
		const cells = typeOf("Table", "TableCellData")?.fields ?? [];
		expect(cells).toHaveLength(14);
		for (const { type } of cells) expect(typeOf("Table", type), type).toBeDefined();
		const badge = typeOf("Table", cells.find((c) => c.name === "badge")?.type ?? "");
		expect(badge?.accepts).toEqual(["string", OBJECT]);
		expect(badge?.fields.map((f) => f.name)).toEqual(["label", "color", "dot", "icon"]);
	});

	it("the props of another component are in its own card", () => {
		expect(typeOf("AvatarGroup", "AvatarProps")).toMatchObject({ component: "Avatar", fields: [] });
	});

	it("without types of the package there is nothing to explain", () => {
		expect(of("Kbd")).toEqual([]);
	});

	// It fails with the name of the type if a prop uses one that cannot be imported
	it("every type and every field says what it is", () => {
		const silent = cards.flatMap((card) =>
			typesIn(card).flatMap((t) =>
				t.component
					? []
					: [
							...(t.description ? [] : [t.name]),
							...t.fields.filter((f) => !f.description).map((f) => `${t.name}.${f.name}`),
						],
			),
		);
		expect([...new Set(silent)]).toEqual([]);
	}, 60_000);
});
