// The content that is already in English, read from disk for its checks (the test and `scripts/translated.ts`).
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { basename, join } from "node:path";
import { parse } from "yaml";
import { captionProblems } from "./card";
import { area } from "./standards";
import { areaTexts, piecesOfArea } from "./standards-en";
import { STARTS } from "./starts";
import type { Piece } from "./translation";

const content = join(import.meta.dirname, "../content");
const text = (path: string) => readFileSync(join(content, path), "utf8").replaceAll("\r\n", "\n");

/** Where the fingerprints of the Spanish texts are. */
export const STORED = join(content, "en/translated.json");
export const stored = (): Record<string, string> => JSON.parse(readFileSync(STORED, "utf8"));

const split = (source: string) => {
	const [, front = "", body = ""] = /^---\n([\s\S]*?)\n?---\n([\s\S]*)$/.exec(source) ?? [];
	return { data: (parse(front) ?? {}) as Record<string, unknown>, body };
};

/** The front matter of a page that is read, and its body: what is data does not have a translation. */
function readable(source: string): string {
	const { data, body } = split(source);
	const { title, description, astroNote } = data;
	return [title, description, astroNote, body.trim()].filter(Boolean).join("\n\n");
}

const FOLDERS = ["components", "standards", "standards-reference", "start", "recipes"];

/** `only`: how the ones to read start (`standards/language`, `components/`); without it, all. */
export function translatedPieces(only = ""): Piece[] {
	return FOLDERS.flatMap((folder) =>
		readdirSync(join(content, "en"), { withFileTypes: true }).some((f) => f.name === folder)
			? readdirSync(join(content, "en", folder)).flatMap((file) => {
					const name = `${folder}/${file.replace(/\.\w+$/, "")}`;
					if (!name.startsWith(only) && !only.startsWith(`${name}#`)) return [];
					const [es, en] = [text(`${folder}/${file}`), text(`en/${folder}/${file}`)];
					const id = basename(file).replace(/\.\w+$/, "");
					if (folder === "standards")
						return piecesOfArea(id, area.parse(parse(es)), areaTexts.parse(parse(en)));
					return [{ id: `${folder}/${id}`, es: readable(es), en: readable(en) }];
				})
			: [],
	);
}

/** The captions of the example pairs of the cards that are not in their English card, by `captions` and letter by letter. */
export function translatedCaptions(only = ""): string[] {
	return Object.entries(STARTS).flatMap(([name, { examples = [] }]) => {
		const file = readdirSync(join(content, "components")).find((f) =>
			text(`components/${f}`).includes(`\nname: ${name}\n`),
		);
		const id = `components/${file?.replace(/\.md$/, "")}`;
		if (!id.startsWith(only) || !existsSync(join(content, `en/${id}.md`))) return [];
		const { data, body } = split(text(`en/${id}.md`));
		return captionProblems(
			examples,
			split(text(`${id}.md`)).body,
			body,
			data.captions as Record<string, string>,
		).map((problem) => `${id}: ${problem}`);
	});
}
