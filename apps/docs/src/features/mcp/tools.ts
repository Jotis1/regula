// The tools of the MCP server (spec mcp-server). Each one is a pure function of the loaded data and its arguments, so
// the tests run them without a server. Names, parameters and descriptions are in English; the texts they return are
// the guide's, in Spanish or in the language of `lang`, and every result carries the URL of its page.
import { z } from "zod";
import { COMPONENT_KEYWORDS, STANDARD_AREAS } from "../../lib/catalog";
import { newestFirst } from "../../lib/changelog";
import { kebab } from "../../lib/gallery";
import { LANGS } from "../../lib/i18n";
import { GALLERIES } from "../../lib/icons-json";
import { TOKEN_CATEGORIES } from "../../lib/tokens-json";
import type { RegulaData } from "./data";
import { closest, DEFAULT_LIMIT, fold, MAX_LIMIT, rank } from "./rank";

export interface ToolResult {
	text: string;
	isError?: boolean;
}

export interface Tool {
	name: string;
	title: string;
	description: string;
	inputSchema: z.ZodRawShape;
	/** `args` already went through `inputSchema`. */
	run: (data: RegulaData, args: Record<string, unknown>) => ToolResult;
}

/** Keeps the arguments typed from the schema; the server validates them before `run` is called. */
function defineTool<S extends z.ZodRawShape>(def: {
	name: string;
	title: string;
	description: string;
	inputSchema: S;
	run: (data: RegulaData, args: z.output<z.ZodObject<S>>) => ToolResult;
}): Tool {
	return def as unknown as Tool;
}

// Without indentation: an agent pays for each character
const ok = (value: unknown): ToolResult => ({ text: JSON.stringify(value) });
const fail = (message: string): ToolResult => ({ text: message, isError: true });

const limitParam = z
	.number()
	.int()
	.min(1)
	.max(MAX_LIMIT)
	.default(DEFAULT_LIMIT)
	.describe(`Maximum number of results (default ${DEFAULT_LIMIT}, at most ${MAX_LIMIT}).`);

/** Every tool takes it: the server adds it and loads the data of that language. */
export const langParam = z
	.enum(LANGS)
	.default("es")
	.describe("Language of the texts and of the URLs: `es` (Spanish, the original) or `en` (English).");

// Bounded: `closest` runs Levenshtein over the input, quadratic in its length
const MAX_TEXT = 200;

const queryParam = (what: string) => z.string().trim().min(1).max(MAX_TEXT).describe(what);

function page<T>(all: T[], limit: number) {
	return { total: all.length, shown: Math.min(all.length, limit), results: all.slice(0, limit) };
}

// ── standards ──────────────────────────────────────────────────────────────────────────────────────────────────────

/** The area ids, in the guide's order. From its own list, so a new area reaches the descriptions with no edit. */
export const areaIds = (areas: readonly { slug: string }[] = STANDARD_AREAS): string[] =>
	areas.map((a) => a.slug);

/** What each level means, in every answer that carries one: a recommendation read as a ban leaves no room. */
export const LEVELS =
	"`must` is mandatory: it always applies. `should` is a recommendation: you can depart from it if you have a reason, and its text says what to take care of then. `may` is optional.";

export const listStandardsDescription = (ids = areaIds()) =>
	`List the standards of the jotis.me suite, for code and for design, grouped by area, with each rule's ID, title and level: \`must\` is mandatory, \`should\` is a recommendation that you can depart from with a reason, \`may\` is optional. Without \`area\`, a short index of all of them. Filter by area id (${ids.join(", ")}) for the URL of each rule. With an area, \`detail\` adds the statement and the exceptions of each rule, and the area's reference: read it before composing a screen (\`composition\`, \`color\`, \`layout\`, \`components\`…).`;

