// Checks the texts in English against the Spanish ones and stores the fingerprint of those with nothing wrong. Run it
// after reading and correcting a translation: `bun run translated`, or with the start of the pieces to look at only
// those (`bun run translated standards/language`). With `--check` it stores nothing.
import { writeFileSync } from "node:fs";
import { STORED, stored, translatedCaptions, translatedPieces } from "../src/lib/translated-files";
import { fingerprint, problemsOf } from "../src/lib/translation";

const args = process.argv.slice(2);
const check = args.includes("--check");
const only = args.find((a) => a !== "--check") ?? "";
const all = translatedPieces(check ? only : "");
const prints = stored();
const captions = translatedCaptions(only);
for (const problem of captions) console.error(problem);
let wrong = captions.length;
for (const piece of all.filter((p) => p.id.startsWith(only))) {
	const problems = problemsOf(piece);
	for (const problem of problems) console.error(problem);
	if (problems.length) wrong++;
	else prints[piece.id] = fingerprint(piece.es);
}
if (check) {
	console.log(`${wrong} with something to correct`);
	process.exit(wrong ? 1 : 0);
}
// Without the pieces that are gone
const kept = all.map((p) => p.id).filter((id) => prints[id]);
writeFileSync(
	STORED,
	`${JSON.stringify(Object.fromEntries(kept.map((id) => [id, prints[id]])), null, "\t")}\n`,
);
console.log(`${kept.length} pieces up to date, ${wrong} with something to correct`);
process.exit(wrong ? 1 : 0);
