// Decides whether a CI run has to check code (INT-002): the heavy jobs are skipped only when every changed file is
// in SKIP_PATHS, paths no check reads. Anything else, an empty diff or a failing `git diff` means "check everything":
// the safe side is to run, and a path joins the list only through a PR with its test.
// On main it also skips them when the merged PR was tested in green with these same files.
// It also says whether the dependencies change (the audit), whether Firefox and WebKit run whole, and whether there are
// browser tests to repeat. The same rule for the three: in doubt, everything.
// Usage: bun run scripts/ci-changes.ts <base> <head>   (writes the outputs to $GITHUB_OUTPUT, or prints them)
import { appendFileSync } from "node:fs";
import { Glob } from "bun";

/**
 * Paths that no check reads. Not here: the CI itself, Turbo, Biome or the root scripts, which every job uses, or the
 * live OpenSpec files, whose typography check:dev reads (LNG-005).
 */
export const SKIP_PATHS = [
	"openspec/changes/archive/**",
	".claude/commands/**",
	".claude/skills/**",
	".agents/skills/**",
] as const;

/** What the audit reads: with none of them in a PR, a new advisory has nothing to do with it. */
const DEPENDENCY_PATHS = [
	"**/package.json",
	"bun.lock",
	"patches/**",
	"audit-exceptions.json",
	"scripts/check-audit*",
];

/**
 * Paths that change neither a component nor its tests: Firefox and WebKit pass only the tests of the site itself. Any other
 * path means all of them, also one that nobody has thought of.
 */
export const SITE_PATHS = [
	...SKIP_PATHS,
	"apps/docs/src/**",
	"apps/docs/public/**",
	"apps/docs/test/**",
	"openspec/**",
	".changeset/**",
	"*.md",
];
/** Inside them, the pages and examples that the tests of the components open. */
const TEST_PAGES = [
	"apps/docs/src/features/visual/**",
	"apps/docs/src/pages/visual/**",
	"apps/docs/src/styles/**",
];

const matcher = (paths: readonly string[]) => {
	const globs = paths.map((p) => new Glob(p));
	return (path: string) => globs.some((g) => g.match(path));
};
const isDependency = matcher(DEPENDENCY_PATHS);
const isSite = matcher(SITE_PATHS);
const isTestPage = matcher(TEST_PAGES);

/** Whether a repository path (with `/`) is one of the paths no check reads. */
export const isSkippable = matcher(SKIP_PATHS);

/** `true` when the CI has to check code: `files` is `null` if the diff could not be computed. */
export function needsCode(files: readonly string[] | null): boolean {
	if (files === null || files.length === 0) return true;
	return !files.every(isSkippable);
}

/** `true` when the audit has to run: on main always, and in a PR if it changes what the audit reads. */
export const needsAudit = (files: readonly string[] | null) => !files?.length || files.some(isDependency);

/** `true` when Firefox and WebKit run every test of theirs, and not only the ones of the site. */
export const needsAllBrowsers = (files: readonly string[] | null) =>
	!files?.length || !files.every((f) => isSite(f) && !isTestPage(f));

/** The browser tests that changed, which the CI repeats. A `.spec.ts` is always one of Playwright. */
export const changedSpecs = (files: readonly string[] | null) =>
	(files ?? []).filter((f) => f.endsWith(".spec.ts"));

/**
 * Files changed between `base` and `head` (from their merge base, as a PR shows them), in the repository at `cwd`;
 * `null` if git fails. A moved file counts with both paths: Git would only name the new one, which may be skippable.
 */
export function changedFiles(base: string, head: string, cwd?: string): string[] | null {
	// A push to main gives no base: everything is checked, because that is what gets published
	if (!base || /^0+$/.test(base)) return null;
	const diff = Bun.spawnSync(["git", "diff", "--name-only", "--no-renames", `${base}...${head}`], { cwd });
	if (diff.exitCode !== 0) return null;
	return diff.stdout
		.toString()
		.split("\n")
		.map((l) => l.trim())
		.filter(Boolean);
}

/**
 * The head of the PR that `commit` merges, if the merge left exactly the files of that head; `null` if main had moved on,
 * if it is not a merge or if git fails.
 */
export function mergedAsTested(commit: string, cwd?: string): string | null {
	const git = Bun.spawnSync(["git", "rev-parse", `${commit}^2`, `${commit}^{tree}`, `${commit}^2^{tree}`], {
		cwd,
	});
	const [head, merged, tested] = git.stdout.toString().trim().split("\n");
	return git.exitCode === 0 && head && merged && merged === tested ? head : null;
}

/** Whether the required check of a commit passed: every run of it, and at least one. */
export const passed = (conclusions: readonly (string | null)[]) =>
	conclusions.length > 0 && conclusions.every((c) => c === "success");

/** The results of the check «CI» of a commit, as GitHub gives them; none if it cannot be asked. */
function gateOf(commit: string): (string | null)[] {
	const path = `repos/{owner}/{repo}/commits/${commit}/check-runs?check_name=CI&filter=latest`;
	const jq = '[.check_runs[] | select(.app.slug == "github-actions") | .conclusion]';
	const gh = Bun.spawnSync(["gh", "api", path, "--jq", jq]);
	return gh.exitCode === 0 ? (JSON.parse(gh.stdout.toString()) as (string | null)[]) : [];
}

if (import.meta.main) {
	const [base = "", head = "HEAD"] = process.argv.slice(2);
	const files = changedFiles(base, head);
	const tested = base ? null : mergedAsTested(head);
	const repeated = tested !== null && passed(gateOf(tested));
	const code = needsCode(files) && !repeated;
	if (repeated) console.log(`The PR already passed the CI with these same files (${tested}).`);
	console.log(
		files === null
			? "No comparison with a base: everything counts as changed."
			: `${files.length} changed file(s); ${code ? "some" : "none"} outside ${SKIP_PATHS.join(", ")}.`,
	);
	const line = `code=${code}\naudit=${needsAudit(files)}\nbrowsers=${needsAllBrowsers(files) ? "all" : "site"}\nspecs=${changedSpecs(files).length > 0}\n`;
	console.log(line);
	// biome-ignore lint/suspicious/noUndeclaredEnvVars: set by GitHub Actions; no Turbo task reads it
	const output = process.env.GITHUB_OUTPUT;
	if (output) appendFileSync(output, line);
}
