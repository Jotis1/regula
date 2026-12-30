import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { parse } from "yaml";
import { COMPOSITION_FILES, COMPOSITIONS } from "../src/features/visual/compositions";
import { compositionCode } from "../src/lib/composition-code";
import { playground as texts } from "../src/lib/i18n/es/playground";
import { codeOf, initialState, type Tweak, withTweaks } from "../src/lib/playground";
import { playgroundOf, STARTS } from "../src/lib/playground-of";
import { propsOf } from "../src/lib/props";
import { constantTypes } from "../src/lib/types";
import { errorsOf, fileAt } from "./compile";

const modules = import.meta.glob<{ tweaks?: Record<string, Tweak> }>("../src/features/playground/*.tsx", {
	eager: true,
});
const docs = join(import.meta.dirname, "..");
const cards = join(docs, "src/content/components");
/** The interactive example of each component, as its page has it. */
const examples = readdirSync(cards).flatMap((file) => {
	const card = parse(readFileSync(join(cards, file), "utf8").split(/^---\s*$/m)[1] ?? "");
	const rows = propsOf(
		join(docs, "../..", card.source ?? `packages/react/src/components/${card.name}.tsx`),
		card.name,
	);
	const interactive = !!card.interactive;
	const pg = playgroundOf(card.name, rows, { interactive, dark: false, types: constantTypes(rows) });
	return pg
		? [withTweaks(pg, rows, texts, modules[`../src/features/playground/${card.name}.tsx`]?.tweaks)]
		: [];
});

describe("the prepared code of the examples", () => {
	it("starts and ends at the same level: the example adds the indent of its place", () => {
		const wrong: string[] = [];
		const look = (name: string, tweaks: Record<string, Tweak> = {}) => {
			for (const [prop, tweak] of Object.entries(tweaks))
				if (tweak.kind === "content")
					for (const { label, code } of tweak.options)
						if (/\n\t.*$/.test(code)) wrong.push(`${name}.${prop} «${label}»`);
		};
		for (const [file, module] of Object.entries(modules))
			look(file.split("/").at(-1) as string, module.tweaks);
		for (const [name, start] of Object.entries(STARTS)) look(name, start.tweaks);
		expect(wrong).toEqual([]);
	});

	it("the code of each option compiles, and says «use client» if it needs it", () => {
		const files = new Map<string, string>();
		for (const pg of examples) {
			const start = initialState(pg);
			files.set(fileAt(pg.name), codeOf(pg, start).next);
			for (const c of pg.controls)
				if (c.kind === "content")
					for (const [i, { label }] of c.options.entries())
						files.set(
							fileAt(`${pg.name}-${c.prop}-${i}`),
							codeOf(pg, { ...start, [c.prop]: label }).next,
						);
		}
		expect(examples.map((pg) => pg.name).sort()).toEqual(Object.keys(STARTS).sort());
		expect(errorsOf(files)).toEqual([]);
		for (const [file, code] of files)
			if (/=\{(async )?\([^)]*\) =>/.test(code)) expect(code, file).toMatch(/^"use client";/);
	}, 60_000);

	it("the code of each composition compiles", () => {
		const files = new Map(
			COMPOSITIONS.map((c) => {
				const source = join(docs, `src/features/visual/examples/${COMPOSITION_FILES[c.of]}.tsx`);
				return [fileAt(c.name), compositionCode(readFileSync(source, "utf8"), c.name)];
			}),
		);
		expect(errorsOf(files)).toEqual([]);
	}, 60_000);

	it("in Astro, an icon of a component of the client goes in a file of React", () => {
		const pg = examples.find((p) => p.name === "Dropdown") ?? examples[0];
		if (!pg) throw new Error("No examples");
		const { next, astro } = codeOf(pg, initialState(pg));
		expect(next).toMatch(/^"use client";/);
		expect(next).toContain("export default function Page()");
		expect(astro).toContain("<Page client:load />");
	});
});
