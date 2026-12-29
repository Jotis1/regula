import { describe, expect, it } from "bun:test";
import { mkdirSync, mkdtempSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
	changedFiles,
	changedSpecs,
	isSkippable,
	mergedAsTested,
	needsAllBrowsers,
	needsAudit,
	needsCode,
	passed,
} from "./ci-changes";

describe("ci-changes", () => {
	it("skips a change that only touches archived OpenSpec changes", () => {
		expect(needsCode(["openspec/changes/archive/2026-01-01-x/tasks.md"])).toBe(false);
	});

	it("checks live OpenSpec files: check:dev reads their typography (LNG-005)", () => {
		expect(needsCode(["openspec/changes/x/tasks.md"])).toBe(true);
		expect(needsCode(["openspec/specs/docs-site/spec.md"])).toBe(true);
	});

	it("skips a change that only touches archived OpenSpec, agent commands and agent skills", () => {
		expect(needsCode(["openspec/changes/archive/x/proposal.md", ".claude/skills/a/SKILL.md"])).toBe(
			false,
		);
		expect(needsCode([".claude/commands/opsx/apply.md"])).toBe(false);
		expect(needsCode([".agents/skills/openspec/SKILL.md"])).toBe(false);
	});

	it("checks everything when the shared agent configuration changes (AGT-006)", () => {
		expect(needsCode([".claude/settings.json"])).toBe(true);
		expect(needsCode(["openspec/changes/archive/x/tasks.md", ".claude/settings.json"])).toBe(true);
	});

	it("checks everything when the CI changes too", () => {
		expect(needsCode(["openspec/changes/archive/x/tasks.md", ".github/workflows/ci.yml"])).toBe(true);
	});

	it("checks everything for root files that the jobs use", () => {
		for (const file of ["turbo.json", "biome.json", "scripts/check-ci.ts", "package.json", "bun.lock"])
			expect(needsCode([file]), file).toBe(true);
	});

	it("checks everything with no changes or when the diff fails", () => {
		expect(needsCode([])).toBe(true);
		expect(needsCode(null)).toBe(true);
	});

	it("does not take a similar name for a skippable path", () => {
		expect(isSkippable("openspec-notes.md")).toBe(false);
		expect(isSkippable("apps/docs/openspec/changes/archive/x.md")).toBe(false);
		expect(isSkippable("openspec/changes/archive/2026-01-01-x/specs/mcp-server/spec.md")).toBe(true);
	});

	it("audits on main, in doubt and when the dependencies change, and not in another PR", () => {
		for (const files of [
			null,
			[],
			["bun.lock"],
			["packages/react/package.json"],
			["package.json"],
			["audit-exceptions.json"],
		])
			expect(needsAudit(files), String(files)).toBe(true);
		expect(needsAudit(["packages/react/src/index.ts", "README.md"])).toBe(false);
	});

	it("runs Firefox and WebKit whole on main, in doubt and unless only the site changes", () => {
		for (const file of [
			"packages/react/src/components/Button.tsx",
			"packages/tokens/src/tokens.json",
			"apps/docs/e2e/fixtures.ts",
			"apps/docs/playwright.config.ts",
			"apps/docs/src/features/visual/LayersTest.tsx",
			"apps/docs/src/pages/visual/labels-test.astro",
			"apps/docs/src/styles/global.css",
			"apps/docs/package.json",
			"bun.lock",
			".github/workflows/ci.yml",
			"something/new.ts",
		])
			expect(needsAllBrowsers(["apps/docs/src/pages/index.astro", file]), file).toBe(true);
		expect(needsAllBrowsers(null)).toBe(true);
		expect(needsAllBrowsers([])).toBe(true);
		expect(
			needsAllBrowsers(["apps/docs/src/pages/index.astro", "openspec/specs/a/spec.md", "README.md"]),
		).toBe(false);
	});

	it("names the browser tests that changed", () => {
		expect(
			changedSpecs([
				"apps/docs/e2e/home.spec.ts",
				"apps/docs/e2e/fixtures.ts",
				"scripts/ci-gate.test.ts",
			]),
		).toEqual(["apps/docs/e2e/home.spec.ts"]);
		expect(changedSpecs(null)).toEqual([]);
	});

	it("gives null when there is nothing to compare with or git fails", () => {
		expect(changedFiles("0000000000000000000000000000000000000000", "HEAD")).toBeNull();
		expect(changedFiles("", "HEAD")).toBeNull();
		expect(changedFiles("no-such-ref", "HEAD")).toBeNull();
	});

	it("only trusts a check that ran and passed every time", () => {
		expect(passed(["success"])).toBe(true);
		expect(passed(["success", "failure"])).toBe(false);
		expect(passed([null])).toBe(false);
		expect(passed([])).toBe(false);
	});

	it("lists the files of a commit range", () => {
		// A throwaway repository: the CI clones Regula with depth 1, so its own history is not there
		const dir = mkdtempSync(join(tmpdir(), "ci-changes-"));
		const git = (...args: string[]) => {
			const r = Bun.spawnSync(
				["git", "-c", "user.name=t", "-c", "user.email=t@t", "-c", "commit.gpgsign=false", ...args],
				{
					cwd: dir,
				},
			);
			return r.stdout.toString().trim();
		};
		const commit = (path: string) => {
			mkdirSync(join(dir, path, ".."), { recursive: true });
			writeFileSync(join(dir, path), path);
			git("add", "-A");
			git("commit", "-q", "-m", path);
			return git("rev-parse", "HEAD");
		};
		try {
			git("init", "-q");
			const start = commit("README.md");
			const spec = commit("openspec/changes/archive/x/spec.md");
			const turbo = commit("turbo.json");
			expect(changedFiles(start, spec, dir)).toEqual(["openspec/changes/archive/x/spec.md"]);
			expect(needsCode(changedFiles(start, spec, dir))).toBe(false);
			expect(needsCode(changedFiles(spec, turbo, dir))).toBe(true);

			// A merge that leaves the files of its PR, one that also brings what main had, and a commit that is no merge
			git("switch", "-q", "-c", "pr");
			const head = commit("packages/react/src/b.ts");
			git("switch", "-q", "-");
			git("merge", "-q", "--no-ff", "-m", "merge", "pr");
			expect(mergedAsTested("HEAD", dir)).toBe(head);
			expect(mergedAsTested(head, dir)).toBeNull();
			git("switch", "-q", "-c", "late", start);
			commit("packages/react/src/c.ts");
			git("switch", "-q", "-");
			git("merge", "-q", "--no-ff", "-m", "merge", "late");
			expect(mergedAsTested("HEAD", dir)).toBeNull();

			// Moving code to a skippable path is a code change too
			const code = commit("packages/react/src/a.ts");
			renameSync(join(dir, "packages/react/src/a.ts"), join(dir, "openspec/changes/archive/x/a.ts"));
			git("add", "-A");
			git("commit", "-q", "-m", "move");
			expect(needsCode(changedFiles(code, git("rev-parse", "HEAD"), dir))).toBe(true);
		} finally {
			rmSync(dir, { recursive: true, force: true });
		}
	});
});
