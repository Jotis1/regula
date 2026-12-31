// How the English content follows the Spanish one (design D3 and D8 of site-in-english). Each piece (a card, a rule, a
// guide) has the fingerprint of the Spanish text it was translated from: if the Spanish changes, it stops matching and
// the test names the piece. The rest are the checks that need nobody who speaks English: same code, links, figures and
// structure. `scripts/translated.ts` runs them and stores the fingerprints.
import { createHash } from "node:crypto";

export interface Piece {
	/** `components/button`, `standards/language` (its title and description) or `standards/language#LNG-001`. */
	id: string;
	es: string;
	en: string;
}

/** A dozen characters: enough not to repeat, short enough to read in a diff. */
export const fingerprint = (text: string): string =>
	createHash("sha256").update(text.replace(/\s+/g, " ").trim()).digest("hex").slice(0, 12);

/** Made-up names inside the code of the texts, which are translated with them. */
const WORDS: Readonly<Record<string, string>> = {
	abierto: "open",
	ajustes: "adjustments",
	cabecera: "header",
	cifra: "figure",
	Claro: "Light",
	claro: "light",
	Completa: "Full",
	correo: "email",
	cuota: "fee",
	descripción: "description",
	elemento: "element",
	Equipos: "Teams",
	forma: "shape",
	guardando: "saving",
	Guardado: "Saved",
	máximo: "maximum",
	mínimo: "minimum",
	nivel: "level",
	nombre: "name",
	paradas: "stops",
	precios: "pricing",
	relleno: "fill",
	Resumen: "Summary",
	si: "yes",
	socio: "member",
	Subido: "Uploaded",
	Tema: "Theme",
	tema: "theme",
	setTema: "setTheme",
	texto: "text",
	tipo: "type",
	tono: "hue",
	valor: "value",
	versión: "version",
	ámbito: "scope",
};
/** The same, for what is not one word by itself. */
const PHRASES: Readonly<Record<string, string>> = {
	"descripcion-en-kebab-case": "description-in-kebab-case",
	"Acciones de": "Actions for",
	'"Acciones"': '"Actions"',
	"Cerrar aviso": "Close notice",
	"Suscriptor de 12 meses": "12-month subscriber",
	"12-meses.png": "12-months.png",
	"Buscar <Kbd>": "Search <Kbd>",
	"/ayuda": "/help",
	"https://dominio": "https://domain",
	"#contraste": "#contrast",
	"mi-app-theme": "my-app-theme",
};

const inEnglishCode = (code: string) =>
	Object.entries(PHRASES)
		.reduce((text, [es, en]) => text.replaceAll(es, en), code)
		.replace(/\p{L}+/gu, (word) => WORDS[word] ?? word);

const FENCE = /^(`{3,})[\s\S]*?^\1$/gm;
const CODE = /`[^`\n]+`/g;
const prose = (text: string) => text.replace(FENCE, "").replace(CODE, "");

const codes = (text: string) => (text.replace(FENCE, "").match(CODE) ?? []).map(inEnglishCode);
// The anchor of a heading comes from its text, so it changes with the language; the one of a rule is its ID
const links = (text: string) =>
	[...text.matchAll(/\]\(([^)\s]+)\)/g)].map((m) => (m[1] ?? "").replace(/#(?![a-z]{3}-\d{3}$).*/, "#"));
const figures = (text: string) => prose(text).match(/\d+/g) ?? [];

/** What each block of a Markdown text is, in order: `##`, `list 3`, `table 4`, `code`, `text`. */
const shape = (text: string): string[] =>
	text
		.replace(FENCE, "```")
		.split(/\n\s*\n/)
		.map((block) => block.trim())
		.filter(Boolean)
		.map((block) => {
			const lines = block.split("\n").length;
			const heading = /^#+/.exec(block)?.[0];
			if (heading) return heading;
			if (/^(-|\d+\.) /.test(block)) return `list ${block.match(/^(-|\d+\.) /gm)?.length}`;
			if (block.startsWith("|")) return `table ${lines}`;
			if (block.startsWith("```")) return "code";
			return /^[<{]|^(import|export) /.test(block) ? "jsx" : "text";
		});

/** Words that are only Spanish and are in almost any sentence of it. */
export const SPANISH = /[«»¿¡ñ]|(?<![\p{L}"])(que|los|las|una|del|para|con|por|cuando|está|más)(?!\p{L})/iu;

const missing = (from: string[], to: string[]) => {
	const left = [...to];
	return from.filter((item) => {
		const at = left.indexOf(item);
		if (at < 0) return true;
		left.splice(at, 1);
		return false;
	});
};

/** What is wrong with a translation, as readable messages; empty when nothing is. */
export function problemsOf({ id, es, en }: Piece): string[] {
	const problems: string[] = [];
	const compare = (what: string, read: (text: string) => string[]) => {
		const [spanish, english] = [read(es), read(en)];
		const lost = missing(spanish, english);
		const extra = missing(english, spanish);
		if (lost.length) problems.push(`${id}: ${what} missing: ${lost.join(", ")}`);
		if (extra.length) problems.push(`${id}: ${what} that the Spanish does not have: ${extra.join(", ")}`);
	};
	compare("code", codes);
	compare("links", links);
	compare("figures", figures);
	if (shape(es).join() !== shape(en).join())
		problems.push(`${id}: its blocks are ${shape(en).join(", ")} and in Spanish ${shape(es).join(", ")}`);
	const text = prose(en);
	// What is between quotes is an example, which keeps its language and its characters
	const own = text.replace(/"[^"]*"/g, "");
	const left = SPANISH.exec(own)?.[0];
	if (left) problems.push(`${id}: "${left}" is still in Spanish`);
	if (/[\u00B7\u2013\u2014]/.test(own)) problems.push(`${id}: a dash or a middle dot (LNG-005)`);
	return problems;
}

/** The pieces that are not up to date: translated from another text, or never checked. */
export const outdated = (pieces: Piece[], stored: Record<string, string>): string[] =>
	pieces.filter((p) => stored[p.id] !== fingerprint(p.es)).map((p) => p.id);
