// Repeats the browser tests that a PR adds or changes, so that one that fails now and then is seen in that PR (TST-004).
// Ten rounds, or the ones that fit in the time: it says how many. A round never retries: one failure is a failure.
// Usage: bun run scripts/repeat-specs.ts <base> <head>   (exits 1 with the first round that fails)
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { changedFiles, changedSpecs } from "./ci-changes";

const ROUNDS = 10;
const MINUTES = 10;

/** The changed specs of each Playwright project, by its folder. The ones that were deleted are left out. */
export function specsByProject(
	files: readonly string[],
	exists: (path: string) => boolean,
): Map<string, string[]> {
	const projects = new Map<string, string[]>();
	for (const file of changedSpecs(files).filter(exists)) {
		let dir = dirname(file);
		while (dir !== "." && !exists(`${dir}/playwright.config.ts`)) dir = dirname(dir);
		if (dir === ".") throw new Error(`${file} has no playwright.config.ts above it`);
		const own = relative(dir, file).replaceAll("\\", "/");
		projects.set(dir, [...(projects.get(dir) ?? []), own]);
	}
	return projects;
}

const code = new Bun.Transpiler({ loader: "ts" });

/** Whether a spec runs the same as before: only its comments or its format change. */
export const sameCode = (before: string, after: string): boolean =>
	code.transformSync(before) === code.transformSync(after);

/** Runs rounds until all are done or the next one would not fit. Gives how many passed, or `null` if one failed. */
export function repeat(
	round: () => boolean,
	now: () => number,
	rounds = ROUNDS,
	limit = MINUTES * 60_000,
): number | null {
	const start = now();
	for (let done = 1; done <= rounds; done++) {
		const before = now();
		if (!round()) return null;
		if (done < rounds && now() - start + (now() - before) > limit) return done;
	}
	return rounds;
}

if (import.meta.main) {
	const [base = "", head = "HEAD"] = process.argv.slice(2);
	const files = changedFiles(base, head);
	if (!files) throw new Error("Could not compare the commits");
	const root = join(import.meta.dir, "..");
	const shared = files.filter((f) => /\/e2e\/.*(?<!\.spec)\.ts$|playwright\.config\.ts$/.test(f));
	if (shared.length)
		console.log(`Shared by many tests, which are not repeated for it: ${shared.join(", ")}`);
	const git = (...args: string[]) => Bun.spawnSync(["git", ...args], { cwd: root });
	// The same base as `changedFiles`: where the branch starts. A new file is not there
	const from = git("merge-base", base, head).stdout.toString().trim();
	const changes = files.filter((file) => {
		if (!file.endsWith(".spec.ts") || !existsSync(join(root, file))) return true;
		const before = git("show", `${from}:${file}`);
		return !before.success || !sameCode(before.stdout.toString(), readFileSync(join(root, file), "utf8"));
	});
	const projects = specsByProject(changes, (path) => existsSync(join(root, path)));
	if (!projects.size) {
		console.log("Only comments or format change in the tests: there is nothing to repeat.");
		process.exit(0);
	}
	const round = () =>
		[...projects].every(([dir, specs]) => {
			console.log(`${dir}: ${specs.join(" ")}`);
			const run = Bun.spawnSync(["bunx", "playwright", "test", ...specs, "--retries=0"], {
				cwd: join(root, dir),
				stdio: ["inherit", "inherit", "inherit"],
			});
			return run.exitCode === 0;
		});
	const done = repeat(round, Date.now);
	if (done === null) {
		console.error("A new or changed test failed: it has to pass every time (TST-004).");
		process.exit(1);
	}
	console.log(
		`Passed ${done} of ${ROUNDS} times${done < ROUNDS ? `: there was no room for more in ${MINUTES} minutes` : ""}.`,
	);
}
