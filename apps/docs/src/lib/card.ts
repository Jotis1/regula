// The guide card of each component, split by label without touching its text (design §3). Each paragraph of the card
// starts with **Etiqueta.** and can bring blocks of code: a dictionary decides its section, and what does not fit goes to «Detalles», with the label
// as its title. The props are explained by their table: no paragraph repeats them. A test checks that, in all the
// cards, each paragraph ends in a single section and unchanged.

import type { ExamplePair, ExampleSide } from "./playground";

export type CardSectionId = "uso" | "evita" | "accesibilidad" | "amplia" | "detalles";

export interface CardParagraph {
	/** The label without the bold or the final full stop: «Cuándo usarla». */
	label: string;
	/** The rest of the paragraph, after the label. */
	text: string;
	/** The whole paragraph, just as it is in the card. */
	raw: string;
	/** It lacks the sentences that are already the caption of an example card (`usageOf`). */
	trimmed?: boolean;
}

export interface CardSection {
	id: CardSectionId;
	paragraphs: CardParagraph[];
}

export interface SplitCard {
	sections: CardSection[];
}

/** The section of a label. The order matters: «Panel (ampliación sobre la guía)» is an extension, not a detail. */
export function sectionOf(label: string): CardSectionId {
	const l = label.toLowerCase();
	if (/ampliaci|diferencia/.test(l)) return "amplia";
	if (/^(evita|no|límites)$/.test(l)) return "evita";
	if (/^(accesibilidad|teclado|foco)$/.test(l)) return "accesibilidad";
	// «Cuándo…», «Uso», «Regla(s)», «Reglas del archivo», «Cuál», «Destructivas», «Una acción principal…» and the choices
	// between two components («Toggle o Checkbox»)
	if (/^(cuándo|uso$|reglas?( del archivo)?$|cuál$|destructivas$|una acción principal)/.test(l))
		return "uso";
	if (/^[A-Z][A-Za-z]* o [A-Z][A-Za-z]*$/.test(label)) return "uso";
	return "detalles";
}

const LABEL = /^\*\*(.+?)\.\*\*\s+([\s\S]*)$/;

const paragraphsOf = (body: string): CardParagraph[] =>
	body
		// What has no label, such as a block of code with its blank lines, goes with the paragraph above it
		.split(/\n\s*\n(?=\*\*)/)
		.map((p) => p.trim())
		.filter(Boolean)
		.map((raw) => {
			const m = raw.match(LABEL);
			// A paragraph without a label would be a detail without a title; today there is none, but it is not lost
			return m ? { label: m[1] as string, text: m[2] as string, raw } : { label: "", text: raw, raw };
		});

/**
 * Splits the body of a card (Markdown, one paragraph per label) into its sections, in the order of the design. With the
 * card in Spanish, `body` is its translation: each paragraph goes to the section of the Spanish one in its place.
 */
export function splitCard(body: string, spanishBody = body): SplitCard {
	const paragraphs = paragraphsOf(body);
	const spanish = paragraphsOf(spanishBody);
	if (paragraphs.length !== spanish.length)
		throw new Error(
			`The translated card has ${paragraphs.length} paragraphs and the Spanish one has ${spanish.length}: they need the same ones, in the same order.`,
		);
	const groups = new Map<CardSectionId, CardParagraph[]>();
	for (const [i, paragraph] of paragraphs.entries()) {
		const section = sectionOf((spanish[i] as CardParagraph).label);
		groups.set(section, [...(groups.get(section) ?? []), paragraph]);
	}
	const order: CardSectionId[] = ["uso", "evita", "accesibilidad", "amplia", "detalles"];
	return {
		sections: order
			.filter((id) => groups.has(id))
			.map((id) => ({ id, paragraphs: groups.get(id) as CardParagraph[] })),
	};
}

/** A paragraph in parts, in order: its texts, and its blocks of code without the fence. */
export function partsOf(text: string): { text?: string; code?: string; language?: string }[] {
	return text
		.split(/^(```\w*\n[\s\S]*?\n```)$/m)
		.map((part) => part.trim())
		.filter(Boolean)
		.map((part) => {
			const [, language, code] = /^```(\w*)\n([\s\S]*)\n```$/.exec(part) ?? [];
			return code === undefined ? { text: part } : { code, language };
		});
}

