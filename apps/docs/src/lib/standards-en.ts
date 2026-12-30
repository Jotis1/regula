// The standards in English: only their texts, by the ID of each rule. The rest (level, scope, check, drawings) always
// comes from the Spanish file, so it cannot say something else.
import { z } from "astro/zod";
import type { StandardArea, StandardExample, StandardRule } from "./standards";
import type { Piece } from "./translation";

/** The caption of an example, and its code if the Spanish one has texts to translate. */
const example = z.union([z.string(), z.strictObject({ caption: z.string(), code: z.string() })]);

const ruleTexts = z.strictObject({
	title: z.string(),
	short: z.string().max(40).optional(),
	statement: z.string(),
	rationale: z.string(),
	good: z.array(example),
	bad: z.array(example),
	/** What the reviewer looks at, in the rules that a person checks. */
	review: z.string().optional(),
	exceptions: z.array(z.strictObject({ where: z.string(), why: z.string() })).optional(),
});

export const areaTexts = z.strictObject({
	title: z.string(),
	description: z.string(),
	rules: z.record(z.string(), ruleTexts),
});
export type AreaTexts = z.infer<typeof areaTexts>;
type RuleTexts = z.infer<typeof ruleTexts>;

const captionOf = (e: z.infer<typeof example>) => (typeof e === "string" ? e : e.caption);

function sameLength(id: string, what: string, es: readonly unknown[], en: readonly unknown[]) {
	if (es.length !== en.length)
		throw new Error(`${id}: ${en.length} ${what} in English and ${es.length} in Spanish`);
}

function ruleInEnglish(rule: StandardRule, texts: RuleTexts): StandardRule {
	const examples = (side: "good" | "bad"): StandardExample[] => {
		sameLength(rule.id, `${side} examples`, rule.examples[side], texts[side]);
		return rule.examples[side].map((e, i) => {
			const own = texts[side][i] as z.infer<typeof example>;
			const code = typeof own === "string" ? undefined : own.code;
			return { ...e, caption: captionOf(own), ...(code && "code" in e && { code }) };
		});
	};
	const v = rule.verification;
	if (v.kind === "review" && !texts.review) throw new Error(`${rule.id}: its \`review\` is not in English`);
	sameLength(rule.id, "exceptions", rule.exceptions ?? [], texts.exceptions ?? []);
	return {
		...rule,
		title: texts.title,
		short: texts.short,
		statement: texts.statement,
		rationale: texts.rationale,
		examples: { good: examples("good"), bad: examples("bad") },
		verification: v.kind === "review" ? { ...v, review: texts.review as string } : v,
		exceptions: texts.exceptions,
	};
}

/** An area with its texts in English. It throws if a rule is missing or is left over. */
export function areaInEnglish(area: StandardArea, texts: AreaTexts): StandardArea {
	const ids = area.rules.map((r) => r.id);
	for (const id of Object.keys(texts.rules))
		if (!ids.includes(id)) throw new Error(`${id}: in English, and not in Spanish`);
	return {
		...area,
		title: texts.title,
		description: texts.description,
		rules: area.rules.map((rule) => {
			const own = texts.rules[rule.id];
			if (!own) throw new Error(`${rule.id}: not in English`);
			return ruleInEnglish(rule, own);
		}),
	};
}

/** The texts of a rule that are read, one per block, for the checks of its translation. */
const read = (r: StandardRule) =>
	[
		r.title,
		r.statement,
		r.rationale,
		...[...r.examples.good, ...r.examples.bad].map((e) => e.caption),
		...(r.verification.kind === "review" ? [r.verification.review] : []),
		...(r.exceptions ?? []).flatMap((e) => [e.where, e.why]),
	]
		.map((text) => text.trim())
		.join("\n\n");

/** The pieces of an area: its title and description, and each rule on its own. */
export function piecesOfArea(id: string, es: StandardArea, texts: AreaTexts): Piece[] {
	const en = areaInEnglish(es, texts);
	return [
		{
			id: `standards/${id}`,
			es: `${es.title}\n\n${es.description}`,
			en: `${en.title}\n\n${en.description}`,
		},
		...es.rules.map((rule, i) => ({
			id: `standards/${id}#${rule.id}`,
			es: read(rule),
			en: read(en.rules[i] as StandardRule),
		})),
	];
}
