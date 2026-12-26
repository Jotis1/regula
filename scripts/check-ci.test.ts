// biome-ignore-all lint/suspicious/noTemplateCurlyInString: the fixtures hold GitHub Actions expressions, not templates
import { describe, expect, it } from "bun:test";
import { type CiInput, ciProblems, onMain, readCi, type Workflow } from "./check-ci";

const PATH = ".github/workflows/ci.yml";
const IGNORE =
	'npx -y turbo@2.11.10 query affected --packages me.jotis.regula.docs --base "$VERCEL_GIT_PREVIOUS_SHA" --exit-code || exit 1';

const CACHE = {
	TURBO_TOKEN: onMain("TURBO_TOKEN"),
	TURBO_REMOTE_CACHE_SIGNATURE_KEY: onMain("TURBO_REMOTE_CACHE_SIGNATURE_KEY"),
	TURBO_TEAM: "${{ vars.TURBO_TEAM }}",
};

/** A workflow that follows every rule; each test breaks one thing. */
const good = (): Workflow => ({
	on: { pull_request: null, push: { branches: ["main"] } },
	concurrency: { group: "ci-${{ github.ref }}", "cancel-in-progress": true },
	jobs: {
		changes: { name: "Cambios", steps: [{ run: "bun run scripts/ci-changes.ts" }] },
		checks: {
			name: "Comprobaciones",
			needs: "changes",
			steps: [{ run: "bunx turbo run build", env: { ...CACHE } }],
		},
		capturas: { name: "Capturas", if: "github.event_name == 'workflow_dispatch'", steps: [] },
		gate: {
			name: "CI",
			if: "always()",
			needs: ["changes", "checks"],
			steps: [{ run: "bun run scripts/ci-gate.ts checks", env: { NEEDS: "${{ toJSON(needs) }}" } }],
		},
	},
});
const input = (
	workflow: Workflow,
	vercel: CiInput["vercel"] = [{ path: "apps/docs/vercel.json", config: { ignoreCommand: IGNORE } }],
): CiInput => ({ workflowPath: PATH, workflow, turboVersion: "2.11.10", vercel });

