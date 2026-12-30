// Measures what each page of `dist` downloads (PRF-002), in gzip:
// - the JavaScript: the `<script src>`, the Astro islands (`component-url`, `renderer-url`) and the inline scripts with
//   `import`, plus everything they import statically. Dynamic imports are counted apart: they are not downloaded when
//   the page loads;
// - the HTML of the page itself;
// - the CSS of the style sheets it links.
// It fails if a page goes over its limit in `weight-budget.json`.
// Usage: bun run scripts/page-weight.ts [dist] [weight-budget.json]
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, posix } from "node:path";
import { gzipSync } from "node:zlib";
import { EXAMPLE_FILES } from "../src/features/visual/example-files.ts";

export interface Size {
	raw: number;
	gz: number;
}

export interface PageWeight {
	/** Path of the page, `/` or `/components/button/`. */
	page: string;
	islands: string[];
	/** What is downloaded on load. */
	static: Size & { files: number };
	/** What is only downloaded if something asks for it. */
	dynamic: Size;
	/** Each file with its weight and whether it is static or dynamic, the largest first. */
	files: { url: string; kind: "static" | "dynamic"; raw: number; gz: number }[];
	/** The HTML of the page itself. */
	html: Size;
	/** The style sheets the page links. */
	css: Size & { files: number };
}

const sizeOf = (file: string): Size => {
	const buf = readFileSync(file);
	return { raw: buf.length, gz: gzipSync(buf).length };
};

/** Files that a page loads, following their imports. */
function follow(dist: string, entries: Iterable<string>) {
	const seen = new Map<string, "static" | "dynamic">();
	const visit = (url: string, kind: "static" | "dynamic") => {
		const prev = seen.get(url);
		if (prev === "static" || prev === kind) return;
		const file = join(dist, url);
		if (!existsSync(file)) return;
		seen.set(url, kind);
		const src = readFileSync(file, "utf8");
		const resolve = (spec: string) => posix.normalize(posix.join(posix.dirname(url), spec));
		for (const m of src.matchAll(
			/(?:import|export)\s*(?:[\w*{}\s,$]*from\s*)?["'](\.{1,2}\/[^"']+\.js)["']/g,
		))
			visit(resolve(m[1] as string), kind);
		for (const m of src.matchAll(/import\(\s*["'](\.{1,2}\/[^"']+\.js)["']\s*\)/g))
			visit(resolve(m[1] as string), "dynamic");
	};
	for (const e of entries) visit(e, "static");
	return seen;
}

/**
 * Chunks of `src/features/visual/examples/` that the VisualExample islands of the page will ask for, by the `name` of
 * each one.
 */
export function exampleChunks(dist: string, html: string): string[] {
	const out: string[] = [];
	for (const m of html.matchAll(
		/component-url="([^"]*\/VisualExample\.[^"]+\.js)"[^>]*\bprops="([^"]+)"/g,
	)) {
		const props = JSON.parse((m[2] as string).replaceAll("&quot;", '"')) as { name?: [number, string] };
		const file = props.name ? EXAMPLE_FILES[props.name[1]] : undefined;
		if (!file) continue;
		const url = m[1] as string;
		const src = readFileSync(join(dist, url), "utf8");
		const chunk = src.match(
			new RegExp(`examples/${file}\\.tsx["']:\\s*\\(\\)\\s*=>[^\`"']*[\`"'](\\.{1,2}/[^\`"']+\\.js)`),
		);
		if (!chunk) throw new Error(`No encuentro el trozo de examples/${file}.tsx en ${url}`);
		out.push(posix.normalize(posix.join(posix.dirname(url), chunk[1] as string)));
	}
	return out;
}

export function weighPage(dist: string, htmlFile: string): PageWeight {
	const html = readFileSync(join(dist, htmlFile), "utf8");
	const entries = new Set<string>();
	for (const m of html.matchAll(/<script[^>]*\bsrc="([^"]+\.js)"/g)) entries.add(m[1] as string);
	for (const m of html.matchAll(/(?:component|renderer)-url="([^"]+\.js)"/g)) entries.add(m[1] as string);
	for (const m of html.matchAll(/import\s*["'](\/[^"']+\.js)["']/g)) entries.add(m[1] as string);
	// The VisualExample island then loads the examples file of its component (design D11): the page downloads that
	// chunk too, so it counts as its own
	for (const url of exampleChunks(dist, html)) entries.add(url);
	const islands = [...html.matchAll(/<astro-island[^>]*\bopts="([^"]+)"/g)].map(
		(m) => (JSON.parse((m[1] as string).replaceAll("&quot;", '"')) as { name: string }).name,
	);
	const files: PageWeight["files"] = [];
	const total = { static: { raw: 0, gz: 0, files: 0 }, dynamic: { raw: 0, gz: 0 } };
	for (const [url, kind] of follow(dist, entries)) {
		const s = sizeOf(join(dist, url));
		files.push({ url, kind, ...s });
		total[kind].raw += s.raw;
		total[kind].gz += s.gz;
		if (kind === "static") total.static.files++;
	}
	files.sort((a, b) => b.gz - a.gz);
	const page = `/${htmlFile.replace(/index\.html$/, "")}`;
	const css = { raw: 0, gz: 0, files: 0 };
	const sheets = new Set(
		[...html.matchAll(/<link[^>]*\brel="stylesheet"[^>]*>/g)]
			.map((m) => /\bhref="([^"]+\.css)"/.exec(m[0])?.[1])
			.filter((href): href is string => !!href && existsSync(join(dist, href))),
	);
	for (const href of sheets) {
		const s = sizeOf(join(dist, href));
		css.raw += s.raw;
		css.gz += s.gz;
		css.files++;
	}
	return {
		page,
		islands,
		static: total.static,
		dynamic: total.dynamic,
		files,
		html: sizeOf(join(dist, htmlFile)),
		css,
	};
}

