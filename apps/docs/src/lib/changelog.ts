// Changelog of /changelog/ (design §10): it reads the CHANGELOG.md files of the packages that Changesets generates and
// joins the versions. The three packages share a version (`fixed`), so each version comes out once, with the entries of
// all of them. Without a CHANGELOG (nothing has been published yet) there are no versions and the page shows an empty
// state.

import { catalogComponents, slugOf } from "./catalog";
import { hrefIn, type Lang } from "./i18n";
import { inline } from "./inline";

export type ChangeKind = "major" | "minor" | "patch";

export interface ChangeEntry {
	/** The packages whose CHANGELOG brings it (`@jotis-me/react`); a changeset can touch several. */
	pkgs: string[];
	kind: ChangeKind;
	/** The text of the changeset, in Markdown, without the commit hash. */
	text: string;
	/** The same in English; the entries before 0.30.0 have none. */
	en?: string;
}

export interface ChangelogVersion {
	version: string;
	/** The day it was prepared, `2027-01-05`; the versions before 0.23.0 have none. */
	date?: string;
	/** The packages published with it. */
	pkgs: string[];
	entries: ChangeEntry[];
}

const KINDS: Record<string, ChangeKind> = {
	"Major Changes": "major",
	"Minor Changes": "minor",
	"Patch Changes": "patch",
};

/** Sorts versions, the newest first. */
export const newestFirst = (a: string, b: string) => {
	const [pa, pb] = [a, b].map((v) => v.split("-")[0]?.split(".").map(Number) ?? []);
	for (let i = 0; i < 3; i++) {
		const d = (pb?.[i] ?? 0) - (pa?.[i] ?? 0);
		if (d) return d;
	}
	// With the same numbers, the final version goes before its prerelease (1.0.0 before 1.0.0-beta.1)
	const [, preA = ""] = a.split(/-(.*)/);
	const [, preB = ""] = b.split(/-(.*)/);
	if (!preA || !preB) return Number(Boolean(preA)) - Number(Boolean(preB));
	return preB.localeCompare(preA, "en", { numeric: true });
};

/** Whether whoever updates may have to change their code: a major, or the mark that `VER-003` asks for. */
export const isBreaking = (entry: ChangeEntry) =>
	entry.kind === "major" || entry.text.includes("**Cambio que rompe");

/** The line of a changeset after which the same text goes in English. */
const ENGLISH = /\n\s*\*\*English\*\*\s*\n/;

/** The text of an entry in a language; an old one is only in Spanish. */
export const textIn = (entry: ChangeEntry, lang: Lang): string =>
	lang === "en" ? (entry.en ?? entry.text) : entry.text;

/**
 * The text of an entry under a title that already says it breaks: without the mark of `VER-003` at its start, which the
 * CHANGELOG on npm and `/changes.json` do need.
 */
export const withoutMark = (text: string): string =>
	text.replace(/^\*\*(?:Cambio que rompe|Breaking change):\*\*\s*(\S)/, (_, first: string) =>
		first.toUpperCase(),
	);

/**
 * The versions of a Changesets CHANGELOG (`## 0.2.0`, `### Minor Changes`, `- abc1234: texto`). The "Updated
 * dependencies" lines are dropped, and so are those that only name a package with its version
 * (`- @jotis-me/tokens@0.9.0`): in a `fixed` group they only repeat the version.
 */
const DEPENDENCY_BUMP = /^@[\w.-]+\/[\w.-]+@\d+\.\d+\.\d+(-[\w.]+)?$/;

