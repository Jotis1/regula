// Filter of the side navigation (SideNav.astro), in the browser. The field is the `search` of `SidebarNav`, visible
// from the first paint so that the menu does not move.
import { fold } from "./fold";

/** Extra text by which each link is found (`href` to text without accents), from the JSON tag of SideNav. */
function readKeywords(root: HTMLElement): Record<string, string> {
	try {
		return JSON.parse(root.querySelector("[data-docnav-keywords]")?.textContent || "{}");
	} catch {
		return {};
	}
}

/** Makes the filter work. Calling it twice on the same navigation does nothing. */
export function initDocNav(root: HTMLElement) {
	if (root.dataset.docnavReady) return;
	const input = root.querySelector<HTMLInputElement>("nav input");
	const empty = root.querySelector<HTMLElement>("[data-docnav-empty]");
	if (!input || !empty) return;
	root.dataset.docnavReady = "true";
	input.setAttribute("aria-keyshortcuts", "/");
	input.autocomplete = "off";
	const keywords = readKeywords(root);
	// Each link with its row (`<li>`) and what is searched in it: its text and the extra words
	const links = [...root.querySelectorAll<HTMLAnchorElement>("nav a[href]")].map((a) => ({
		a,
		row: (a.closest("li") ?? a) as HTMLElement,
		words: fold(`${a.textContent ?? ""} ${keywords[a.getAttribute("href") ?? ""] ?? ""}`),
	}));
	const groups = [...root.querySelectorAll<HTMLDetailsElement>("nav details")].map((details) => ({
		details,
		row: (details.closest("li") ?? details) as HTMLElement,
		links: links.filter((l) => details.contains(l.a)),
	}));
	// What the user opened or closed without filtering is restored when the filter is emptied
	let opened = groups.map((g) => g.details.open);

	input.addEventListener("focus", () => {
		if (!input.value) opened = groups.map((g) => g.details.open);
	});
	input.addEventListener("input", () => {
		const q = fold(input.value.trim());
		// Every word, in any order, as the component index and the site search do; no text is one empty word
		const needles = q.split(/\s+/);
		let shown = 0;
		for (const l of links) {
			const hit = needles.every((w) => l.words.includes(w));
			l.row.hidden = !hit;
			if (hit) shown++;
		}
		groups.forEach((g, i) => {
			const hits = g.links.some((l) => !l.row.hidden);
			g.row.hidden = !hits;
			g.details.open = q ? hits : (opened[i] as boolean);
		});
		empty.hidden = shown > 0;
	});
	// Typed, or restored by the browser, before this script arrived
	if (input.value) input.dispatchEvent(new Event("input"));
	listenShortcut();
}

let listening = false;
/** "/" goes to the filter of the navigation that is visible, unless the user is typing in another field. */
function listenShortcut() {
	if (listening) return;
	listening = true;
	document.addEventListener("keydown", (e) => {
		if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
		if ((e.target as HTMLElement | null)?.closest("input, textarea, select, [contenteditable]")) return;
		const input = [...document.querySelectorAll<HTMLInputElement>("[data-docnav-ready] nav input")].find(
			(i) => i.checkVisibility(),
		);
		if (!input) return;
		e.preventDefault();
		input.focus();
	});
}
