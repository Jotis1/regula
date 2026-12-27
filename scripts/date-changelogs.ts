// Writes today's date under each version that `changeset version` has just added to a CHANGELOG.md, which Changesets
// leaves without one. The home of the site reads it to announce a new version for a few days.
// Usage: bun run scripts/date-changelogs.ts (part of `version-packages`)
import { execFileSync } from "node:child_process";
import { globSync, readFileSync, writeFileSync } from "node:fs";

const versionsOf = (markdown: string) => new Set(markdown.match(/^## .+$/gm));

/** `after` with `date` under every version that `before` does not have. The versions of before stay as they are. */
export function dateNewVersions(before: string, after: string, date: string): string {
	const known = versionsOf(before);
	return after.replace(/^## .+$/gm, (heading) => (known.has(heading) ? heading : `${heading}\n\n${date}`));
}

if (import.meta.main) {
	const date = new Date().toISOString().slice(0, 10);
	for (const file of globSync("packages/*/CHANGELOG.md")) {
		const path = file.replaceAll("\\", "/");
		const before = execFileSync("git", ["show", `HEAD:${path}`], { encoding: "utf8" });
		const after = readFileSync(path, "utf8");
		const dated = dateNewVersions(before, after, date);
		if (dated !== after) writeFileSync(path, dated);
	}
}
