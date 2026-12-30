// Texto de la guía dentro de las piezas de composición: se escapa, lo que va entre comillas invertidas pasa a
// <code>, lo que va entre dobles asteriscos a <strong> y los enlaces a <a>, como en el Markdown de la guía. Sin más, para que
// el texto no se reescriba al pasarlo a una pieza.

const escapeHtml = (s: string) =>
	s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const CODE =
	"box-decoration-clone rounded-sm bg-secondary px-1 py-px font-mono text-[0.875em] text-secondary shadow-[inset_0_0_0_1px_var(--border-secondary)]";

const LINK =
	"font-semibold text-brand-secondary hover:underline focus-visible:rounded-xs focus-visible:shadow-focus-ring focus-visible:outline-none";

// **negrita** y _cursiva_ (esta, solo entre espacios o signos, para no tocar nombres_con_guion_bajo)
const strong = (s: string) =>
	s
		.replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-primary">$1</strong>')
		.replace(/(^|[\s(])_([^_\s][^_]*?)_(?=[\s.,;:)]|$)/g, "$1<em>$2</em>");

// [text](/page/): only to the site itself or to https, never `javascript:`
const links = (s: string) =>
	s.replace(
		/\[([^\]]+)\]\((\/(?!\/)[^\s)]*|#[^\s)]*|https:\/\/[^\s)]+)\)/g,
		`<a href="$2" class="${LINK}">$1</a>`,
	);

/** `text-primary` → <code>text-primary</code> y **así** → <strong>así</strong>, con el resto escapado. */
export function inline(text: string): string {
	// El código se aparta con una marca y se devuelve al final, para que una **negrita con `código` dentro** también
	// se pinte y los asteriscos de dentro del código no cuenten.
	const codes: string[] = [];
	const marked = text
		.split("`")
		.map((part, i) => {
			if (!(i % 2)) return escapeHtml(part);
			codes.push(`<code class="${CODE}">${escapeHtml(part)}</code>`);
			// Una marca de uso privado de Unicode, que no sale en ningún texto de la guía
			return `${codes.length - 1}`;
		})
		.join("");
	return links(strong(marked)).replace(/(\d+)/g, (_, n: string) => codes[Number(n)] ?? "");
}

/** A description of the JSDoc in parts: what it says first, and its list of values (lines that start with "- `"). */
export function descriptionParts(text: string): { lead: string; items: string[] } {
	const [lead = "", ...items] = `\n${text}`.split(/\n- (?=`)/);
	return { lead: lead.trim(), items };
}
