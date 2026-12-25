import { describe, expect, it } from "bun:test";
import { join } from "node:path";
import { lockfileProblems, readSources, type Sources } from "./check-lockfile";

const CLSX = '    "clsx": ["clsx@2.1.1", "", {}, "sha512-x"],';
const lockWith = (...lines: string[]) =>
	`{\n  "lockfileVersion": 3,\n  "workspaces": {\n    "": {\n      "name": "x",\n    },\n  },\n  "packages": {\n${lines.join("\n\n")}\n  }\n}\n`;
/** A repo that follows the rule; each test breaks one thing. */
const good = (): Sources => ({
	manifests: {
		"package.json": { overrides: { ws: "8.23.1" } },
		"apps/site/package.json": {
			dependencies: { clsx: "^2.1.1", "@jotis-me/lib": "workspace:*", "react-18": "npm:react@18.3.1" },
		},
	},
	lock: lockWith(
		'    "@jotis-me/lib": ["@jotis-me/lib@workspace:packages/lib"],',
		CLSX,
		'    "react-18": ["react@18.3.1", "", { "dependencies": { "loose": "^1.1.0" } }, "sha512-x"],',
	),
	configs: {},
});
const REPEATED = expect.stringContaining("bun.lock (SEC-013): has a block or a package repeated");

describe("where the dependencies come from (SEC-013)", () => {
	it("accepts the registry, the monorepo and a declared alias, and the lockfile of this repo", () => {
		expect(lockfileProblems(good())).toEqual([]);
		expect(lockfileProblems(readSources(join(import.meta.dir, "..")))).toEqual([]);
	});

	it("rejects Git, a hosted repo, a URL or a local file in any list of any package.json", () => {
		for (const range of [
			"github:org/lib",
			"org/lib#main",
			"https://example.com/lib.tgz",
			"git@github.com:org/lib.git",
			"ssh://git@github.com/org/lib.git",
			"file:../lib",
			"./vendor/lib.tgz",
			"vendor/x/lib.tgz",
		])
			for (const list of ["dependencies", "optionalDependencies", "peerDependencies"] as const) {
				const repo = good();
				repo.manifests["apps/site/package.json"] = {
					...repo.manifests["apps/site/package.json"],
					devDependencies: { "react-18": "npm:react@18.3.1" },
					[list]: { lib: range },
				};
				expect(lockfileProblems(repo)).toEqual([
					`apps/site/package.json (SEC-013): \`lib\` comes from \`${range}\`, not from the npm registry`,
				]);
			}
	});

	it("rejects an override, nested or not, but not one with a version", () => {
		const repo = good();
		const git = "git@github.com:org/lib.git";
		repo.manifests["package.json"] = {
			overrides: { ws: "8.23.1", lib: git, "@vercel/routing-utils": { "path-to-regexp": git } },
		};
		expect(lockfileProblems(repo)).toEqual([
			expect.stringContaining("package.json (SEC-013): `lib`"),
			expect.stringContaining("package.json (SEC-013): `path-to-regexp`"),
		]);
	});

	it("rejects a lockfile that downloads from elsewhere, with the package.json untouched", () => {
		for (const [line, source] of [
			[
				'"clsx": ["clsx@2.1.1", "https://example.com/clsx.tgz", {}, "sha512-x"],',
				"https://example.com/clsx.tgz",
			],
			['"clsx": ["clsx@github:org/clsx#abc", {}, "org-clsx-abc"],', "github:org/clsx#abc"],
			['"clsx": ["clsx@vendor/clsx.tgz", {}],', "vendor/clsx.tgz"],
			['"clsx": ["clsx@./clsx.tgz", {}],', "./clsx.tgz"],
		] as const)
			expect(lockfileProblems({ ...good(), lock: lockWith(`    ${line}`) })).toEqual([
				`bun.lock (SEC-013): \`clsx\` comes from \`${source}\`, not from the npm registry`,
			]);
	});

	it("rejects a package in the place of another, also nested and with an alias that only some ask for", () => {
		const swapped = '["is-number@7.0.0", "", {}, "sha512-x"],';
		expect(lockfileProblems({ ...good(), lock: lockWith(`    "clsx": ${swapped}`) })).toEqual([
			"bun.lock (SEC-013): `clsx` installs `is-number`, another package that nothing declares",
		]);
		expect(lockfileProblems({ ...good(), lock: lockWith(CLSX, `    "a/@org/lib": ${swapped}`) })).toEqual(
			["bun.lock (SEC-013): `a/@org/lib` installs `is-number`, another package that nothing declares"],
		);
		// The lockfile itself declares the alias, but the package.json asks for the real one
		const alias =
			'    "a": ["a@1.0.0", "", { "dependencies": { "clsx": "npm:is-number@7.0.0" } }, "sha512-x"],';
		expect(lockfileProblems({ ...good(), lock: lockWith(alias, `    "clsx": ${swapped}`) })).toEqual([
			"bun.lock (SEC-013): `clsx` installs `is-number`, another package that nothing declares",
		]);
	});

	it("rejects a repeated block or package, wherever it is written", () => {
		const evil = '"clsx": ["is-number@7.0.0", "", {}, "sha512-x"],';
		const lock = good().lock;
		for (const text of [
			lock.replace('  "packages"', `  "packages": {\n    ${evil}\n  },\n  "packages"`),
			lock.replace('  "packages"', `  "pack\\u0061ges": { ${evil} },\n  "packages"`),
			lock.replace(CLSX, `    ${evil}\n\n${CLSX}`),
			lock.replace(CLSX, `    ${evil} ${CLSX.trim()}`),
		])
			expect(lockfileProblems({ ...good(), lock: text })).toEqual([REPEATED]);
	});

	it("rejects another registry in .npmrc or bunfig.toml", () => {
		const repo = good();
		repo.configs = {
			".npmrc": "registry=https://registry.npmjs.org/\n@org:registry=https://npm.example.com/",
			"bunfig.toml": '[install]\nregistry = "$MIRROR"\nexact = true',
		};
		expect(lockfileProblems(repo)).toEqual([
			".npmrc (SEC-013): `@org:registry=https://npm.example.com/` configures another registry",
			'bunfig.toml (SEC-013): `registry = "$MIRROR"` configures another registry',
		]);
	});
});