/** All the HTML pages of `dist` (without `/visual/`, which is the comparison with the guide, or the 404). */
export function weighSite(dist: string): PageWeight[] {
	const pages: string[] = [];
	const walk = (dir: string) => {
		for (const e of readdirSync(join(dist, dir), { withFileTypes: true })) {
			const rel = posix.join(dir, e.name);
			if (e.isDirectory()) walk(rel);
			else if (e.name === "index.html") pages.push(rel);
		}
	};
	walk("");
	return pages.map((p) => weighPage(dist, p)).sort((a, b) => a.page.localeCompare(b.page));
}

export interface Budget {
	/** kB gzip of any page without an entry of its own. */
	default: number;
	/** Exact path or with `*` per segment → kB gzip. */
	pages: Record<string, number>;
}

/** Limit of a page in bytes: the exact path, if not the first pattern that matches, if not the default one.
 * The English page has the limit of the Spanish one. */
export function limitOf(budget: Budget, address: string): number {
	const page = address.replace(/^\/en\//, "/");
	const exact = budget.pages[page];
	if (exact !== undefined) return exact * 1024;
	for (const [pattern, limit] of Object.entries(budget.pages)) {
		if (!pattern.includes("*")) continue;
		const re = new RegExp(
			`^${pattern
				.split("*")
				.map((s) => s.replace(/[.+?^${}()|[\]\\]/g, "\\$&"))
				.join("[^/]+")}$`,
		);
		if (re.test(page)) return limit * 1024;
	}
	return budget.default * 1024;
}

/** What a page is weighed for, and the budget of each. */
export const KINDS = ["js", "css", "html"] as const;
export type Kind = (typeof KINDS)[number];
export type Budgets = Record<Kind, Budget>;

const LABEL: Record<Kind, string> = { js: "JS", css: "CSS", html: "HTML" };
const weightOf = (page: PageWeight, kind: Kind): number =>
	kind === "js" ? page.static.gz : kind === "css" ? page.css.gz : page.html.gz;

/** What goes over its limit: the page, of what (JS, CSS or HTML), what was measured and the limit. */
export function overBudget(pages: PageWeight[], budgets: Budgets) {
	return pages.flatMap((p) =>
		KINDS.map((kind) => ({
			page: p.page,
			kind,
			gz: weightOf(p, kind),
			limit: limitOf(budgets[kind], p.page),
		})).filter((o) => o.gz > o.limit),
	);
}

const kb = (n: number) => `${(n / 1024).toFixed(1)} kB`;

function main() {
	const dist = process.argv[2] ?? join(import.meta.dirname, "../dist");
	const budgetFile = process.argv[3] ?? join(import.meta.dirname, "../weight-budget.json");
	const budgets = JSON.parse(readFileSync(budgetFile, "utf8")) as Budgets;
	const pages = weighSite(dist);
	for (const kind of ["css", "html"] as const) {
		const top = [...pages].sort((a, b) => weightOf(b, kind) - weightOf(a, kind)).slice(0, 3);
		console.log(`${LABEL[kind]} (gzip) de las más pesadas:`);
		for (const p of top) console.log(`  ${kb(weightOf(p, kind)).padStart(9)}  ${p.page}`);
	}
	const heaviest = [...pages].sort((a, b) => b.static.gz - a.static.gz).slice(0, 8);
	console.log(`${pages.length} páginas. JS estático (gzip) de las más pesadas:`);
	for (const p of heaviest)
		console.log(`  ${kb(p.static.gz).padStart(9)}  ${p.page}  (${p.islands.length} islas)`);
	for (const p of pages.filter((x) => ["/", "/components/"].includes(x.page))) {
		console.log(
			`\n${p.page}: ${kb(p.static.gz)} gzip, ${kb(p.static.raw)} sin comprimir, ${p.static.files} archivos`,
		);
		for (const f of p.files.slice(0, 6)) console.log(`  ${kb(f.gz).padStart(9)}  ${f.kind}  ${f.url}`);
	}
	const over = overBudget(pages, budgets);
	if (!over.length) {
		console.log(`\nTodas las páginas dentro de su límite (weight-budget.json).`);
		return;
	}
	console.error(`\n${over.length} límite(s) de peso superados (weight-budget.json):`);
	for (const o of over)
		console.error(`  ${o.page}: ${LABEL[o.kind]} ${kb(o.gz)} gzip, límite ${kb(o.limit)}`);
	process.exitCode = 1;
}

if (process.argv[1]?.endsWith("page-weight.ts")) main();
