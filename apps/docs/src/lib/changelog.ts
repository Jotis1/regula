// Historial de cambios de /changelog/ (design §10): lee los CHANGELOG.md de los paquetes que genera Changesets y
// junta las versiones. Los tres paquetes comparten versión (`fixed`), así que cada versión sale una vez, con las
// entradas de todos. Sin CHANGELOG (aún no se ha publicado nada) no hay versiones y la página muestra un estado vacío.

import { catalogComponents, slugOf } from "./catalog";
import { inline } from "./inline";

export type ChangeKind = "major" | "minor" | "patch";

export interface ChangeEntry {
	/** Los paquetes cuyo CHANGELOG la trae (`@jotis-me/react`); un changeset puede tocar varios. */
	pkgs: string[];
	kind: ChangeKind;
	/** El texto del changeset, en Markdown, sin el hash del commit. */
	text: string;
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
	// Con los mismos números, la versión final va antes que su prerrelease (1.0.0 antes que 1.0.0-beta.1)
	const [, preA = ""] = a.split(/-(.*)/);
	const [, preB = ""] = b.split(/-(.*)/);
	if (!preA || !preB) return Number(Boolean(preA)) - Number(Boolean(preB));
	return preB.localeCompare(preA, "en", { numeric: true });
};

/** Whether whoever updates may have to change their code: a major, or the mark that `VER-003` asks for. */
export const isBreaking = (entry: ChangeEntry) =>
	entry.kind === "major" || entry.text.includes("**Cambio que rompe");

/**
 * Las versiones de un CHANGELOG de Changesets (`## 0.2.0`, `### Minor Changes`, `- abc1234: texto`). Se descartan las
 * líneas "Updated dependencies" y las que solo nombran un paquete con su versión (`- @jotis-me/tokens@0.9.0`): en un
 * grupo `fixed` solo repiten la versión.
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
			const text = current
				?.map((l) => l.replace(/^ {2}/, ""))
				.join("\n")
				.trim();
			// Una subida de dependencias puede nombrar varios paquetes, uno por línea
			const bump = text?.split("\n").every((l) => DEPENDENCY_BUMP.test(l.trim().replace(/^- /, "")));
			if (kind && text && !text.startsWith("Updated dependencies") && !bump)
				entries.push({ pkgs: [pkg], kind, text });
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

/** Une los CHANGELOG de varios paquetes: cada versión una vez, de la más nueva a la más antigua. */
export function mergeChangelogs(markdowns: string[]): ChangelogVersion[] {
	const byVersion = new Map<string, Omit<ChangelogVersion, "version">>();
	for (const md of markdowns)
		for (const { version, date, pkgs, entries } of parseChangelog(md).versions) {
			// La misma entrada en varios paquetes (un changeset que los toca a todos) se muestra una sola vez
			const known = byVersion.get(version) ?? { ...(date && { date }), pkgs: [], entries: [] };
			const list = known.entries;
			known.pkgs.push(...pkgs);
			for (const e of entries) {
				const same = list.find((o) => o.text === e.text && o.kind === e.kind);
				if (same) same.pkgs.push(...e.pkgs.filter((p) => !same.pkgs.includes(p)));
				else list.push(e);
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

/** The text of an entry as HTML, with each component of the catalogue linked to its page (`Select`, `Select type="tags"`). */
export const changeHtml = (text: string): string =>
	inline(text).replace(/<code [^>]*>([A-Z]\w*)(?: [^<]*)?<\/code>/g, (code, name: string) =>
		COMPONENTS.has(name)
			? `<a href="/components/${slugOf(name)}/" class="rounded-sm underline decoration-fg-quaternary underline-offset-4 outline-none hover:decoration-fg-brand-primary focus-visible:shadow-focus-ring">${code}</a>`
			: code,
	);

/** Un elemento de lista, con sus sublistas si las lleva. */
export interface ChangeItem {
	text: string;
	items?: ChangeItem[];
}

export type ChangeBlock =
	| { type: "p"; text: string }
	| { type: "ul"; items: ChangeItem[] }
	| { type: "table"; head: string[]; rows: string[][] };

// Una fila de tabla de Markdown: `| a | b |`. La de separación (`| --- | :-: |`) no lleva texto.
const cells = (line: string) =>
	line
		.trim()
		.replace(/^\||\|$/g, "")
		.split("|")
		.map((c) => c.trim());
const isSeparator = (row: string[]) => row.every((c) => /^:?-+:?$/.test(c));

/**
 * Parte el texto de una entrada en párrafos y listas. Una línea en blanco cierra el bloque; las líneas que empiezan por
 * `- ` son los elementos de una lista (aunque vayan pegadas al párrafo que las introduce), y con más sangría que el
 * elemento de encima van en su sublista, a cualquier profundidad. Una línea sin guion que sigue a un elemento continúa
 * ese elemento. El texto se queda en Markdown: lo de dentro (`código`, **negrita**) lo pinta `inline`.
 */
export function changeBlocks(text: string): ChangeBlock[] {
	const blocks: ChangeBlock[] = [];
	// La lista abierta, como pila de niveles: la sangría de sus elementos y la lista donde van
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
		// Tablas: la primera fila es la cabecera y la de guiones se salta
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
				// Sublista del último elemento del nivel de arriba
				const parent = top.items.at(-1) as ChangeItem;
				parent.items = [item];
				stack.push({ indent, items: parent.items });
			} else top.items.push(item);
			continue;
		}
		const last = stack.at(-1)?.items.at(-1);
		if (last) {
			// Continúa el elemento más profundo abierto; si ya tiene sublista, su último elemento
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