const listStandards = defineTool({
	name: "list_standards",
	title: "List standards",
	description: listStandardsDescription(),
	inputSchema: {
		area: z.string().trim().min(1).max(MAX_TEXT).optional().describe("Area id, e.g. `git`."),
		detail: z
			.boolean()
			.default(false)
			.describe("Adds each rule's statement and exceptions, and the area's reference. Needs `area`."),
	},
	run: ({ standards }, { area, detail }) => {
		if (detail && !area)
			return fail(
				`\`detail\` needs an \`area\`. Areas: ${standards.areas.map((a) => a.id).join(", ")}.`,
			);
		// With every rule, only what is needed to choose one
		if (!area)
			return ok({
				version: standards.version,
				levels: LEVELS,
				note: "Each rule is its ID and its title. It is mandatory unless (recommendation) or (optional) follows the ID. Its page is the url of its area plus # and the ID in lowercase.",
				areas: standards.areas.map((a) => ({
					id: a.id,
					title: a.title,
					url: a.url,
					rules: a.rules.map(
						(r) =>
							`${r.id}${{ must: "", should: " (recommendation)", may: " (optional)" }[r.level]} ${r.title}`,
					),
				})),
			});
		const wanted = fold(area);
		const areas = standards.areas.filter((a) => a.id === wanted || fold(a.prefix) === wanted);
		if (!areas.length)
			return fail(
				`No standards area "${area}". Areas: ${standards.areas.map((a) => a.id).join(", ")}.`,
			);
		return ok({
			version: standards.version,
			levels: LEVELS,
			areas: areas.map((a) => ({
				id: a.id,
				title: a.title,
				description: a.description,
				url: a.url,
				rules: a.rules.map((r) => ({
					id: r.id,
					title: r.title,
					level: r.level,
					...(detail && { statement: r.statement, exceptions: r.exceptions }),
					url: r.url,
				})),
				...(detail && { reference: a.reference }),
			})),
		});
	},
});

const getStandard = defineTool({
	name: "get_standard",
	title: "Get a standard",
	description:
		"Get one standard by its ID (e.g. `GIT-001`, case-insensitive): level, who it applies to, statement, rationale, good and bad examples and how it is verified. With the ID of a retired standard, it returns the one that covers it now, and `retired` says so.",
	inputSchema: { id: queryParam("Rule ID such as `NAM-001`.") },
	run: ({ standards }, { id }) => {
		const wanted = id.toUpperCase();
		const retired = standards.areas.flatMap((a) => a.retired ?? []).find((r) => r.id === wanted);
		const current = retired?.replacedBy ?? wanted;
		for (const area of standards.areas) {
			const rule = area.rules.find((r) => r.id === current);
			if (!rule) continue;
			const note =
				retired &&
				`${retired.id} was retired in Regula ${retired.version}. This is ${current}, which covers it now: cite ${current}.`;
			return ok({
				...(retired && { retired: { ...retired, note } }),
				levels: LEVELS,
				area: area.id,
				...rule,
			});
		}
		return fail(`No standard "${id}". Use list_standards to see the IDs.`);
	},
});

// ── components ─────────────────────────────────────────────────────────────────────────────────────────────────────

const listComponents = defineTool({
	name: "list_components",
	title: "List components",
	description:
		"List the Regula components grouped as the guide groups them, with a one-line description each. Optionally filter by group id or label (e.g. `acciones`, `Formularios`).",
	inputSchema: { group: z.string().trim().min(1).max(MAX_TEXT).optional().describe("Group id or label.") },
	run: ({ components }, { group }) => {
		const wanted = group ? fold(group) : undefined;
		const groups = components.groups.filter(
			(g) => !wanted || g.id === wanted || fold(g.label) === wanted,
		);
		if (!groups.length)
			return fail(`No group "${group}". Groups: ${components.groups.map((g) => g.id).join(", ")}.`);
		const byName = new Map(components.components.map((c) => [c.name, c]));
		return ok({
			version: components.version,
			groups: groups.map((g) => ({
				id: g.id,
				label: g.label,
				description: g.description,
				components: g.components.flatMap((name) => {
					const c = byName.get(name);
					return c ? [{ name: c.name, description: c.description, url: c.url }] : [];
				}),
			})),
		});
	},
});

const getComponent = defineTool({
	name: "get_component",
	title: "Get a component",
	description:
		"Get the full card of a Regula component by name (e.g. `Button`, case-insensitive): description, usage guide, props (name, type, required, default, description), the types of the package those props use (`types`: what each one accepts and, when it is an object, its fields; `component` means it is the props of that component), the native attributes it forwards (`native`: one entry per HTML element, with that element's own attributes; the global HTML attributes, `aria-*` and events are implied), whether it needs `client:*` in Astro, and the Next.js and Astro snippets.",
	inputSchema: { name: queryParam("Component name such as `Button`.") },
	run: ({ components }, { name }) => {
		const wanted = fold(name);
		const found = components.components.find((c) => fold(c.name) === wanted || c.slug === wanted);
		if (found) return ok(found);
		const near = closest(
			name,
			components.components.map((c) => c.name),
		);
		return fail(
			`No component "${name}". Closest names: ${near.join(", ")}. Use list_components to see all.`,
		);
	},
});

// ── tokens ─────────────────────────────────────────────────────────────────────────────────────────────────────────

