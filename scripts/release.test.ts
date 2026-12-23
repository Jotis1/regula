import { describe, expect, it } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ORDER, releasePlan, tagOf } from "./release";

const packed = (name: string, version = "1.2.3") => ({ name, version, tgz: `${name}.tgz` });

interface Job {
	permissions?: Record<string, string>;
	steps?: { run?: string; uses?: string }[];
}
type Jobs = Record<string, Job>;

/** Commands that run code of the dependencies: installing, building or launching one of their binaries. */
const RUNS_DEPENDENCIES =
	/\b(bun|npm|pnpm|yarn) (install|i|ci|add|x|exec)\b|\b(bunx|npx|turbo)\b|\bbuild\b|pack\.ts/;

/** Jobs that can publish to npm and also run code of the dependencies. */
const unsafeJobs = (jobs: Jobs) =>
	Object.entries(jobs)
		.filter(([, job]) => job.permissions?.["id-token"] === "write")
		.filter(([, job]) => job.steps?.some((s) => RUNS_DEPENDENCIES.test(s.run ?? "")))
		.map(([id]) => id);

const releaseJobs = () =>
	(
		Bun.YAML.parse(readFileSync(join(import.meta.dir, "../.github/workflows/release.yml"), "utf8")) as {
			jobs: Jobs;
		}
	).jobs;

describe("releasePlan", () => {
	it("orders by dependency, and refuses a package without version or one it does not know", () => {
		const plan = releasePlan([
			packed("@jotis-me/assets"),
			packed("@jotis-me/react"),
			packed("@jotis-me/tokens"),
		]);
		expect(plan.map((p) => p.name)).toEqual(["@jotis-me/tokens", "@jotis-me/react", "@jotis-me/assets"]);
		expect(() => releasePlan([packed("@jotis-me/tokens", "0.0.0")])).toThrow("0.0.0");
		expect(() => releasePlan([packed("@jotis-me/other")])).toThrow("@jotis-me/other");
	});

	it("names the tags like the ones already in the repository", () => {
		expect(ORDER.map((name) => tagOf(packed(name, "0.16.1")))).toEqual([
			"@jotis-me/tokens@0.16.1",
			"@jotis-me/react@0.16.1",
			"@jotis-me/assets@0.16.1",
		]);
	});
});

describe("release.yml", () => {
	it("has one job that can publish, and it neither installs nor builds", () => {
		const jobs = releaseJobs();
		const publishers = Object.keys(jobs).filter((id) => jobs[id]?.permissions?.["id-token"] === "write");
		expect(publishers).toEqual(["publish"]);
		expect(unsafeJobs(jobs)).toEqual([]);
	});

	it("names the job if someone adds an install or a build to it", () => {
		for (const run of [
			"bun install --frozen-lockfile",
			"npm install -g npm@12",
			"bunx turbo run build",
		]) {
			const jobs = releaseJobs();
			jobs.publish?.steps?.push({ run });
			expect(unsafeJobs(jobs), run).toEqual(["publish"]);
		}
	});
});
