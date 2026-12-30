// Links inside a chat message (design D7 of add-live-interaction-pieces). They are only marked: the text is still plain
// text and nothing is rendered as HTML or can be pressed.

export interface TextPart {
	text: string;
	link: boolean;
}

// `http://`, `https://` or `www.`, followed by something that is not a space; the rest is trimmed afterwards.
const CANDIDATE = /(?:https?:\/\/|www\.)\S+/gi;
// Punctuation that closes the sentence and not the address: «mira https://jotis.me.»
const TRAILING = new Set(".,;:!?¡¿\"'»…");
// The minimum for it to be an address: some name after the prefix.
const HAS_HOST = /^(?:https?:\/\/|www\.)[\p{L}\p{N}]/iu;

/** Trims the punctuation at the end; a `)` only stays if it closes a `(` of the address itself. */
function trimEnd(url: string): string {
	// One pass from the end: anyone can write in a chat, and a message must not cost more than its length
	let unmatched = url.split(")").length - url.split("(").length;
	let end = url.length;
	for (; end > 0; end--) {
		const last = url[end - 1] as string;
		if (last === ")" && unmatched > 0) unmatched--;
		else if (!TRAILING.has(last)) break;
	}
	return url.slice(0, end);
}

/** Splits the text into pieces of text and of link, in order. Without links, a single piece. */
export function splitLinks(text: string): TextPart[] {
	const parts: TextPart[] = [];
	let last = 0;
	for (const m of text.matchAll(CANDIDATE)) {
		const start = m.index ?? 0;
		const url = trimEnd(m[0]);
		if (!HAS_HOST.test(url)) continue;
		if (start > last) parts.push({ text: text.slice(last, start), link: false });
		parts.push({ text: url, link: true });
		last = start + url.length;
	}
	if (last < text.length || parts.length === 0) parts.push({ text: text.slice(last), link: false });
	return parts;
}
