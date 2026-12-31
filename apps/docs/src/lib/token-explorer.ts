// The script of the token explorer (design D6 of redesign-docs-site-v2). The server paints all the tokens, each family
// in its `section` and each token twice (row of `Table` on desktop, card below `lg`); this only hides what is not
// needed: it chooses the family, filters by name, value or usage, announces the count and makes the utility of
// `TokenSwatch` copyable with the `CopyTooltip` of the page. No islands: 241 tokens are not hydrated.
import { fold } from "./fold";
import { fill } from "./i18n";
import type { TokenStatusTexts } from "./i18n/es/tokens";
import { slide } from "./toc";

/** The count that is announced: «23 tokens de Texto», «1 de 23 tokens de Texto con «placeholder»». */
export function tokenStatus(
	t: TokenStatusTexts,
	shown: number,
	total: number,
	family: string,
	term: string,
): string {
	const some = total === 1 ? t.someOfOne : t.some;
	const all = total === 1 ? t.one : t.all;
	return fill(term ? (shown === 0 ? t.none : some) : all, { shown, total, family, term });
}

/** Whether a token (its search text, already without accents) matches what was typed. */
export function tokenMatches(search: string, term: string): boolean {
	const q = fold(term.trim());
	return !q || search.includes(q);
}

export function initTokenExplorer(): void {
	for (const root of document.querySelectorAll<HTMLElement>("[data-tokens]")) {
		const input = root.querySelector<HTMLInputElement>("[data-tokens-filter] input");
		const status = root.querySelector<HTMLElement>("[data-tokens-status]");
		const empty = root.querySelector<HTMLElement>("[data-tokens-empty]");
		const tabs = [...root.querySelectorAll<HTMLAnchorElement>('[data-tokens-families] a[href^="#"]')];
		const families = [...root.querySelectorAll<HTMLElement>("[data-token-family]")].map((section) => {
			// The row and the card of a token go in the same order: the card carries the search text
			const cards = [...section.querySelectorAll<HTMLElement>("[data-token-search]")];
			const rows = [...section.querySelectorAll<HTMLElement>("tbody tr")];
			const tab = tabs.find((a) => a.hash === `#${section.id}`);
			return { section, cards, rows, tab, count: tab?.querySelector("span:not([aria-hidden])") };
		});
		if (!input || !status || !empty || !families.length || !root.dataset.status) continue;
		const texts: TokenStatusTexts = JSON.parse(root.dataset.status);

		let current = families.find((f) => f.tab?.hasAttribute("aria-current")) ?? families[0];
		const apply = () => {
			const term = input.value.trim();
			for (const f of families) {
				let shown = 0;
				f.cards.forEach((card, i) => {
					const hit = tokenMatches(card.dataset.tokenSearch ?? "", term);
					card.hidden = !hit;
					const row = f.rows[i];
					if (row) row.hidden = !hit;
					if (hit) shown++;
				});
				// The tab of each family says how many match, to know where to look
				if (f.count) f.count.textContent = String(shown);
				if (f.tab) {
					if (f === current) f.tab.setAttribute("aria-current", "location");
					else f.tab.removeAttribute("aria-current");
				}
				f.section.toggleAttribute("data-collapsed", f !== current || shown === 0);
				if (f !== current) continue;
				const label = f.section.dataset.label ?? "";
				status.textContent = tokenStatus(texts, shown, f.cards.length, label, term);
				empty.hidden = shown > 0;
				for (const [slot, text] of [
					["[data-tokens-term]", term],
					["[data-tokens-family-name]", label],
				] as const) {
					const el = empty.querySelector(slot);
					if (el) el.textContent = text;
				}
			}
		};

		for (const f of families)
			f.tab?.addEventListener("click", (event) => {
				// Without JavaScript the link goes to its family; with it, it switches the family without moving the
				// page
				event.preventDefault();
				const before = current?.tab;
				current = f;
				if (before && f.tab && before !== f.tab)
					requestAnimationFrame(() => f.tab && slide(before, f.tab));
				history.replaceState(null, "", f.tab?.hash);
				apply();
			});
		input.addEventListener("input", apply);
		empty.querySelector("[data-tokens-clear]")?.addEventListener("click", () => {
			input.value = "";
			apply();
			input.focus();
		});
		// `TokenSwatch` is painted on the server, so its button brings nothing that copies: when it is pressed, it gets
		// `data-copy` with its utility, and the `CopyTooltip` of the page, which listens on the document, copies it and
		// says so
		root.addEventListener("click", (event) => {
			const button = (event.target as Element | null)?.closest<HTMLElement>("[data-layout] button");
			if (button && !button.dataset.copy) button.dataset.copy = button.textContent ?? "";
		});

		// A link to a family (`/standards/color/#tokens-bg`) opens it, with the filter and the tabs in view
		const open = () => {
			const linked = families.find((f) => `#${f.section.id}` === location.hash);
			if (!linked) return;
			current = linked;
			apply();
			// Its `scroll-margin-top` leaves room for the filter and the tabs
			linked.section.scrollIntoView();
		};
		addEventListener("hashchange", open);
		if (input.value) apply();
		open();
	}
}