export function parseChangelog(markdown: string): { pkg: string; versions: ChangelogVersion[] } {
	const pkg = markdown.match(/^# (.+)$/m)?.[1]?.trim() ?? "";
	const versions: ChangelogVersion[] = [];
	for (const block of markdown.split(/^## /m).slice(1)) {
		const [heading = "", ...lines] = block.split("\n");
		const entries: ChangeEntry[] = [];
		const date = lines.find((l) => l.trim())?.match(/^\d{4}-\d{2}-\d{2}$/)?.[0];
		let kind: ChangeKind | undefined;
		let current: string[] | undefined;
		const flush = () => {
			const [text, en] = (
				current
					?.map((l) => l.replace(/^ {2}/, ""))
					.join("\n")
					.trim() ?? ""
			).split(ENGLISH);
			// A dependency bump can name several packages, one per line
			const bump = text?.split("\n").every((l) => DEPENDENCY_BUMP.test(l.trim().replace(/^- /, "")));
			if (kind && text && !text.startsWith("Updated dependencies") && !bump)
				entries.push({ pkgs: [pkg], kind, text: text.trim(), ...(en && { en: en.trim() }) });
			current = undefined;
		};
		for (const line of lines) {
			const title = line.match(/^### (.+)$/)?.[1]?.trim();
			if (title !== undefined) {
				flush();
				kind = KINDS[title];
			} else if (line.startsWith("- ")) {
				flush();
				current = [line.slice(2).replace(/^[0-9a-f]{7,40}: /, "")];
			} else if (current) current.push(line);
		}
		flush();
		versions.push({ version: heading.trim(), ...(date && { date }), pkgs: [pkg], entries });
	}
	return { pkg, versions };
}

const RANK: Record<ChangeKind, number> = { patch: 0, minor: 1, major: 2 };

/** Joins the CHANGELOG of several packages: each version once, from the newest to the oldest. */
export function mergeChangelogs(markdowns: string[]): ChangelogVersion[] {
	const byVersion = new Map<string, Omit<ChangelogVersion, "version">>();
	for (const md of markdowns)
		for (const { version, date, pkgs, entries } of parseChangelog(md).versions) {
			// The same entry in several packages (a changeset that touches them all) is shown only once
			const known = byVersion.get(version) ?? { ...(date && { date }), pkgs: [], entries: [] };
			const list = known.entries;
			known.pkgs.push(...pkgs);
			for (const e of entries) {
				const same = list.find((o) => o.text === e.text);
				if (same) {
					same.pkgs.push(...e.pkgs.filter((p) => !same.pkgs.includes(p)));
					// A changeset can be `major` in one package and `minor` in another: the highest one counts
					if (RANK[e.kind] > RANK[same.kind]) same.kind = e.kind;
				} else list.push(e);
			}
			byVersion.set(version, known);
		}
	return [...byVersion]
		.map(([version, rest]) => ({ version, ...rest }))
		.filter((v) => v.entries.length > 0)
		.sort((a, b) => newestFirst(a.version, b.version));
}

/** The last version that brings something new, which the home announces. One with only fixes does not take its place. */
export const lastWithNews = (versions: ChangelogVersion[]) =>
	versions.find((v) => v.entries.some((e) => e.kind !== "patch"));

/** Everything published under one major version, on its own page. */
export interface MajorChangelog {
	/** `0.x`. */
	label: string;
	path: string;
	versions: ChangelogVersion[];
}

/** One page per major version, the newest first: that one lives in `/changelog/`. A beta goes with its major version. */
export function byMajor(versions: ChangelogVersion[]): MajorChangelog[] {
	const majors = Map.groupBy(versions, (v) => `${v.version.split(".")[0]}.x`);
	return [...majors].map(([label, list], i) => ({
		label,
		path: i === 0 ? "/changelog/" : `/changelog/${label}/`,
		versions: list,
	}));
}

/** The name a package had on npm in a version: `assets` was called `icons` until 0.7.0. */
export const npmName = (pkg: string, version: string): string =>
	pkg === "@jotis-me/assets" && newestFirst(version, "0.8.0") > 0 ? "@jotis-me/icons" : pkg;

/** The page of a published version on npm. */
export const npmUrl = (pkg: string, version: string): string =>
	`https://www.npmjs.com/package/${npmName(pkg, version)}/v/${version}`;

const COMPONENTS = new Set(catalogComponents());

/**
 * The text of an entry as HTML, with each component of the catalogue linked to its page (`Select`, `Select type="tags"`)
 * and its links in the language of the page.
 */
export const changeHtml = (text: string, lang: Lang = "es"): string =>
	inline(text, lang).replace(/<code [^>]*>([A-Z]\w*)(?: [^<]*)?<\/code>/g, (code, name: string) =>
		COMPONENTS.has(name)
			? `<a href="${hrefIn(lang, `/components/${slugOf(name)}/`)}" class="rounded-sm underline decoration-fg-quaternary underline-offset-4 outline-none hover:decoration-fg-brand-primary focus-visible:shadow-focus-ring">${code}</a>`
			: code,
	);

/** A list item, with its sublists if it has them. */
export interface ChangeItem {
	text: string;
	items?: ChangeItem[];
}

export type ChangeBlock =
	| { type: "p"; text: string }
	| { type: "ul"; items: ChangeItem[] }
	| { type: "table"; head: string[]; rows: string[][] };

// A Markdown table row: `| a | b |`. The separator one (`| --- | :-: |`) has no text.
const cells = (line: string) =>
	line
		.trim()
		.replace(/^\||\|$/g, "")
		.split("|")
		.map((c) => c.trim());
const isSeparator = (row: string[]) => row.every((c) => /^:?-+:?$/.test(c));

/**
 * Splits the text of an entry into paragraphs and lists. A blank line closes the block; the lines that start with `- `
 * are the items of a list (even if they are right after the paragraph that introduces them), and with more indentation
 * than the item above they go in its sublist, at any depth. A line without a hyphen that follows an item continues that
 * item. The text stays in Markdown: `inline` paints what is inside (`código`, **negrita**).
 */
export function changeBlocks(text: string): ChangeBlock[] {
	const blocks: ChangeBlock[] = [];
	// The open list, as a stack of levels: the indentation of its items and the list where they go
	let stack: { indent: number; items: ChangeItem[] }[] = [];
	let para: { type: "p"; text: string } | undefined;
	let table: { type: "table"; head: string[]; rows: string[][] } | undefined;
	const close = () => {
		stack = [];
		para = undefined;
		table = undefined;
	};
	for (const line of text.split("\n")) {
		if (!line.trim()) {
			close();
			continue;
		}
		// Tables: the first row is the header and the one with hyphens is skipped
		if (line.trim().startsWith("|")) {
			const row = cells(line);
			if (!table) {
				close();
				table = { type: "table", head: row, rows: [] };
				blocks.push(table);
			} else if (!isSeparator(row)) table.rows.push(row);
			continue;
		}
		table = undefined;
		const m = line.match(/^( *)- (.*)$/);
		if (m) {
			const indent = m[1]?.length ?? 0;
			const item: ChangeItem = { text: m[2] ?? "" };
			para = undefined;
			while (stack.length > 1 && indent < (stack.at(-1)?.indent ?? 0)) stack.pop();
			const top = stack.at(-1);
			if (!top) {
				const ul: ChangeBlock = { type: "ul", items: [item] };
				blocks.push(ul);
				stack = [{ indent, items: ul.items }];
			} else if (indent > top.indent) {
				// Sublist of the last item of the level above
				const parent = top.items.at(-1) as ChangeItem;
				parent.items = [item];
				stack.push({ indent, items: parent.items });
			} else top.items.push(item);
			continue;
		}
		const last = stack.at(-1)?.items.at(-1);
		if (last) {
			// It continues the deepest open item; if it already has a sublist, its last item
			let deepest = last;
			while (deepest.items?.length) deepest = deepest.items.at(-1) as ChangeItem;
			deepest.text += ` ${line.trim()}`;
		} else if (para) para.text += ` ${line.trim()}`;
		else {
			para = { type: "p", text: line.trim() };
			blocks.push(para);
		}
	}
	return blocks;
}
