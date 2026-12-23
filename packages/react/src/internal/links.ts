// Enlaces dentro de un mensaje del chat (design D7 de add-live-interaction-pieces). Solo se marcan: el texto sigue
// siendo texto plano y nada se pinta como HTML ni se puede pulsar.

export interface TextPart {
	text: string;
	link: boolean;
}

// `http://`, `https://` o `www.`, seguido de algo que no sea espacio; el resto se recorta después.
const CANDIDATE = /(?:https?:\/\/|www\.)\S+/gi;
// Puntuación que cierra la frase y no la dirección: «mira https://jotis.me.»
const TRAILING = new Set(".,;:!?¡¿\"'»…");
// Lo mínimo para que sea una dirección: algo de nombre tras el prefijo.
const HAS_HOST = /^(?:https?:\/\/|www\.)[\p{L}\p{N}]/iu;

/** Recorta la puntuación del final; un `)` solo se queda si cierra un `(` de la propia dirección. */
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

/** Parte el texto en trozos de texto y de enlace, en orden. Sin enlaces, un solo trozo. */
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
