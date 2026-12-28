// The snippets of the component pages (`explain-prop-types`): they work as they are pasted.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import ts from "typescript";
import { describe, expect, it } from "vitest";
import { parse } from "yaml";
import { takeOut } from "../src/lib/constants";
import { codeOf, initialState } from "../src/lib/playground";
import { playgroundOf } from "../src/lib/playground-of";
import { propsOf } from "../src/lib/props";
import { snippetsOf } from "../src/lib/snippets";
import { constantTypes } from "../src/lib/types";

const root = join(import.meta.dirname, "../../..");
const docs = join(import.meta.dirname, "..");
const dir = join(docs, "src/content/components");
const cards = readdirSync(dir)
	.filter((f) => f.endsWith(".md"))
	.map((f) => {
		const card = parse(readFileSync(join(dir, f), "utf8").split(/^---\s*$/m)[1] ?? "");
		const rows = propsOf(
			join(root, card.source ?? `packages/react/src/components/${card.name}.tsx`),
			card.name,
		);
		return { name: card.name as string, interactive: !!card.interactive, rows };
	});
const cardOf = (name: string) => cards.find((c) => c.name === name) as (typeof cards)[number];
const snippet = (name: string) => snippetsOf(name, cardOf(name).interactive, cardOf(name).rows);

/** What TypeScript says of some files that are not on disk. */
function errorsOf(files: Map<string, string>) {
	const config = join(docs, "tsconfig.json");
	const { options } = ts.parseJsonConfigFileContent(
		ts.readConfigFile(config, ts.sys.readFile).config,
		ts.sys,
		docs,
	);
	const host = ts.createCompilerHost(options);
	const { getSourceFile, fileExists } = host;
	host.fileExists = (name) => files.has(name) || fileExists(name);
	host.getSourceFile = (name, target, ...rest) => {
		const code = files.get(name);
		return code === undefined
			? getSourceFile(name, target, ...rest)
			: ts.createSourceFile(name, code, target, true);
	};
	const program = ts.createProgram([...files.keys()], { ...options, noEmit: true }, host);
	return [...files.keys()].flatMap((name) => {
		const source = program.getSourceFile(name);
		return [...program.getSyntacticDiagnostics(source), ...program.getSemanticDiagnostics(source)].map(
			(d) => `${name.split("/").at(-1)}: ${ts.flattenDiagnosticMessageText(d.messageText, " ")}`,
		);
	});
}

describe("the snippets", () => {
	it("all of them compile", () => {
		const files = new Map(
			cards.map((c) => [join(docs, `src/${c.name}.tsx`).replaceAll("\\", "/"), snippet(c.name).next]),
		);
		expect(errorsOf(files)).toEqual([]);
	}, 60_000);

	it("a long list goes in a constant with its type, over the component", () => {
		const { next } = snippet("Table");
		expect(next).toContain("type TableColumn");
		expect(next).toContain("const columns: TableColumn[] = [\n\t{ key:");
		expect(next).toContain("columns={columns}");
		expect(next.indexOf("const columns")).toBeLessThan(next.indexOf("function Page"));
	});

	it("the same list twice is one constant, and another list has its own name", () => {
		expect(snippet("ProgressSteps").next.match(/const steps/g)).toHaveLength(1);
		expect(snippet("Tabs").next).toContain("items={items2}");
	});

	it("a short value and one without a type of the package stay inside", () => {
		const types = { items: "TabItem[]" };
		expect(takeOut('<Tabs\n\titems={[{ id: "a" }]}\n/>', types).constants).toEqual([]);
		expect(takeOut("<Tabs\n\tslides={[\n\t\t1,\n\t]}\n/>", types).constants).toEqual([]);
	});

	it("what cannot go from .astro to React goes in its own component", () => {
		expect(snippet("Dropdown").next).toMatch(/^"use client";/);
		expect(snippet("Dropdown").astro).toContain("<Page client:load />");
		expect(snippet("RegulaMessages").astro).toContain("<RegulaMessages client:load");
	});

	it("the interactive example takes them out too, and knows the lines of each prop", () => {
		const { name, rows, interactive } = cardOf("Tabs");
		const pg = playgroundOf(name, rows, { interactive, dark: false, types: constantTypes(rows) });
		if (!pg) throw new Error("Tabs has an interactive example");
		const { next, astro, lines } = codeOf(pg, initialState(pg));
		expect(next).toContain("const items: TabItem[] = [\n");
		for (const [code, at] of [
			[next, lines.next.items],
			[astro, lines.astro.items],
		] as const) {
			const written = code.split("\n");
			const own = (at ?? []).map((n) => written[n - 1] ?? "");
			expect(own[0]).toMatch(/^const items/);
			expect(own.at(-2)).toBe("];");
			expect(own.at(-1)).toContain("items={items}");
		}
	});
});
