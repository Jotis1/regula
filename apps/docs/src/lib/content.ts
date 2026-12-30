// The content of the site in a language. What is not in English yet comes in Spanish: those pages are not published
// (they carry `noindex` and nothing links to them) until everything is (design D9 of site-in-english).
import { type CollectionEntry, getCollection } from "astro:content";
import type { Lang } from "../i18n";
import { areaInEnglish } from "./standards-en";

interface Translated {
	components: CollectionEntry<"components"> & {
		/** The body of the Spanish card, if this one is in English. */
		spanish?: string;
		captions?: Record<string, string>;
	};
	standards: CollectionEntry<"standards">;
}

/** The cards or the standards, each with its texts in the language and the rest of its data. */
export async function contentOf<C extends keyof Translated>(name: C, lang: Lang): Promise<Translated[C][]>;
export async function contentOf(name: keyof Translated, lang: Lang): Promise<Translated[keyof Translated][]> {
	if (name === "standards") {
		const areas = await getCollection("standards");
		if (lang === "es") return areas;
		const texts = new Map((await getCollection("standardsEn")).map((e) => [e.id, e]));
		return areas.map((area) => {
			const own = texts.get(area.id);
			return own ? { ...area, data: areaInEnglish(area.data, own.data), filePath: own.filePath } : area;
		});
	}
	const cards = await getCollection("components");
	if (lang === "es") return cards;
	const texts = new Map((await getCollection("componentsEn")).map((e) => [e.id, e]));
	return cards.map((card) => {
		const own = texts.get(card.id);
		if (!own) return card;
		const { captions, ...data } = own.data;
		return { ...card, data: { ...card.data, ...data }, body: own.body, spanish: card.body, captions };
	});
}
