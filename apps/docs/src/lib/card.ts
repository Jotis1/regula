// The guide card of each component, split by label without touching its text (design §3). Each paragraph of the card
// starts with **Etiqueta.**: a dictionary decides its section, and what does not fit goes to «Detalles», with the label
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
	title: string;
	paragraphs: CardParagraph[];
}

export interface SplitCard {
	sections: CardSection[];
}

export const SECTION_TITLES: Record<CardSectionId, string> = {
	uso: "Úsalo así",
	evita: "Evita",
	accesibilidad: "Accesibilidad",
	amplia: "Amplía o difiere de la guía",
	detalles: "Detalles",
};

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

/** Splits the body of a card (Markdown, one paragraph per label) into its sections, in the order of the design. */
export function splitCard(body: string): SplitCard {
	const groups = new Map<CardSectionId, CardParagraph[]>();
	for (const raw of body
		.split(/\n\s*\n/)
		.map((p) => p.trim())
		.filter(Boolean)) {
		const m = raw.match(LABEL);
		// A paragraph without a label would be a detail without a title; today there is none, but it is not lost
		const paragraph = m
			? { label: m[1] as string, text: m[2] as string, raw }
			: { label: "", text: raw, raw };
		const section = sectionOf(paragraph.label);
		groups.set(section, [...(groups.get(section) ?? []), paragraph]);
	}
	const order: CardSectionId[] = ["uso", "evita", "accesibilidad", "amplia", "detalles"];
	return {
		sections: order
			.filter((id) => groups.has(id))
			.map((id) => ({ id, title: SECTION_TITLES[id], paragraphs: groups.get(id) as CardParagraph[] })),
	};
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
 * be read twice; a paragraph that is left empty is not painted.
 */
export function usageOf(card: SplitCard, examples: ExamplePair[] = []): Usage {
	const texts = card.sections.flatMap((s) => s.paragraphs.map((p) => p.text));
	const found = (side: ExampleSide) => texts.some((t) => t.includes(side.caption));
	const valid = examples.filter((e) => found(e.do) && found(e.dont));
	const pairs: Usage["pairs"] = { uso: [], evita: [] };
	for (const e of valid) pairs[e.section ?? "uso"].push({ do: e.do, dont: e.dont });
	if (valid.length === 0) return { pairs, card, paired: false };

	const captions = valid.flatMap((e) => [e.do.caption, e.dont.caption]);
	const trim = (p: CardParagraph): CardParagraph | undefined => {
		const text = squash(captions.reduce((t, c) => t.replace(c, ""), p.text));
		if (text === p.text) return p;
		if (!text) return undefined;
		return { label: p.label, text, raw: p.label ? `**${p.label}.** ${text}` : text, trimmed: true };
	};
	const sections = card.sections
		.map((s) => ({ ...s, paragraphs: s.paragraphs.map(trim).filter((p) => p !== undefined) }))
		.filter((s) => s.paragraphs.length > 0);
	return { pairs, card: { ...card, sections }, paired: true };
}

/** The usage sections that the page paints, for «En esta página»: with pairs, «Evita» is a separate section. */
export function usageToc(usage: Usage): { slug: string; text: string }[] {
	const has = (id: "uso" | "evita") =>
		usage.pairs[id].length > 0 || usage.card.sections.some((s) => s.id === id);
	if (!usage.paired) return has("uso") || has("evita") ? [{ slug: "uso", text: "Cuándo usarlo" }] : [];
	return [
		...(has("uso") ? [{ slug: "uso", text: "Cuándo usarlo" }] : []),
		...(has("evita") ? [{ slug: "evita", text: "Evita" }] : []),
	];
}