const searchTokens = defineTool({
	name: "search_tokens",
	title: "Search design tokens",
	description:
		"Search the design tokens by name or usage (e.g. `text-secondary`, `focus`). Each token has its category, its value (per theme, light and dark, when it changes) and what it is for. Optionally filter by category.",
	inputSchema: {
		query: queryParam("Text to look for in the token name or its usage."),
		category: z.enum(TOKEN_CATEGORIES).optional().describe("Token category."),
		limit: limitParam,
	},
	run: ({ tokens }, { query, category, limit }) => {
		const pool = tokens.tokens.filter((t) => !category || t.category === category);
		const found = rank(
			pool.map((t) => ({ item: t, names: [t.name], text: t.usage ?? "" })),
			query,
		);
		return ok({ query, ...page(found, limit) });
	},
});

// ── icons ──────────────────────────────────────────────────────────────────────────────────────────────────────────

const searchIcons = defineTool({
	name: "search_icons",
	title: "Search icons",
	description:
		"Search the icon galleries (line icons, flags, file types, payment methods, cursors) by name, in PascalCase or kebab-case (`SearchLg`, `search-lg`), or by title (a country, in the language of `lang`). Each result says how to import it.",
	inputSchema: {
		query: queryParam("Icon name or title."),
		gallery: z
			.enum(GALLERIES as [string, ...string[]])
			.optional()
			.describe("Gallery: icons, flags, files, payments or cursors."),
		limit: limitParam,
	},
	run: ({ icons }, { query, gallery, limit }) => {
		const pool = icons.entries.filter((e) => !gallery || e.gallery === gallery);
		const found = rank(
			pool.map((e) => ({ item: e, names: [e.name, kebab(e.name)], text: e.title ?? "" })),
			query,
		);
		return ok({ query, ...page(found, limit) });
	},
});

// ── changes ────────────────────────────────────────────────────────────────────────────────────────────────────────

// As it is written in a package.json: `0.16.2`, `^0.16.2`, `~0.16.2` or `v0.16.2`
const VERSION = /^[\^~v]?(\d+\.\d+\.\d+(?:-[\w.]+)?)$/;

const listChanges = defineTool({
	name: "list_changes",
	title: "List what changed since a version",
	description:
		"List what changed in Regula after the version an app uses, newest first. Call it before updating `@jotis-me/react`, `@jotis-me/tokens` or `@jotis-me/assets` in an app, with the installed version (from `node_modules` or the lockfile). `breaking` names every later version that may need changes in the app's code, whatever the filter. With `component`, only the entries that name it are listed and `skipped` says how many were left out: read them all, without the filter, before you update. The entries before 0.30.0 are only in Spanish, whatever `lang` says.",
	inputSchema: {
		from: queryParam("The version the app uses, such as `0.16.2` or `^0.16.2`."),
		component: z
			.string()
			.trim()
			.min(1)
			.max(MAX_TEXT)
			.optional()
			.describe("Component name such as `Select`, to list only the entries that name it."),
	},
	run: ({ changes, components }, { from, component }) => {
		const latest = changes.version;
		const since = VERSION.exec(from)?.[1];
		if (!since || newestFirst(since, latest) < 0)
			return fail(
				`"${from}" is not a published version. Send one such as \`0.16.2\`, up to the latest, ${latest}.`,
			);
		const later = changes.versions.filter((v) => newestFirst(since, v.version) > 0);
		const result = {
			from: since,
			latest,
			breaking: later.filter((v) => v.changes.some((c) => c.breaking)).map((v) => v.version),
		};
		if (!component) return ok({ ...result, versions: later });
		// A component that is gone is not in the catalogue, but the entries still name it as it was called
		const names = components.components.map((c) => c.name);
		const name = names.find((n) => fold(n) === fold(component)) ?? component;
		const named = (text: string) => text.split(/\W+/).includes(name);
		const versions = later
			.map((v) => ({ ...v, changes: v.changes.filter((c) => named(c.text)) }))
			.filter((v) => v.changes.length > 0);
		const count = (list: typeof later) => list.reduce((sum, v) => sum + v.changes.length, 0);
		return ok({
			...result,
			component: name,
			skipped: count(later) - count(versions),
			...(!versions.length && !names.includes(name) && { closest: closest(name, names) }),
			versions,
		});
	},
});

// ── guides ─────────────────────────────────────────────────────────────────────────────────────────────────────────

/** The recipes by type of page that there used to be, with the card that has the code of each one. */
const RETIRED_RECIPES: Readonly<Record<string, string | undefined>> = {
	"product-home": undefined,
	"local-business": undefined,
	catalogue: undefined,
	pricing: undefined,
	dashboard: undefined,
	"management-list": "Table",
	form: "Modal",
	board: "Card",
	calendar: "CalendarView",
	"live-panel": "ChatBox",
};

