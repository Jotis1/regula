// Standards collection: schema, labels and helpers. Kept free of `astro:content` so Vitest can validate the YAML
// files with the very same schema the build uses (design D1 of add-standards-foundation).
import { z } from "astro/zod";
import type { ReferenceSection } from "./standards-reference";

/** Code, or a specimen drawn with real components: `visual` is its name in `components/standards/visuals`. */
const example = z.union([
	z.strictObject({ caption: z.string(), lang: z.string(), code: z.string() }),
	z.strictObject({ caption: z.string(), visual: z.string() }),
]);

/** How a rule is checked. Automatic kinds name the concrete check; `review` says what the reviewer looks at. */
const verification = z.discriminatedUnion("kind", [
	z.object({ kind: z.enum(["biome", "ci", "test"]), check: z.string().min(1) }),
	z.object({ kind: z.literal("review"), review: z.string().min(1) }),
]);

export const rule = z.object({
	id: z.string().regex(/^[A-Z]{3}-\d{3}$/, "ID must look like NAM-001"),
	title: z.string(),
	/** What the index of the page says when the title is too long for it. */
	short: z.string().max(40).optional(),
	level: z.enum(["must", "should", "may"]),
	appliesTo: z.enum(["all", "app", "package"]),
	statement: z.string(),
	rationale: z.string(),
	examples: z.object({ good: z.array(example).min(1), bad: z.array(example).min(1) }),
	verification,
	/** What a framework convention forces the rule to allow: where it applies and why. */
	exceptions: z.array(z.object({ where: z.string().min(1), why: z.string().min(1) })).optional(),
});

/** A rule that is gone. Other apps still cite its ID, so it says which rule covers now what it said. */
const retired = z.strictObject({
	id: rule.shape.id,
	replacedBy: rule.shape.id,
	/** Version of Regula that retired it. */
	version: z.string().regex(/^\d+\.\d+\.\d+(-[a-z]+\.\d+)?$/),
});

export const area = z.object({
	prefix: z.string().regex(/^[A-Z]{3}$/),
	title: z.string(),
	description: z.string(),
	order: z.number(),
	rules: z.array(rule).min(1),
	retired: z.array(retired).optional(),
});

export type StandardRule = z.infer<typeof rule>;
export type StandardArea = z.infer<typeof area>;
export type StandardExample = z.infer<typeof example>;

/** RFC 2119 level, as the guide writes it. */
export const LEVEL_LABEL: Record<StandardRule["level"], string> = {
	must: "Debe",
	should: "Debería",
	may: "Puede",
};

export const APPLIES_LABEL: Record<StandardRule["appliesTo"], string> = {
	all: "Todos los proyectos",
	app: "Apps",
	package: "Paquetes publicados",
};

export const VERIFY_LABEL: Record<StandardRule["verification"]["kind"], string> = {
	biome: "Biome",
	ci: "CI",
	test: "Test",
	review: "Revisión",
};

/** `NAM-001` → `nam-001`: the anchor of a rule inside its area page. */
export const anchorOf = (id: string) => id.toLowerCase();

/** Where a rule lives: `/standards/<area>/#nam-001`. */
export const hrefOf = (areaId: string, id: string) => `/standards/${areaId}/#${anchorOf(id)}`;

/** What the cross-checks need to know about the repo; the test fills it from the real files. */
export interface CheckContext {
	/** `name` of every job and step in .github/workflows/ci.yml. */
	ciNames: ReadonlySet<string>;
	/** Text of biome.json. */
	biomeConfig: string;
	/** Whether a test file exists, by path relative to the repository root. */
	testExists: (path: string) => boolean;
	/** Names of the drawn examples of components/standards/visuals. */
	visuals: ReadonlySet<string>;
}

/**
 * Everything wrong with a set of areas, as readable messages; empty when they are fine. Covers what one rule cannot
 * see alone (repeated IDs, prefixes, areas, retired rules), that every automatic check really exists, and that every drawing a rule
 * names exists and is used.
 */
