// Text search for the tools. Same normalisation and order as the site's search (src/features/search/entries.ts): no case, no
// accents, and the best match first: equal, starts with, contains in the name, is one of its other names, starts the text, contains
// elsewhere.
import { fold } from "../../lib/fold";

export { fold };

export const DEFAULT_LIMIT = 20;
export const MAX_LIMIT = 50;

export interface Searchable<T> {
	item: T;
	/** What the name is called: an ID, a component or a token name. Each form is compared as written. */
	names: string[];
	/** Other names for it, separated by spaces. A whole word or phrase of them goes before the text. */
	keywords?: string;
	/** Everything else the text can match (description, title, usage…). */
	text: string;
}

/** What an entry matches with every word of `needle`, from the best score (0) to the worst (5). */
function matches<T>(entries: readonly Searchable<T>[], needle: string): T[] {
	const words = needle.split(/\s+/);
	const ranked: { item: T; score: number }[] = [];
	for (const entry of entries) {
		const names = entry.names.map(fold);
		const keywords = ` ${fold(entry.keywords ?? "")} `;
		const text = fold(entry.text);
		const haystack = `${names.join(" ")}${keywords}${text}`;
		let score = -1;
		if (names.includes(needle)) score = 0;
		else if (names.some((n) => n.startsWith(needle))) score = 1;
		else if (names.some((n) => n.includes(needle))) score = 2;
		else if (keywords.includes(` ${needle} `)) score = 3;
		else if (words.every((w) => haystack.includes(w))) score = text.startsWith(needle) ? 4 : 5;
		if (score >= 0) ranked.push({ item: entry.item, score });
	}
	return ranked.sort((a, b) => a.score - b.score).map((m) => m.item);
}

/**
 * The items matching `query`, best first: as written and, only if that finds nothing, in singular («cards», «botones»).
 * A query of several words matches when every word is there. If nothing has them all, the ones with the most words of it
 * match, without counting those under four letters («una», «con»).
 */
export function rank<T>(entries: readonly Searchable<T>[], query: string): T[] {
	const needle = fold(query.trim());
	if (!needle) return [];
	// «tables» is «table», and «switches», «switch»
	for (const plural of [null, /(?<=\w{3})s\b/g, /(?<=\w{3})e?s\b/g]) {
		const found = matches(entries, plural ? needle.replace(plural, "") : needle);
		if (found.length) return found;
	}
	const long = needle.split(/\s+/).filter((w) => w.length > 3);
	const counted = entries.map((entry) => {
		const haystack = fold(`${entry.names.join(" ")} ${entry.keywords ?? ""} ${entry.text}`);
		return { item: entry.item, count: long.filter((w) => haystack.includes(w)).length };
	});
	const best = Math.max(1, ...counted.map((c) => c.count));
	return counted.filter((c) => c.count === best).map((c) => c.item);
}

function distance(a: string, b: string): number {
	let previous = Array.from({ length: b.length + 1 }, (_, i) => i);
	for (let i = 1; i <= a.length; i++) {
		const row = [i];
		for (let j = 1; j <= b.length; j++)
			row[j] = Math.min(
				(previous[j] as number) + 1,
				(row[j - 1] as number) + 1,
				(previous[j - 1] as number) + (a[i - 1] === b[j - 1] ? 0 : 1),
			);
		previous = row;
	}
	return previous[b.length] as number;
}

/** The names most like `query`, for an error that helps: `Botón` → `Button`. */
export function closest(query: string, names: readonly string[], count = 5): string[] {
	const needle = fold(query.trim());
	return [...names]
		.map((name) => ({ name, d: distance(needle, fold(name)) }))
		.sort((a, b) => a.d - b.d || a.name.localeCompare(b.name))
		.slice(0, count)
		.map((r) => r.name);
}
