// The descriptions of the props in Spanish, for the tables of the site: the JSDoc is in English (LNG-001).
import es from "../data/props-es.json" with { type: "json" };

const DICTIONARY: Record<string, string> = es;

/** The text of a comment without its line wraps. The lines of a list ("- `value`: ...") stay. */
const unwrap = (text: string) => text.replace(/\s*\n(?!- `)\s*/g, " ").trim();

/**
 * The entries of the dictionary that a description uses. A prop written in several shapes of a component joins their
 * comments, one per line or more: each one is an entry. What has no entry comes back with `es: undefined`.
 */
export function entriesOf(text: string): { en: string; es: string | undefined }[] {
	const out: { en: string; es: string | undefined }[] = [];
	let lines = text.split("\n");
	while (lines.length) {
		let n = lines.length;
		while (n > 0 && !Object.hasOwn(DICTIONARY, unwrap(lines.slice(0, n).join("\n")))) n--;
		// Nothing starts here: the rest has no translation
		const en = unwrap(lines.slice(0, n || lines.length).join("\n"));
		out.push({ en, es: n ? DICTIONARY[en] : undefined });
		lines = n ? lines.slice(n) : [];
	}
	return out;
}

/** A description in Spanish. */
export const inSpanish = (text: string) =>
	entriesOf(text)
		.map((e) => e.es ?? e.en)
		.join("\n");

/** The same rows, with their descriptions in Spanish. */
export const rowsInSpanish = <T extends { description: string }>(rows: readonly T[]): T[] =>
	rows.map((r) => ({ ...r, description: inSpanish(r.description) }));
