// Code snippets of each component page. They are written once (the usage JSX) and wrapped for Next.js (server page) and
// for Astro (with `client:load` if the component is interactive).

import { join } from "node:path";
import { catalogComponents } from "./catalog";
import { astroPage, crossesAstro, isLive } from "./client-code";
import { takeOut } from "./constants";
import { dictionaryOf, inEnglish } from "./example-texts";
import type { Lang } from "./i18n";
import type { PropRow } from "./props";
import { PIECES, STATE, USAGE } from "./snippet-usage";
import { constantTypes } from "./types";

/** The use of a component, and what it can need, in the language. */
function written(name: string, lang: Lang) {
	const spanish = { usage: USAGE[name], state: STATE, pieces: PIECES };
	if (lang === "es") return spanish;
	return inEnglish(spanish, dictionaryOf(join(process.cwd(), "src/lib/snippet-usage.ts")) ?? {});
}

/** The icons that a snippet uses: `icon={Plus}`, `icon: Clock`… (names of `@untitledui/icons`). */
export function iconsOf(code: string): string[] {
	const names = new Set<string>();
	for (const m of code.matchAll(
		/\b(?:icon|iconLeading|iconTrailing|iconOnly|trailing)(?:=\{|: )([A-Z]\w*)\b/g,
	))
		names.add(m[1] as string);
	return [...names].sort();
}

/** Indents each line that is not empty with `tabs` tabs. */
const indent = (code: string, tabs: number) =>
	code
		.split("\n")
		.map((line) => (line ? "\t".repeat(tabs) + line : line))
		.join("\n");

// What a snippet imports from `@jotis-me/react` besides its own component: the catalog, plus the exports with no page.
const REACT_EXPORTS = new Set([...catalogComponents(), "NavMenu", "SidebarCards"]);
// Every logo component of `@jotis-me/assets/logos` ends like this (a test checks each one is a real export).
const LOGO = /Logo(Gray)?$/;

/** Next.js and Astro snippets of the component `name`. */
export function snippetsOf(
	name: string,
	interactive: boolean,
	rows: readonly PropRow[] = [],
	lang: Lang = "es",
): { next: string; astro: string } {
	const { usage, state: states, pieces } = written(name, lang);
	if (!usage) throw new Error(`Falta el fragmento de uso de ${name} en src/lib/snippet-usage.ts`);
	// A comment in the JSX, not a text that is painted
	const { jsx, constants } = takeOut(usage.replace(/^\/\/ (.*)$/gm, "{/* $1 */}"), constantTypes(rows));
	const uses = (names: Record<string, string>) =>
		Object.entries(names)
			.filter(([key]) => new RegExp(`\\b${key}\\b(?!["/])`).test(jsx.replace(/"[^"]*"/g, '""')))
			.map(([, code]) => code);
	const state = uses(states);
	const top = [...constants.map((c) => c.code), ...uses(pieces)];
	const code = [...top, jsx].join("\n");

	const icons = iconsOf(code);
	// What is between quotes is a text, also if it reads like a tag
	const tags = [
		...new Set(
			[...code.replace(/"[^"\n]*"|'[^'\n]*'/g, '""').matchAll(/<([A-Z]\w*)/g)].map(
				(m) => m[1] as string,
			),
		),
	].sort();
	const logos = tags.filter((t) => LOGO.test(t));
	const others = tags.filter((t) => t !== name && REACT_EXPORTS.has(t));
	if (code.includes("useToast(")) others.push("useToast");
	if (code.includes(": LinkComponent")) others.push("type LinkComponent");
	const types = [...new Set(constants.flatMap((c) => c.types))].sort().map((t) => `type ${t}`);
	const line = (names: string[], module: string) =>
		names.length ? [`import { ${names.join(", ")} } from "${module}";`] : [];
	const imports = [
		...line([name, ...others, ...types], "@jotis-me/react"),
		...line(logos, "@jotis-me/assets/logos"),
		...line(icons, "@untitledui/icons"),
	];
	const live = isLive([...state, code].join("\n"), interactive && icons.length > 0);
	const head = [
		...(live ? ['"use client";', ""] : []),
		...imports,
		...line(state.length ? ["useState"] : [], "react"),
	].join("\n");
	const blocks = top.map((block) => `${block}\n\n`).join("");
	const body = state.map((l) => `\t${l}\n`).join("");
	const next = `${head}\n\n${blocks}export default function Page() {\n${body}\treturn (\n\t\t<>\n${indent(jsx, 3)}\n\t\t</>\n\t);\n}`;

	const directive = interactive || live ? " client:load" : "";
	const astro = crossesAstro(code, live)
		? `---\n${imports.join("\n")}\n${top.map((block) => `\n${block}\n`).join("")}---\n\n${jsx.replace(new RegExp(`<${name}\\b`, "g"), `<${name}${directive}`)}`
		: astroPage(directive, lang);
	return { next, astro };
}
