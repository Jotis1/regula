// Apart from `playground.ts`, which goes to the browser: here are the starts of all the components, and a page needs one.
import type { Lang } from "./i18n";
import { starts as startsEn } from "./i18n/en/starts";
import { textsOf } from "./i18n/texts";
import { controlsOf, type Playground, type Start } from "./playground";
import type { PropRow } from "./props";
import { STARTS } from "./starts/index";

/** A value of a start with each of its texts translated: the text has to be the whole string. */
function inEnglish<T>(value: T, texts: Record<string, string>): T {
	if (typeof value === "string") return (Object.hasOwn(texts, value) ? texts[value] : value) as T;
	if (Array.isArray(value)) return value.map((v) => inEnglish(v, texts)) as T;
	if (value && typeof value === "object" && Object.getPrototypeOf(value) === Object.prototype)
		return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, inEnglish(v, texts)])) as T;
	return value;
}

/** The start of a component in a language. Without texts in English, in Spanish. */
export function startOf(name: string, lang: Lang = "es"): Start | undefined {
	const start = STARTS[name];
	const texts = lang === "en" ? startsEn[name] : undefined;
	return start && texts ? inEnglish(start, texts) : start;
}

/** The playground of a component, or `undefined` if it has no start or there is nothing to move. */
export function playgroundOf(
	name: string,
	rows: PropRow[],
	{
		lang = "es",
		...opts
	}: { interactive: boolean; dark: boolean; types?: Record<string, string>; lang?: Lang },
): Playground | undefined {
	// The example pairs are painted on the server: they do not travel in the props of the island
	const { examples: _examples, ...start } = startOf(name, lang) ?? {};
	if (!STARTS[name]) return undefined;
	const controls = controlsOf(rows, textsOf(lang).playground, start.tweaks, start.props, start.children);
	// Without controls from the props (the content controls arrive with the module of the component) there is no
	// example
	if (!controls.length && !hasContentTweaks(start)) return undefined;
	return { name, start, controls, ...opts };
}

/** A component whose controls are only of prepared content (its client module sets them). */
const hasContentTweaks = (start: Start) =>
	Object.values(start.tweaks ?? {}).some((x) => x.kind === "content");

/** Starts of each component, split by groups in `./starts/`. */
export { STARTS };