/**
 * One side of a pair already resolved against the guide card: what the starting point paints and the caption, which is
 * a sentence of the card.
 */
export interface UsagePair {
	do: ExampleSide;
	dont: ExampleSide;
}

/**
 * «Cuándo usarlo» and «Evita» of a component page: the pairs of each section and the guide card without their
 * sentences.
 */
export interface Usage {
	pairs: Record<"uso" | "evita", UsagePair[]>;
	/**
	 * The guide card without the sentences that are already the caption of an example card. Without pairs, the guide card
	 * as it is.
	 */
	card: SplitCard;
	/** There is some pair: the sections are painted with example cards and the rest of the text below. */
	paired: boolean;
}

const squash = (s: string) => s.replace(/\s{2,}/g, " ").trim();

/**
 * Joins the guide card (the text) with the pairs of the starting point (the specimens). The caption of each example
 * card is a sentence of the guide card, letter by letter: a pair whose two sentences are not in it is not painted, and
 * without pairs the guide card stays as it was. The sentences that become a caption leave their paragraph, so as not to
 * be read twice; a paragraph that is left empty is not painted. `captions` gives, by its Spanish caption, the sentence of
 * a translated card.
 */
export function usageOf(
	card: SplitCard,
	pairsOfStart: ExamplePair[] = [],
	captions: Record<string, string> = {},
): Usage {
	const said = (side: ExampleSide) => ({ ...side, caption: captions[side.caption] ?? side.caption });
	const examples = pairsOfStart.map((e) => ({ ...e, do: said(e.do), dont: said(e.dont) }));
	const texts = card.sections.flatMap((s) => s.paragraphs.map((p) => p.text));
	const found = (side: ExampleSide) => texts.some((t) => t.includes(side.caption));
	const valid = examples.filter((e) => found(e.do) && found(e.dont));
	const pairs: Usage["pairs"] = { uso: [], evita: [] };
	for (const e of valid) pairs[e.section ?? "uso"].push({ do: e.do, dont: e.dont });
	if (valid.length === 0) return { pairs, card, paired: false };

	const written = valid.flatMap((e) => [e.do.caption, e.dont.caption]);
	const trim = (p: CardParagraph): CardParagraph | undefined => {
		const cut = written.reduce((t, c) => t.replace(c, ""), p.text);
		if (cut === p.text) return p;
		const text = squash(cut);
		if (!text) return undefined;
		return { label: p.label, text, raw: p.label ? `**${p.label}.** ${text}` : text, trimmed: true };
	};
	const sections = card.sections
		.map((s) => ({ ...s, paragraphs: s.paragraphs.map(trim).filter((p) => p !== undefined) }))
		.filter((s) => s.paragraphs.length > 0);
	return { pairs, card: { ...card, sections }, paired: true };
}

/** The captions of `pairs` that a translated card leaves out: without them, its examples are not painted. */
export function captionProblems(
	pairs: ExamplePair[],
	spanish: string,
	english: string,
	captions: Record<string, string> = {},
): string[] {
	const flat = (s: string) => s.replace(/\s+/g, " ");
	return pairs
		.flatMap((p) => [p.do.caption, p.dont.caption])
		.filter(
			(caption) =>
				flat(spanish).includes(caption) && !flat(english).includes(captions[caption] ?? caption),
		)
		.map((caption) => `\`captions\` needs the English sentence, as it is in the body, of "${caption}"`);
}

/** The usage sections that the page paints, for «En esta página»: with pairs, «Evita» is a separate section. */
export function usageToc(
	usage: Usage,
	titles: { usage: string; avoid: string },
): { slug: string; text: string }[] {
	const has = (id: "uso" | "evita") =>
		usage.pairs[id].length > 0 || usage.card.sections.some((s) => s.id === id);
	if (!usage.paired) return has("uso") || has("evita") ? [{ slug: "uso", text: titles.usage }] : [];
	return [
		...(has("uso") ? [{ slug: "uso", text: titles.usage }] : []),
		...(has("evita") ? [{ slug: "evita", text: titles.avoid }] : []),
	];
}
