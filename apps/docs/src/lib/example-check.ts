// What is missing in the dictionaries of the examples (`example-texts.ts`), read from disk for its test and its script.

import { globSync, readFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
// biome-ignore lint/performance/noNamespaceImport: it asks for the name of every export
import * as Regula from "@jotis-me/react";
import {
	commonTexts,
	inEnglish,
	isCode,
	ownTexts,
	piecesOfCode,
	sourceInEnglish,
	type Texts,
	textsIn,
} from "./example-texts";
import { ICON_KEY } from "./playground";
import { STARTS } from "./starts/index";
import { SPANISH } from "./translation";

const SRC = join(import.meta.dirname, "..");
const PUBLIC = [
	"features/playground/**/*.{ts,tsx}",
	"features/visual/compositions.ts",
	"features/visual/examples/*-compositions.tsx",
	"components/standards/visuals/*.{ts,tsx}",
	"components/recipes/screens.tsx",
	"lib/snippet-usage.ts",
];

/** The files with texts of the examples that a public page shows, with the ones they import. */
export function exampleFiles(): string[] {
	const files = new Set(PUBLIC.flatMap((glob) => globSync(glob, { cwd: SRC })).map((f) => join(SRC, f)));
	for (const file of files)
		for (const [, path = ""] of readFileSync(file, "utf8").matchAll(
			/^(?:import (?!type).*|\} )from "(\.[^"?]+)"/gm,
		)) {
			const [found] = globSync(`${path.replace(/\.tsx?$/, "")}.{ts,tsx}`, { cwd: dirname(file) });
			// The code of the site, which has no texts of an example
			if (found && !/lib[\\/](playground|i18n|move-item|snippets)|[\\/]i18n[\\/]|in-?lang/i.test(found))
				files.add(join(dirname(file), found));
		}
	return [...files].sort();
}

/** The name of a file in the script and in the errors: its path from `src/`, without extension. */
export const exampleId = (file: string) =>
	file
		.slice(SRC.length + 1)
		.replaceAll("\\", "/")
		.replace(/\.tsx?$/, "");

const EXPORTS = new Set(Object.keys(Regula));
const TECHNICAL =
	/^(class|className|style|type|component|imports|platform|visual|figma|name of|d|viewBox|from|dateTime|src|href)$/;
/** Classes, paths, colors, numbers and other values that nobody reads. */
const isValue = (text: string) =>
	!/\p{L}{2}/u.test(text.replace(/\$\{[^}]*\}/g, "")) ||
	// The name of an icon or of a component, and a prop in a line of code
	/^([A-Z][a-z0-9]+){2,}$|^[A-Z][a-z]+\d+$|^\w+: [\w.]+,?$/.test(text) ||
	EXPORTS.has(text) ||
	/^(https?:|data:|\/|#|\.\/|var\()/.test(text) ||
	/^[a-z][A-Za-z0-9_.:/#-]*$/.test(text) ||
	(!SPANISH.test(text) &&
		text.split(/\s+/).every((t) => /^[a-z0-9@!*[\]():/.,%_&>=#'+-]+$/.test(t)) &&
		/[-:[]\S/.test(text));

const readable = (text: string, code: boolean) =>
	(code && isCode(text) ? piecesOfCode(text) : [text]).filter((t) => SPANISH.test(t) || !isValue(t));

/** The texts of a starting point; the captions of its examples come from the card. */
function textsOfValue(value: unknown, key = ""): string[] {
	if (typeof value === "string")
		return ICON_KEY.test(key) || TECHNICAL.test(key) ? [] : readable(value, true);
	if (Array.isArray(value)) return value.flatMap((v) => textsOfValue(v, key));
	if (value && typeof value === "object")
		return Object.entries(value).flatMap(([k, v]) =>
			k === "caption" && "specimens" in value ? [] : textsOfValue(v, k),
		);
	return [];
}

const textsOfSource = (source: string) =>
	textsIn(source).flatMap(({ kind, text, of = "" }) =>
		kind === "name"
			? SPANISH.test(text) && !/^[A-Z_]+$/.test(text)
				? [text]
				: []
			: kind !== "jsx" && (ICON_KEY.test(of) || TECHNICAL.test(of))
				? []
				: readable(text, kind !== "jsx"),
	);

export interface ExampleProblems {
	id: string;
	/** Texts with no English. One that stays the same goes in the dictionary too, equal on both sides. */
	missing: string[];
	/** Entries that no example has. */
	unused: string[];
	/** Spanish left in the English version. */
	spanish: string[];
}

export function exampleProblems(file: string): ExampleProblems {
	const source = readFileSync(file, "utf8").replaceAll("\r\n", "\n");
	const id = exampleId(file);
	const start = dirname(id) === "features/playground" ? STARTS[basename(id)] : undefined;
	const texts: Texts = { ...commonTexts(), ...ownTexts(file) };
	const all = [...new Set([...textsOfSource(source), ...textsOfValue(start)])];
	const whole =
		`${source}\n${JSON.stringify(start ?? "")}\n${JSON.stringify(start ?? "").replace(/\\"/g, '"')}`.replace(
			/\s+/g,
			" ",
		);
	const inUse = new Set(textsIn(source).map((t) => t.text));
	return {
		id,
		missing: all.filter((t) => !texts[t]),
		unused: Object.keys(ownTexts(file) ?? {}).filter(
			(t) =>
				!inUse.has(t) &&
				!whole.includes(t.replace(/\s+/g, " ")) &&
				!whole.includes(JSON.stringify(t).slice(1, -1).replace(/\s+/g, " ")),
		),
		spanish: [
			...textsOfSource(sourceInEnglish(source, texts)),
			...textsOfValue(inEnglish(start, texts)),
		].filter((t) => SPANISH.test(t) && !all.includes(t) && texts[t] !== t),
	};
}
