// The content that is already in English, read from disk for its checks (the test and `scripts/translated.ts`).
import { readdirSync, readFileSync } from "node:fs";
import { basename, join } from "node:path";
import { parse } from "yaml";
import { area } from "./standards";
import { areaTexts, piecesOfArea } from "./standards-en";
import type { Piece } from "./translation";

const content = join(import.meta.dirname, "../content");
const text = (path: string) => readFileSync(join(content, path), "utf8").replaceAll("\r\n", "\n");

/** Where the fingerprints of the Spanish texts are. */
export const STORED = join(content, "en/translated.json");
export const stored = (): Record<string, string> => JSON.parse(readFileSync(STORED, "utf8"));

/** The front matter of a page that is read, and its body: what is data does not have a translation. */
function readable(source: string): string {
	const [, front = "", body = ""] = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(source) ?? [];
	const { title, description, astroNote } = parse(front) as Record<string, string | undefined>;
	return [title, description, astroNote, body.trim()].filter(Boolean).join("\n\n");
}

export function translatedPieces(): Piece[] {
	return ["components", "standards", "start", "recipes"].flatMap((folder) =>
		readdirSync(join(content, "en"), { withFileTypes: true }).some((f) => f.name === folder)
			? readdirSync(join(content, "en", folder)).flatMap((file) => {
					const [es, en] = [text(`${folder}/${file}`), text(`en/${folder}/${file}`)];
					const id = basename(file).replace(/\.\w+$/, "");
					if (folder === "standards")
						return piecesOfArea(id, area.parse(parse(es)), areaTexts.parse(parse(en)));
					return [{ id: `${folder}/${id}`, es: readable(es), en: readable(en) }];
				})
			: [],
	);
}
