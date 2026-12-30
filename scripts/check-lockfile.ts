// Checks where the dependencies come from (SEC-013) before anything is installed: the CI runs it in a job that installs
// nothing, so no package of the lockfile can change the result. It only imports Node and Bun modules.
// Usage: bun run scripts/check-lockfile.ts   (exits 1 and names every problem)
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { Glob } from "bun";

type Json = Record<string, unknown>;
type Lists = Partial<Record<(typeof LISTS)[number], Record<string, string>>>;
export type Manifest = Lists & { workspaces?: string[]; overrides?: Json; resolutions?: Json };
export interface Sources {
	/** Every `package.json` of the repo, by path. */
	manifests: Record<string, Manifest>;
	/** The text of `bun.lock`: the parsed object hides what is repeated. */
	lock: string;
	/** Every file Git tracks, by path. */
	files: string[];
}

const LISTS = ["dependencies", "devDependencies", "peerDependencies", "optionalDependencies"] as const;
/** Git, also by SSH, a hosted repo (`org/repo`), a URL, or a file or folder of the repo. */
const OFF_REGISTRY =
	/^(git\+|git:|ssh:|github:|gitlab:|bitbucket:|https?:|file:|link:|\.{0,2}\/)|^[\w.-]+@[\w.-]+:|^[\w.-]+\/[\w.-]+(#.*)?$|\.t(ar\.)?gz$/;
/** What the lockfile can hold: an exact version, or a package of the monorepo. */
const LOCKED = /^(\d+\.\d+\.\d+(-[\w.-]+)?(\+[\w.-]+)?$|workspace:)/;
/** Bun takes the registry from any of them. No reading them: an escape or a variable can hide the address. */
const CONFIG = /(^|\/)(\.npmrc|bunfig\.toml|\.env(?!\.example$)(\..*)?)$/;

const depsOf = (pkg: Lists): [string, string][] => LISTS.flatMap((list) => Object.entries(pkg[list] ?? {}));
/** Every `[name, range]` of `overrides`, which can be nested by package. */
const overridesOf = (value: Json = {}): [string, string][] =>
	Object.entries(value).flatMap(([name, v]) =>
		typeof v === "string" ? [[name, v] as [string, string]] : overridesOf(v as Json),
	);
const nameOf = (id: string) => id.slice(0, id.indexOf("@", 1));
/** The package a range installs: another one when it is an alias (`npm:react@18.3.1`). */
const targetOf = (name: string, range: string) =>
	range.startsWith("npm:") ? nameOf(`${range.slice(4)}@`) : name;

/** Without spaces nor the last comma of each list, to compare what Bun wrote with what a parser read. */
const compact = (text: string) => text.replace(/\s+/g, "").replace(/,(?=[\]}])/g, "");

export function lockfileProblems({ manifests, lock, files }: Sources): string[] {
	const out: string[] = [];
	const add = (file: string, text: string) => out.push(`${file} (SEC-013): ${text}`);

	for (const [file, pkg] of Object.entries(manifests))
		for (const [name, range] of [
			...depsOf(pkg),
			...overridesOf(pkg.overrides),
			...overridesOf(pkg.resolutions),
		])
			if (OFF_REGISTRY.test(range))
				add(file, `\`${name}\` comes from \`${range}\`, not from the npm registry`);

	for (const file of files.filter((f) => CONFIG.test(f)))
		add(file, "can configure another registry, so it cannot be in the repo");

	// With something repeated, Bun installs the first one and a parser reads the last one: the text has to say the same
	const packages =
		(Bun.JSONC.parse(lock) as { packages?: Record<string, [string, ...unknown[]]> }).packages ?? {};
	const start = lock.indexOf('"packages"');
	if (
		lock.slice(0, start).includes("\\") ||
		compact(lock.slice(start)) !== compact(`"packages":${JSON.stringify(packages)}}`)
	)
		add(
			"bun.lock",
			"has a block or a package repeated, or was not written by Bun; restore it from main and run `bun install`",
		);

	// What each name installs, according to everything that asks for it
	const targets = new Map<string, Set<string>>();
	const infos = Object.values(packages).map(
		(entry) => entry.find((v) => v && typeof v === "object") as Lists,
	);
	for (const pkg of [...Object.values(manifests), ...infos])
		for (const [name, range] of depsOf(pkg ?? {}))
			targets.set(name, (targets.get(name) ?? new Set()).add(targetOf(name, range)));

	for (const [key, [id, address]] of Object.entries(packages)) {
		const name = /(?:^|\/)((?:@[^/]+\/)?[^/]+)$/.exec(key)?.[1] ?? key;
		const installed = nameOf(id);
		const version = id.slice(installed.length + 1);
		const source = typeof address === "string" && address ? address : version;
		if (source !== version || !LOCKED.test(version))
			add("bun.lock", `\`${key}\` comes from \`${source}\`, not from the npm registry`);
		const asked = targets.get(name);
		if (installed !== name && !(asked?.size === 1 && asked.has(installed)))
			add("bun.lock", `\`${key}\` installs \`${installed}\`, another package that nothing declares`);
	}
	return out;
}

export function readSources(root: string): Sources {
	const read = (path: string) => readFileSync(join(root, path), "utf8");
	const rootPkg = JSON.parse(read("package.json")) as Manifest;
	const dirs = (rootPkg.workspaces ?? []).flatMap((pattern) => [
		...new Glob(`${pattern}/package.json`).scanSync({ cwd: root }),
	]);
	const paths = ["package.json", ...dirs.map((p) => p.replaceAll("\\", "/")).sort()];
	return {
		manifests: Object.fromEntries(paths.map((p) => [p, JSON.parse(read(p)) as Manifest])),
		lock: read("bun.lock"),
		files: execFileSync("git", ["ls-files", "-z"], { cwd: root, encoding: "utf8" }).split("\0"),
	};
}

if (import.meta.main) {
	const problems = lockfileProblems(readSources(join(import.meta.dir, "..")));
	if (problems.length > 0) {
		console.error(
			`Do not install: a dependency does not come from where it says.\n${problems.map((p) => `  - ${p}`).join("\n")}`,
		);
		process.exit(1);
	}
	console.log("Every dependency comes from the npm registry, under its own name.");
}
