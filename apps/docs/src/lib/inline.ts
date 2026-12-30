// Text of the guide inside the composition pieces: it is escaped, what goes between backticks becomes <code>, what goes
// between double asterisks becomes <strong> and the links become <a>, as in the Markdown of the guide. Nothing else, so
// that the text is not rewritten when it is passed to a piece.

import { hrefIn, type Lang } from "../i18n";

const escapeHtml = (s: string) =>
	s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const CODE =
	"box-decoration-clone rounded-sm bg-secondary px-1 py-px font-mono text-[0.875em] text-secondary shadow-[inset_0_0_0_1px_var(--border-secondary)]";

const LINK =
	"font-semibold text-brand-secondary hover:underline focus-visible:rounded-xs focus-visible:shadow-focus-ring focus-visible:outline-none";

// **bold** and _italic_ (this one, only between spaces or punctuation, so that names_with_underscores are not touched)
const strong = (s: string) =>
	s
		.replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-primary">$1</strong>')
		.replace(/(^|[\s(])_([^_\s][^_]*?)_(?=[\s.,;:)]|$)/g, "$1<em>$2</em>");

// [text](/page/): only to the site itself, in the language of the page, or to https, never `javascript:`
const links = (s: string, lang: Lang) =>
	s.replace(
		/\[([^\]]+)\]\((\/(?!\/)[^\s)]*|#[^\s)]*|https:\/\/[^\s)]+)\)/g,
		(_, text: string, href: string) => `<a href="${hrefIn(lang, href)}" class="${LINK}">${text}</a>`,
	);

/** `text-primary` → <code>text-primary</code> and **this** → <strong>this</strong>, with the rest escaped. */
export function inline(text: string, lang: Lang = "es"): string {
	// The code is set aside with a mark and put back at the end, so that a **bold with `code` inside** is painted too
	// and the asterisks inside the code do not count.
	const codes: string[] = [];
	const marked = text
		.split("`")
		.map((part, i) => {
			if (!(i % 2)) return escapeHtml(part);
			codes.push(`<code class="${CODE}">${escapeHtml(part)}</code>`);
			// A mark from the private use area of Unicode, which does not appear in any text of the guide
			return `${codes.length - 1}`;
		})
		.join("");
	return links(strong(marked), lang).replace(/(\d+)/g, (_, n: string) => codes[Number(n)] ?? "");
}

/** A description of the JSDoc in parts: what it says first, and its list of values (lines that start with "- `"). */
export function descriptionParts(text: string): { lead: string; items: string[] } {
	const [lead = "", ...items] = `\n${text}`.split(/\n- (?=`)/);
	return { lead: lead.trim(), items };
}