const getGuide = defineTool({
	name: "get_guide",
	title: "Get a guide",
	description:
		"Get a guide of the site in Markdown, with its code: how to install Regula in a new Next.js or Astro app (`install`), how to put in your brand, how to style long texts, how to update and how to connect this server. Without `name`, list them with their title, description and URL. To compose a page, read the composition standards with `list_standards`.",
	inputSchema: {
		name: z.string().trim().min(1).max(MAX_TEXT).optional().describe("Guide name such as `install`."),
	},
	run: ({ guides }, { name }) => {
		if (!name)
			return ok({ version: guides.version, guides: guides.guides.map(({ text, ...guide }) => guide) });
		const wanted = fold(name);
		const guide = guides.guides.find((g) => g.name === wanted);
		if (!guide && Object.hasOwn(RETIRED_RECIPES, wanted)) {
			const card = RETIRED_RECIPES[wanted];
			return {
				text: `There are no recipes by type of page any more: they made every page look the same. Read the composition standards, \`list_standards\` with \`area: composition\` and \`detail\`, and decide the page yourself.${card ? ` The code that \`${wanted}\` had is in the card of \`${card}\`: call \`get_component\`.` : ""}`,
			};
		}
		if (!guide)
			return fail(`No guide "${name}". Guides: ${guides.guides.map((g) => g.name).join(", ")}.`);
		// As Markdown and not inside JSON: the code reads as it is written, without escaped line breaks
		return { text: `# ${guide.title}\n\n${guide.description}\n\n${guide.url}\n\n${guide.text}` };
	},
});

// ── everything ─────────────────────────────────────────────────────────────────────────────────────────────────────

const search = defineTool({
	name: "search",
	title: "Search everything",
	description:
		"Search standards, components, tokens, icons and guides at once. Results are grouped by kind, and each one names the tool that gives its detail.",
	inputSchema: {
		query: queryParam("Text to look for."),
		limit: z
			.number()
			.int()
			.min(1)
			.max(MAX_LIMIT)
			.default(5)
			.describe("Maximum results per kind (default 5)."),
	},
	run: ({ standards, components, tokens, icons, guides }, { query, limit }) => {
		const rules = standards.areas.flatMap((a) => a.rules.map((r) => ({ area: a.id, rule: r })));
		return ok({
			query,
			standards: rank(
				rules.map((r) => ({
					item: r,
					names: [r.rule.id],
					text: `${r.rule.title} ${r.rule.statement} ${r.rule.rationale}`,
				})),
				query,
			)
				.slice(0, limit)
				.map(({ rule }) => ({
					id: rule.id,
					title: rule.title,
					level: rule.level,
					url: rule.url,
					detail: "get_standard",
				})),
			components: rank(
				components.components.map((c) => ({
					item: c,
					names: [c.name, c.slug],
					keywords: COMPONENT_KEYWORDS[c.slug],
					text: `${c.description} ${c.group?.label ?? ""}`,
				})),
				query,
			)
				.slice(0, limit)
				.map((c) => ({
					name: c.name,
					description: c.description,
					url: c.url,
					detail: "get_component",
				})),
			tokens: rank(
				tokens.tokens.map((t) => ({ item: t, names: [t.name], text: t.usage ?? "" })),
				query,
			)
				.slice(0, limit)
				.map((t) => ({
					name: t.name,
					category: t.category,
					value: t.value,
					detail: "search_tokens",
				})),
			icons: rank(
				icons.entries.map((e) => ({ item: e, names: [e.name, kebab(e.name)], text: e.title ?? "" })),
				query,
			)
				.slice(0, limit)
				.map((e) => ({
					gallery: e.gallery,
					name: e.name,
					import: e.import,
					url: e.url,
					detail: "search_icons",
				})),
			guides: rank(
				guides.guides.map((g) => ({
					item: g,
					names: [g.name],
					text: `${g.title} ${g.description} ${g.text}`,
				})),
				query,
			)
				.slice(0, limit)
				.map(({ text, ...guide }) => ({ ...guide, detail: "get_guide" })),
		});
	},
});

/** Every tool, in the order `tools/list` returns them. The `/start/mcp/` page lists them from here. */
export const TOOLS: readonly Tool[] = [
	listStandards,
	getStandard,
	listComponents,
	getComponent,
	searchTokens,
	searchIcons,
	search,
	listChanges,
	getGuide,
];
