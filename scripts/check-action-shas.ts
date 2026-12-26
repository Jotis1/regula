// Checks that the SHA of every pinned action is the one of the version in its comment, in the repository of the action
// (SEC-007): a SHA alone can point to a fork or to any other code. It asks GitHub, so it is not in `check:dev`.
// Usage: bun run scripts/check-action-shas.ts   (exits 1 and names every problem)
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { Glob } from "bun";

/** The commit of a tag of a repository (`owner/repo`), or `null` if it has no such tag. */
export type CommitOf = (repo: string, tag: string) => string | null;

const PINNED = /@[0-9a-f]{40}\b/;
const WITH_VERSION = /uses:\s*["']?([\w.-]+\/[\w.-]+)[^@\s]*@([0-9a-f]{40})["']?\s+#\s*(\w[\w.+-]*)\s*$/;

export function actionProblems(files: Record<string, string>, commitOf: CommitOf): string[] {
	const out: string[] = [];
	for (const [file, text] of Object.entries(files))
		for (const line of text.split(/\r?\n/)) {
			if (!PINNED.test(line)) continue;
			const [, repo = "", sha, tag = ""] = WITH_VERSION.exec(line) ?? [];
			if (!sha) {
				out.push(
					`${file} (SEC-007): \`${line.trim()}\` has no version in a comment at the end of the line`,
				);
				continue;
			}
			const real = commitOf(repo, tag);
			if (real !== sha)
				out.push(
					`${file} (SEC-007): \`${repo}\` is pinned to ${sha}, but its ${tag} is ${real ?? "not in the repository"}`,
				);
		}
	return out;
}

const asked = new Map<string, string | null>();
/** An annotated tag has its own SHA; the commit comes in the line that ends in `^{}`. */
const fromGitHub: CommitOf = (repo, tag) => {
	const key = `${repo}@${tag}`;
	const known = asked.get(key);
	if (known !== undefined) return known;
	const ref = `refs/tags/${tag}`;
	const run = Bun.spawnSync(["git", "ls-remote", `https://github.com/${repo}`, ref, `${ref}^{}`]);
	if (run.exitCode !== 0)
		throw new Error(`Could not ask GitHub for ${key}: ${run.stderr.toString().trim()}`);
	const lines = run.stdout.toString().trim().split("\n");
	const sha = (lines.find((l) => l.endsWith("^{}")) ?? lines[0] ?? "").split("\t")[0] || null;
	asked.set(key, sha);
	return sha;
};

if (import.meta.main) {
	const root = join(import.meta.dir, "..");
	const paths = [...new Glob("**/*.{yml,yaml}").scanSync({ cwd: join(root, ".github"), dot: true })];
	const files = Object.fromEntries(
		paths.map((p) => [
			`.github/${p.replaceAll("\\", "/")}`,
			readFileSync(join(root, ".github", p), "utf8"),
		]),
	);
	const problems = actionProblems(files, fromGitHub);
	if (problems.length > 0) {
		console.error(`An action is not the version it says:\n${problems.map((p) => `  - ${p}`).join("\n")}`);
		process.exit(1);
	}
	console.log("Every pinned action is the version it says.");
}
