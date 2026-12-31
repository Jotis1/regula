// What is missing to have the examples in English: `bun run examples`, or with the start of a path from `src/`
// (`bun run examples features/playground/Table`). With `--write` it leaves the missing texts in their dictionary, empty.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { exampleFiles, exampleId, exampleProblems } from "../src/lib/example-check";
import { dictionaryPath, ownTexts } from "../src/lib/example-texts";

const args = process.argv.slice(2);
const write = args.includes("--write");
const only = args.find((a) => !a.startsWith("--")) ?? "";
let wrong = 0;
for (const file of exampleFiles().filter((f) => exampleId(f).startsWith(only))) {
	const { id, missing, unused, spanish } = exampleProblems(file);
	const count = missing.length + unused.length + spanish.length;
	if (write && (missing.length || !ownTexts(file))) {
		mkdirSync(dirname(dictionaryPath(file)), { recursive: true });
		const texts = { ...ownTexts(file), ...Object.fromEntries(missing.map((t) => [t, ""])) };
		writeFileSync(dictionaryPath(file), `${JSON.stringify(texts, null, "\t")}\n`);
	}
	if (!count) continue;
	wrong += count;
	console.log(id, JSON.stringify({ missing, unused, spanish }, null, "\t"));
}
console.log(`${wrong} texts to look at`);
process.exit(wrong && !write ? 1 : 0);
