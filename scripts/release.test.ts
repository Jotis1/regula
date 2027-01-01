import { describe, expect, it } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { checkVersions, distTag, ORDER, releasePlan, tagOf } from "./release";

const packed = (name: string, version = "1.2.3") => ({ name, version, tgz: `${name}.tgz` });

interface Job {
	if?: string;
	needs?: string;
	environment?: string;
	permissions?: Record<string, string>;
	steps?: { run?: string; uses?: string }[];
}
type Jobs = Record<string, Job>;

/** Commands that run code of the dependencies: installing, building or launching one of their binaries. */
const RUNS_DEPENDENCIES =
	/\b(bun|npm|pnpm|yarn) (install|i|ci|add|x|exec)\b|\b(bunx|npx|turbo)\b|\bbuild\b|pack\.ts/;

/** Jobs that can write (in the repo or in npm) and also run code of the dependencies, or a tool from a cache. */
const unsafeJobs = (jobs: Jobs) =>
	Object.entries(jobs)
		.filter(([, job]) => Object.values(job.permissions ?? {}).includes("write"))
		.filter(([, job]) =>
			job.steps?.some(
				(s) => RUNS_DEPENDENCIES.test(s.run ?? "") || !/^actions\/|^$/.test(s.uses ?? ""),
			),
		)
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

describe("distTag", () => {
	it("gives a prerelease its own tag, and `latest` only to a final version (VER-004)", () => {
		expect(distTag("1.0.0-beta.0")).toBe("beta");
		expect(distTag("1.0.0-rc.12")).toBe("rc");
		expect(distTag("1.0.0")).toBe("latest");
	});
});

describe("checkVersions", () => {
	const commit = ORDER.map((name) => ({ name, version: "1.2.3" }));

	it("accepts the packages of the commit", () => {
		expect(() =>
			checkVersions(
				ORDER.map((n) => packed(n)),
				commit,
			),
		).not.toThrow();
	});

	it("stops, and names the package, with another version or another package", () => {
		const [tokens = "", react = "", assets = ""] = ORDER;
		expect(() => checkVersions([packed(tokens), packed(react, "9.9.9"), packed(assets)], commit)).toThrow(
			"@jotis-me/react@1.2.3",
		);
		expect(() => checkVersions([packed(tokens), packed("evil"), packed(assets)], commit)).toThrow(react);
		expect(() => checkVersions([...ORDER.map((n) => packed(n)), packed("evil")], commit)).toThrow("evil");
	});
});

describe("release.yml", () => {
	it("has one job that can publish, and it neither installs nor builds", () => {
		const jobs = releaseJobs();
		const publishers = Object.keys(jobs).filter((id) => jobs[id]?.permissions?.["id-token"] === "write");
		expect(publishers).toEqual(["publish"]);
		expect(unsafeJobs(jobs)).toEqual([]);
	});

	it("publishes from the environment that asks for approval, and only a version that is not out yet", () => {
		const { publish, pack } = releaseJobs();
		expect(publish).toMatchObject({ environment: "npm", needs: "pack" });
		expect(pack?.if).toContain("needs.version.outputs.released == 'false'");
	});

	it("does not take the changesets that a prerelease already used for new ones", () => {
		const run = releaseJobs()
			.version?.steps?.map((s) => s.run ?? "")
			.join("\n");
		expect(run).toContain("find .changeset -maxdepth 1 ");
	});

	it("has one job that writes the version PR, and the one that calculates it can only read", () => {
		const jobs = releaseJobs();
		const writers = Object.keys(jobs).filter(
			(id) => jobs[id]?.permissions?.["pull-requests"] === "write",
		);
		expect(writers).toEqual(["version-pr"]);
		expect(jobs.version?.permissions).toEqual({ contents: "read" });
	});

	it("asks for the artifact sync after publishing, with an issue and nothing else", () => {
		const jobs = releaseJobs();
		expect(jobs["artifact-reminder"]).toMatchObject({
			needs: "publish",
			permissions: { contents: "read", issues: "write" },
		});
		const writers = Object.keys(jobs).filter((id) => jobs[id]?.permissions?.issues === "write");
		expect(writers).toEqual(["artifact-reminder"]);
	});

	it("names the job if someone adds an install, a build or an action of somebody else to it", () => {
		for (const run of [
			"bun install --frozen-lockfile",
			"npm install -g npm@12",
			"bunx turbo run build",
		]) {
			const jobs = releaseJobs();
			jobs.publish?.steps?.push({ run });
			expect(unsafeJobs(jobs), run).toEqual(["publish"]);
		}
		const jobs = releaseJobs();
		jobs["version-pr"]?.steps?.push({ uses: "oven-sh/setup-bun@v2" });
		expect(unsafeJobs(jobs)).toEqual(["version-pr"]);
	});
});