describe("check-ci", () => {
	it("accepts a workflow that follows the CI standards", () => {
		expect(ciProblems(input(good()))).toEqual([]);
	});

	it("rejects path and branch filters on pull_request (INT-001)", () => {
		for (const key of ["paths", "paths-ignore", "branches", "branches-ignore"]) {
			const w = good();
			w.on = { pull_request: { [key]: ["openspec/**"] } };
			const problems = ciProblems(input(w));
			expect(problems).toHaveLength(1);
			expect(problems[0]).toContain("INT-001");
			expect(problems[0]).toContain(`"${key}"`);
		}
	});

	it("rejects a workflow without cancel-in-progress (INT-008)", () => {
		const w = good();
		w.concurrency = { group: "ci-${{ github.ref }}" };
		expect(ciProblems(input(w))).toEqual([expect.stringContaining("INT-008")]);
		delete w.concurrency;
		expect(ciProblems(input(w))).toEqual([expect.stringContaining("INT-008")]);
	});

	it("rejects a workflow without the gate job (INT-003)", () => {
		const w = good();
		delete w.jobs?.gate;
		expect(ciProblems(input(w))).toEqual([expect.stringContaining('no job named "CI"')]);
	});

	it("rejects a gate without always() (INT-003)", () => {
		const w = good();
		if (w.jobs?.gate) w.jobs.gate.if = "success()";
		expect(ciProblems(input(w))).toEqual([expect.stringContaining("always()")]);
	});

	it("rejects a new job left out of the gate's needs, but not a dispatch-only one (INT-003)", () => {
		const w = good();
		if (w.jobs) w.jobs.lint = { name: "Lint", needs: "changes", steps: [{ run: "bunx biome ci ." }] };
		expect(ciProblems(input(w))).toEqual([expect.stringContaining('job "lint" is not in the `needs`')]);
	});

	it("rejects a gate that does not read the results (INT-003)", () => {
		const w = good();
		if (w.jobs?.gate) w.jobs.gate.steps = [{ run: "echo ok" }];
		expect(ciProblems(input(w))).toEqual([expect.stringContaining("toJSON(needs)")]);
	});

	it("rejects a step that runs Turbo without the remote cache (INT-006)", () => {
		const w = good();
		if (w.jobs?.checks) w.jobs.checks.steps = [{ run: "bunx turbo run build" }];
		expect(ciProblems(input(w))).toEqual(
			["TURBO_TOKEN", "TURBO_REMOTE_CACHE_SIGNATURE_KEY", "TURBO_TEAM"].map((key) =>
				expect.stringContaining(`"checks" runs Turbo without \`${key}\``),
			),
		);
	});

	it("rejects a secret of the cache outside main (INT-006)", () => {
		for (const secret of ["TURBO_TOKEN", "TURBO_REMOTE_CACHE_SIGNATURE_KEY"]) {
			const w = good();
			const step = w.jobs?.checks?.steps?.[0];
			if (step) step.env = { ...CACHE, [secret]: `\${{ secrets.${secret} }}` };
			expect(ciProblems(input(w))).toEqual([
				expect.stringContaining(`"checks" gets \`${secret}\` outside main`),
			]);
		}
	});

	it("rejects a secret of the cache in the job, in the workflow or in another step (INT-006)", () => {
		const { TURBO_TOKEN } = CACHE;
		const inJob = good();
		if (inJob.jobs?.checks) inJob.jobs.checks.env = { TURBO_TOKEN };
		expect(ciProblems(input(inJob))).toEqual([
			expect.stringContaining('"checks" gets `TURBO_TOKEN` in all its steps'),
		]);
		expect(ciProblems(input({ ...good(), env: { TURBO_TOKEN } })).length).toBeGreaterThan(0);
		const inStep = good();
		inStep.jobs?.checks?.steps?.push({ run: "bunx biome ci .", env: { TURBO_TOKEN } });
		expect(ciProblems(input(inStep))).toEqual([
			expect.stringContaining('"checks" gives `TURBO_TOKEN` to a step that does not run Turbo'),
		]);
	});

	it("rejects comparing a push with the previous one (INT-002)", () => {
		const w = good();
		if (w.jobs?.changes)
			w.jobs.changes.steps = [
				{
					run: "bun run scripts/ci-changes.ts",
					env: { BASE: "${{ github.event.pull_request.base.sha || github.event.before }}" },
				},
			];
		expect(ciProblems(input(w))).toEqual([expect.stringContaining("INT-002")]);
	});

	it("rejects an app without vercel.json or with a wrong ignoreCommand (INT-005)", () => {
		expect(ciProblems(input(good(), [{ path: "apps/docs/vercel.json", config: null }]))).toEqual([
			expect.stringContaining("has no vercel.json"),
		]);
		expect(
			ciProblems(
				input(good(), [
					{ path: "apps/docs/vercel.json", config: { ignoreCommand: "npx turbo-ignore" } },
				]),
			),
		).toEqual([expect.stringContaining("must run `turbo@<version> query affected")]);
		expect(
			ciProblems(
				input(good(), [
					{
						path: "apps/docs/vercel.json",
						config: { ignoreCommand: IGNORE.replace("2.11.10", "2.0.0") },
					},
				]),
			),
		).toEqual([expect.stringContaining("pins a turbo other than 2.11.10")]);
		// Without the mapping, turbo's exit 2 (no base on a new branch) fails the deployment
		expect(
			ciProblems(
				input(good(), [
					{
						path: "apps/docs/vercel.json",
						config: { ignoreCommand: IGNORE.replace(" || exit 1", "") },
					},
				]),
			),
		).toEqual([expect.stringContaining("must end in `|| exit 1`")]);
	});

	it("checks the dependencies in a job that installs nothing, and nobody installs before it", () => {
		const jobs = readCi(`${import.meta.dir}/..`).workflow.jobs ?? {};
		const runs = (id: string) => (jobs[id]?.steps ?? []).map((s) => s.run ?? "").join("\n");
		const installs = (id: string) => /\b(bun install|bunx|npx)\b/.test(runs(id));
		for (const check of ["check:lockfile", "check:actions", "check:audit"])
			expect(runs("changes")).toContain(check);
		expect(installs("changes")).toBe(false);
		// The one that takes screenshots only runs by hand
		for (const id of Object.keys(jobs).filter((id) => installs(id) && id !== "capturas"))
			expect([jobs[id]?.needs].flat(), id).toContain("changes");
	});

	it("reads the root turbo version and the apps of the repository", () => {
		const ci = readCi(`${import.meta.dir}/..`);
		expect(ci.turboVersion).toMatch(/^\d+\.\d+\.\d+$/);
		expect(ci.vercel.map((v) => v.path)).toContain("apps/docs/vercel.json");
	});
});
