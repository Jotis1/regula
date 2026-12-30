// The component index (`/components/`) in the browser (design D5 and D8 of redesign-docs-site-v2): the search field
// filters the cards that the server already painted, and each screenshot removes its `Skeleton` when it loads. No
// island.

import { fold } from "./fold";
import { fill } from "./i18n";

/**
 * What is searched in a card: its name as it is read and as it is written in the code, its description and its
 * keywords.
 */
export function searchText(label: string, slug: string, description: string, keywords = ""): string {
	return fold(`${label} ${slug.replaceAll("-", "")} ${description} ${keywords}`);
}

/** The words of what was typed, without accents or capitals. */
export function queryWords(query: string): string[] {
	return fold(query).split(/\s+/).filter(Boolean);
}

/** A card matches if it contains all the words typed, in any order. */
export function matches(text: string, words: readonly string[]): boolean {
	return words.every((w) => text.includes(w));
}

/** The count that is announced while searching, with the texts that the page brings in its language. */
export function countText(shown: number, total: number, texts: { some?: string; none?: string }): string {
	return shown === 0 ? (texts.none ?? "") : fill(texts.some ?? "", { n: shown, total });
}

function readJson<T>(el: Element | null, fallback: T): T {
	try {
		return JSON.parse(el?.textContent || "") as T;
	} catch {
		return fallback;
	}
}

export function initComponentIndex(root: HTMLElement) {
	const input = root.querySelector<HTMLInputElement>("[data-index-search] input");
	const count = root.querySelector<HTMLElement>("[data-index-count]");
	const empty = root.querySelector<HTMLElement>("[data-index-empty]");
	const map = root.querySelector<HTMLElement>("[data-index-map]");
	if (!input || !count || !empty) return;
	const term = empty.querySelector<HTMLElement>("[data-index-term]");
	const keywords = readJson<Record<string, string>>(root.querySelector("[data-index-keywords]"), {});

	const groups = [...root.querySelectorAll<HTMLElement>("[data-index-group]")].map((section) => ({
		section,
		cards: [...section.querySelectorAll<HTMLElement>("[data-group] > li")].map((li) => {
			const a = li.querySelector<HTMLAnchorElement>(":scope > a");
			const slug = a?.getAttribute("href")?.split("/").at(-2) ?? "";
			const [label = "", description = ""] = [...(a?.children ?? [])].map((c) => c.textContent ?? "");
			return { li, text: searchText(label, slug, description, keywords[slug]) };
		}),
	}));
	const total = groups.reduce((n, g) => n + g.cards.length, 0);

	const apply = () => {
		const words = queryWords(input.value);
		let shown = 0;
		for (const g of groups) {
			let hits = 0;
			for (const c of g.cards) {
				const hit = matches(c.text, words);
				c.li.hidden = !hit;
				if (hit) hits++;
			}
			g.section.hidden = hits === 0;
			shown += hits;
		}
		// During a search, the map of groups steps aside: the results sit right below the search field
		if (map) map.hidden = words.length > 0;
		empty.hidden = shown > 0;
		if (term) term.textContent = input.value.trim();
		count.textContent = words.length ? countText(shown, total, count.dataset) : "";
	};
	const clear = () => {
		if (!input.value) return;
		input.value = "";
		apply();
	};

	input.addEventListener("input", apply);
	input.addEventListener("keydown", (e) => {
		if (e.key === "Escape") clear();
	});
	empty.querySelector("button")?.addEventListener("click", () => {
		clear();
		input.focus();
	});
	// The browser can bring back what was typed when going back
	if (input.value) apply();

	initSkeletons(root);
}

/**
 * Each screenshot has a `Skeleton` below it (ShowcaseImage.astro) that the image covers when it is painted. Here it is
 * removed completely on load (or on error), so that it does not keep pulsing unseen. One listener for all: `load` does
 * not bubble, but it can be captured.
 */
function initSkeletons(root: HTMLElement) {
	const done = (img: HTMLImageElement) =>
		img.closest("[data-showcase-card]")?.setAttribute("data-loaded", "");
	const onImage = (e: Event) => {
		if (e.target instanceof HTMLImageElement) done(e.target);
	};
	root.addEventListener("load", onImage, true);
	root.addEventListener("error", onImage, true);
	for (const img of root.querySelectorAll<HTMLImageElement>("[data-showcase-card] img"))
		if (img.complete && img.naturalWidth > 0) done(img);
}
