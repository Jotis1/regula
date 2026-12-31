// Copyable code of a composition (design D7): the function of its example taken out of the compositions file, with the
// helpers of the file that it uses and only the imports that it needs. What belongs to the site is left out: the canvas
// (`Lienzo`) and `contained`, which paints the modal inside its box; in an app the modal opens over the page.
import { join } from "node:path";
import { compositionsOf } from "../features/visual/compositions";
import { isLive } from "./client-code";
import { dictionaryOf, inEnglishText } from "./example-texts";
import type { Lang } from "./i18n";

/** The compositions of a component, with their titles in the language of the page. */
export function compositionsIn(component: string, lang: Lang) {
	const texts =
		lang === "en" ? dictionaryOf(join(process.cwd(), "src/features/visual/compositions.ts")) : {};
	return compositionsOf(component).map((c) => ({ ...c, title: inEnglishText(c.title, texts ?? {}) }));
}

interface Decl {
	name: string;
	text: string;
}

const DECL = /^(?:export )?(?:function|const) (\w+)/;

/** Named imports of the file, the type ones with their `type`, in the order in which they appear. */
function importsOf(source: string) {
	const out: { name: string; from: string }[] = [];
	for (const m of source.matchAll(/^import (type )?\{([^}]*)\} from "([^"]+)";/gm)) {
		for (const raw of (m[2] as string).split(",")) {
			const name = raw.trim();
			if (name) out.push({ name: m[1] ? `type ${name}` : name, from: m[3] as string });
		}
	}
	return out;
}

/** Top-level declarations (functions and constants), each with its text without the comments that follow it. */
function declsOf(source: string): Decl[] {
	const lines = source.split("\n");
	const starts: number[] = [];
	lines.forEach((l, i) => {
		if (DECL.test(l)) starts.push(i);
	});
	return starts.map((start, k) => {
		let end = (starts[k + 1] ?? lines.length) - 1;
		// What follows and is not code: blank lines and comments of the next block
		while (end > start && /^(\s*$|\/\*|\/\/| \*)/.test(lines[end] as string)) end--;
		return {
			name: (lines[start] as string).match(DECL)?.[1] as string,
			text: lines.slice(start, end + 1).join("\n"),
		};
	});
}

// Use as code (`{x}`, `<X`, `x(`, `...x`), not inside a text («Color de la marca»)
const uses = (text: string, name: string) =>
	new RegExp(`(?:(?<=[{(<=,:]\\s*)|(?<=\\.\\.\\.))${name}\\b`).test(text);

/** Removes the canvas of the site (and its indentation) and `contained`. */
function unwrap(text: string) {
	const out: string[] = [];
	let inside = false;
	for (const line of text.split("\n")) {
		if (/^\s*<Lienzo\b/.test(line)) {
			inside = true;
			continue;
		}
		if (/^\s*<\/Lienzo>/.test(line)) {
			inside = false;
			continue;
		}
		if (/^\s*contained$/.test(line)) continue;
		// On the same line as the tag: `<Slideout contained title="…">`
		const own = line.replace(/^(\s*<[A-Z]\w*\b.*?) contained\b/, "$1");
		out.push(inside ? own.replace(/^\t/, "") : own);
	}
	return out.join("\n");
}

export function compositionCode(source: string, name: string): string {
	const decls = declsOf(source);
	const main = decls.find((d) => d.name === `${name}Example`);
	if (!main) throw new Error(`No hay ${name}Example en el fichero de composiciones`);
	const helpers = decls.filter((d) => !d.name.endsWith("Example") && d.name !== "Lienzo");

	// The helpers that it uses, and the ones that those use
	const picked = new Set<string>();
	const pending = [main.text];
	while (pending.length) {
		const text = pending.pop() as string;
		for (const h of helpers)
			if (!picked.has(h.name) && uses(text, h.name)) {
				picked.add(h.name);
				pending.push(h.text);
			}
	}
	const body = [...helpers.filter((h) => picked.has(h.name)), main]
		.map((d) => unwrap(d.text))
		.join("\n\n")
		.replace(`function ${name}Example(`, `function ${name}(`);

	const byModule = new Map<string, string[]>();
	for (const { name: id, from } of importsOf(source))
		if (uses(body, id.replace("type ", ""))) byModule.set(from, [...(byModule.get(from) ?? []), id]);
	const imports = [...byModule].map(([from, ids]) => `import { ${ids.join(", ")} } from "${from}";`);
	const client = isLive(body, byModule.has("@untitledui/icons")) ? '"use client";\n\n' : "";
	return `${client}${imports.join("\n")}\n\n${body}\n`;
}