export function problemsOf(areas: { slug: string; data: unknown }[], ctx: CheckContext): string[] {
	const problems: string[] = [];
	const seen = new Map<string, string>();
	const prefixes = new Map<string, string>();
	const unused = new Set(ctx.visuals);
	const gone: (z.infer<typeof retired> & { slug: string })[] = [];
	const cites: { id: string; text: string }[] = [];
	for (const { slug, data } of areas) {
		const parsed = area.safeParse(data);
		if (!parsed.success) {
			for (const issue of parsed.error.issues)
				problems.push(`${slug}: ${issue.path.join(".")} ${issue.message}`);
			continue;
		}
		const other = prefixes.get(parsed.data.prefix);
		if (other) problems.push(`${slug}: prefix ${parsed.data.prefix} is already used by ${other}`);
		prefixes.set(parsed.data.prefix, slug);
		for (const r of parsed.data.retired ?? []) {
			if (!r.id.startsWith(`${parsed.data.prefix}-`))
				problems.push(`${r.id}: retired in ${slug}, which has the prefix ${parsed.data.prefix}`);
			if (gone.some((g) => g.id === r.id)) problems.push(`${r.id}: retired twice`);
			gone.push({ ...r, slug });
		}
		for (const r of parsed.data.rules) {
			cites.push({ id: r.id, text: JSON.stringify(r) });
			if (!r.id.startsWith(`${parsed.data.prefix}-`))
				problems.push(`${r.id}: does not start with the prefix ${parsed.data.prefix} of ${slug}`);
			const first = seen.get(r.id);
			if (first) problems.push(`${r.id}: repeated (in ${first} and ${slug})`);
			seen.set(r.id, slug);
			for (const e of [...r.examples.good, ...r.examples.bad]) {
				if (!("visual" in e)) continue;
				if (!ctx.visuals.has(e.visual)) problems.push(`${r.id}: no drawing named "${e.visual}"`);
				unused.delete(e.visual);
			}
			const v = r.verification;
			if (v.kind === "ci" && !ctx.ciNames.has(v.check))
				problems.push(`${r.id}: no job or step named "${v.check}" in ci.yml`);
			if (v.kind === "biome" && !ctx.biomeConfig.includes(v.check))
				problems.push(`${r.id}: "${v.check}" is not in biome.json`);
			if (v.kind === "test" && !ctx.testExists(v.check))
				problems.push(`${r.id}: test file ${v.check} does not exist`);
		}
	}
	for (const { id, replacedBy } of gone) {
		if (seen.has(id)) problems.push(`${id}: retired, and used by a rule of ${seen.get(id)}`);
		if (!seen.has(replacedBy)) problems.push(`${id}: replaced by ${replacedBy}, which does not exist`);
		for (const rule of cites)
			if (rule.id !== id && rule.text.includes(id))
				problems.push(`${rule.id}: cites ${id}, which is retired; cite ${replacedBy}`);
	}
	for (const name of unused) problems.push(`${name}: no rule uses this drawing`);
	return problems;
}

/** A drawing stays on the web: outside it, its caption has to be enough. */
const exampleJson = (e: StandardExample): { caption: string; lang?: string; code?: string } =>
	"visual" in e ? { caption: e.caption } : e;

/**
 * The public JSON (`/standards.json`): areas ordered by `order`, rules in file order, field names in English and
 * texts in Spanish. Deterministic: no generation date, so the build output does not change between runs.
 * `references` has the reference of each area that has one, by its id.
 */
export function standardsJson(
	entries: { id: string; data: StandardArea }[],
	version: string,
	site: string,
	references: ReadonlyMap<string, ReferenceSection[]> = new Map(),
) {
	return {
		version,
		areas: [...entries]
			.sort((a, b) => a.data.order - b.data.order)
			.map(({ id, data }) => ({
				id,
				prefix: data.prefix,
				title: data.title,
				description: data.description,
				url: new URL(`/standards/${id}/`, site).href,
				rules: data.rules.map((r) => ({
					...r,
					// Only for the index of the page
					short: undefined,
					examples: {
						good: r.examples.good.map(exampleJson),
						bad: r.examples.bad.map(exampleJson),
					},
					url: new URL(hrefOf(id, r.id), site).href,
				})),
				retired: data.retired,
				reference: references.get(id),
			})),
	};
}
