// Opens or updates the version PR (release.yml) with the diff that another job calculated. That job runs dependencies
// and cannot write; this one can write, so it installs nothing, runs none of what arrives and only accepts the files
// that a version changes. Usage: node scripts/version-pr.ts <file.patch>
import { execFileSync } from "node:child_process";

const BRANCH = "changeset-release/main";
const TITLE = "chore(release): versión de los paquetes";
const ALLOWED =
	/^(\.changeset\/(pre\/)?[\w.-]+\.md|bun\.lock|packages\/[\w-]+\/(package\.json|CHANGELOG\.md))$/;

/** A changed file: its new mode (`000000` when it is deleted), its path, and its content before and after. */
export interface Change {
	mode: string;
	path: string;
	before: string;
	after: string;
}

const withoutVersion = (json: string) => JSON.stringify({ ...JSON.parse(json), version: "" });

/** Why the diff is not one of versions; empty when it is. */
export function versionProblems(changes: Change[]): string[] {
	return changes.flatMap(({ mode, path, before, after }) => {
		if (!ALLOWED.test(path)) return [`${path}: a version does not change this file`];
		if (path.startsWith(".changeset/") && mode === "000000") return [];
		// 100644 is a plain file: neither a link nor a program
		if (mode !== "100644") return [`${path}: it has mode ${mode}`];
		if (path.endsWith("package.json") && withoutVersion(before) !== withoutVersion(after))
			return [`${path}: it changes more than the version`];
		return [];
	});
}

if (import.meta.main) {
	const git = (...args: string[]) => execFileSync("git", args, { encoding: "utf8" });
	const [patch = ""] = process.argv.slice(2);
	git("apply", "--index", patch);
	const show = (ref: string) => {
		try {
			return git("show", ref);
		} catch {
			return "{}";
		}
	};
	const changes = git("diff", "--cached", "--raw", "--no-renames", "-z")
		.split("\0:")
		.join("\0")
		.split("\0")
		.filter(Boolean);
	const list: Change[] = [];
	for (let i = 0; i + 1 < changes.length; i += 2) {
		const path = changes[i + 1] ?? "";
		const mode = (changes[i] ?? "").split(" ")[1] ?? "";
		list.push({ mode, path, before: show(`HEAD:${path}`), after: show(`:${path}`) });
	}
	const problems = versionProblems(list);
	if (list.length === 0) problems.push("the diff is empty");
	if (problems.length > 0) {
		console.error(`The version PR is not opened:\n${problems.map((p) => `  - ${p}`).join("\n")}`);
		process.exit(1);
	}
	git("config", "user.name", "github-actions[bot]");
	git("config", "user.email", "41898282+github-actions[bot]@users.noreply.github.com");
	git("checkout", "-q", "-B", BRANCH);
	git("commit", "-q", "-m", TITLE);
	git("push", "--force", "origin", BRANCH);

	const versions = list
		.filter((c) => c.path.endsWith("package.json"))
		.map((c) => JSON.parse(c.after) as { name: string; version: string })
		.map(({ name, version }) => `- \`${name}@${version}\``);
	const body = `Versión de los paquetes. Al fusionarla se publican en npm:\n\n${versions.join("\n")}\n\nLo que cambia está en el \`CHANGELOG.md\` de cada paquete. Con más changesets en \`main\`, esta PR se actualiza sola.`;
	const gh = (...args: string[]) => execFileSync("gh", args, { encoding: "utf8" }).trim();
	const open = gh(
		"pr",
		"list",
		"--head",
		BRANCH,
		"--base",
		"main",
		"--json",
		"number",
		"--jq",
		".[0].number // empty",
	);
	console.log(
		open
			? gh("pr", "edit", open, "--title", TITLE, "--body", body)
			: gh("pr", "create", "--head", BRANCH, "--base", "main", "--title", TITLE, "--body", body),
	);
}
