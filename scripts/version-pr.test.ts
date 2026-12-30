import { describe, expect, it } from "bun:test";
import { type Change, versionProblems } from "./version-pr";

const change = (path: string, extra: Partial<Change> = {}): Change => ({
	mode: "100644",
	path,
	before: '{"name":"x","version":"1.0.0"}',
	after: '{"name":"x","version":"1.1.0"}',
	...extra,
});

describe("the diff of the version PR", () => {
	it("accepts versions, changelogs, the lockfile and the changesets that are used up", () => {
		expect(
			versionProblems([
				change(".changeset/a-change.md", { mode: "000000" }),
				change("bun.lock"),
				change("packages/react/CHANGELOG.md"),
				change("packages/react/package.json"),
			]),
		).toEqual([]);
	});

	it("accepts a prerelease, which keeps its changesets in a folder", () => {
		expect(
			versionProblems([
				change(".changeset/a-change.md", { mode: "000000" }),
				change(".changeset/pre/a-change.md"),
			]),
		).toEqual([]);
	});

	it("names any other file", () => {
		for (const path of [
			".github/workflows/release.yml",
			"scripts/release.ts",
			"package.json",
			".changeset/config.json",
			"packages/react/src/index.ts",
			"packages/../package.json",
		])
			expect(versionProblems([change(path)])).toEqual([`${path}: a version does not change this file`]);
	});

	it("rejects a link, a program, a deleted package and a script in a package.json", () => {
		for (const mode of ["120000", "100755", "000000"])
			expect(versionProblems([change("packages/react/package.json", { mode })])).toEqual([
				`packages/react/package.json: it has mode ${mode}`,
			]);
		const after = '{"name":"x","version":"1.1.0","scripts":{"postinstall":"x"}}';
		expect(versionProblems([change("packages/react/package.json", { after })])).toEqual([
			"packages/react/package.json: it changes more than the version",
		]);
	});
});
