// The descriptions of the props: in English in the JSDoc, and in Spanish in the tables of the site.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { parse } from "yaml";
import dictionary from "../src/data/props-es.json" with { type: "json" };
import { propsOf } from "../src/lib/props";
import { entriesOf } from "../src/lib/props-es";
import { typesOf } from "../src/lib/types";

const root = join(import.meta.dirname, "../../..");
const cards = join(import.meta.dirname, "../src/content/components");
const TEXTS = readdirSync(cards)
	.filter((f) => f.endsWith(".md"))
	.flatMap((f) => {
		const { name, source } = parse(readFileSync(join(cards, f), "utf8").split(/^---\s*$/m)[1] as string);
		const props = propsOf(join(root, source ?? `packages/react/src/components/${name}.tsx`), name);
		return [
			...props.map((p) => ({ where: `${name}.${p.name}`, text: p.description })),
			...typesOf(props).flatMap((t) => [
				{ where: t.name, text: t.description },
				...t.fields.map((p) => ({ where: `${t.name}.${p.name}`, text: p.description })),
			]),
		];
	})
	.filter((t) => t.text);

const codeOf = (text: string) => (text.match(/`[^`]+`/g) ?? []).sort();

describe("descriptions of the props", () => {
	it("each one has its Spanish", () => {
		const missing = TEXTS.flatMap(({ where, text }) =>
			entriesOf(text)
				.filter((e) => !e.es)
				.map((e) => `${where}: ${e.en}`),
		);
		expect(
			[...new Set(missing)],
			"Add or review the Spanish of these in src/data/props-es.json. Its key is the English text",
		).toEqual([]);
	});

	it("no translation is left over", () => {
		const used = new Set(TEXTS.flatMap(({ text }) => entriesOf(text).map((e) => e.en)));
		expect(Object.keys(dictionary).filter((en) => !used.has(en))).toEqual([]);
	});

	it("the JSDoc is in English, and both name the same code", () => {
		const spanish = /[áéíóúñ¿¡]|\b(el|los|las|del|para|que|por|según|cuando|una)\b/i;
		// What a component shows by default is in Spanish, and goes in quotes or as code
		const own = (text: string) => text.replace(/`[^`]*`|"[^"]*"/g, "");
		expect(Object.keys(dictionary).filter((en) => spanish.test(own(en)))).toEqual([]);
		expect(
			Object.entries(dictionary)
				.filter(([en, es]) => codeOf(en).join() !== codeOf(es).join())
				.map(([en]) => en),
		).toEqual([]);
	});
});
