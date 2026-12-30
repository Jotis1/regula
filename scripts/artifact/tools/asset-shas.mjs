// Writes `asset-shas.json` (step 4 of publishing, README.md) without copying the asset listings by hand.
//
// All the assets come from `packages/assets`. If it has not changed since the commit of the last sync
// (`lastChange.via` of the published index), each blob of the index is still the one of its asset, so it is
// assigned the sha256 of the generated asset. If it has changed, it fails: then the published assets must be listed.
//
// It does not use the `sha256` of the asset listing: the one of the strokes (Hand-drawn) does not match the repo's even
// if the file is the same (the listing gives the one of the stored file, not of what was uploaded).
//
// Usage, after a `bun run artifact:build` without `--published` (draft) from a clean tree:
//   node scripts/artifact/tools/asset-shas.mjs <published.json> <asset-shas.json> [dist-artifact]
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const [published, out, dist = "dist-artifact"] = process.argv.slice(2);
if (!published || !out) {
	console.error(
		"Uso: node scripts/artifact/tools/asset-shas.mjs <published.json> <asset-shas.json> [dist-artifact]",
	);
	process.exit(2);
}

const index = JSON.parse(readFileSync(published, "utf8"));
const via = index.lastChange?.via ?? "";
const commit = /@([0-9a-f]{7,40})$/.exec(via)?.[1];
if (!commit) {
	console.error(`El índice publicado no dice de qué commit sale (lastChange.via: "${via}").`);
	process.exit(1);
}
const changed = execFileSync(
	"git",
	[
		"diff",
		"--name-only",
		commit,
		"HEAD",
		"--",
		"packages/assets/assets",
		"packages/assets/src",
		"packages/assets/scripts",
		"packages/react/src/app-icon",
		"scripts/artifact/src/content.ts",
	],
	{
		encoding: "utf8",
	},
).trim();
if (changed) {
	console.error(
		`Lo que genera los assets ha cambiado desde ${commit}: lista los assets publicados para saber qué blobs siguen valiendo.\n${changed}`,
	);
	process.exit(1);
}

const shas = {};
const missing = [];
for (const [group, data] of Object.entries(index.assetGroups ?? {})) {
	if (group === "Logos") continue; // it does not come from the repo: the generator keeps the published ones
	for (const [name, record] of Object.entries(data.files ?? {})) {
		const file = join(dist, "project", "assets", group, name);
		if (!existsSync(file)) {
			missing.push(`${group}/${name}`);
			continue;
		}
		const blob = String(record.blob).replace(/^.*_blob\//, "");
		shas[blob] = createHash("sha256").update(readFileSync(file)).digest("hex");
	}
}
writeFileSync(out, `${JSON.stringify(shas, null, 1)}\n`);
console.log(`${Object.keys(shas).length} blobs → ${out}`);
if (missing.length)
	console.log(`Publicados que ya no salen del repo (el generador los quita):\n${missing.join("\n")}`);
